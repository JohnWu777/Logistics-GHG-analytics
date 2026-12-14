"""Cross-check frozen annual activities and independent published summaries."""
from src.catalog import ROOT, INDEX, resolve, local, digest
import duckdb, json, csv, math, re, os
from collections import Counter
os.chdir(ROOT)
db=duckdb.connect(config={'threads':2,'memory_limit':'850MB'})
sql=db.execute
def table(name):
    return json.loads(local('dashboard/public/data/'+name+'.json').read_text())
def near(a,b,tol=1e-6):
    assert math.isclose(a,b,abs_tol=tol,rel_tol=1e-9),(a,b)
def path(key):
    return resolve(key).relative_to(ROOT).as_posix()
def verify():
    meta=json.loads(local('dashboard/src/meta.json').read_text())
    assert len(meta)==108
    for k,m in meta.items():
        f=local('dashboard/src/risk.json' if k=='risk' else f'dashboard/public/data/{k}.json')
        assert digest(f)==m['digest']
        assert all(local(p).is_file() for p in m['sources'])
        if k!='risk':assert len(table(k))==m['count']
    assert digest(local('dashboard/src/risk.json'))==json.loads(local('dashboard/src/dataVersion.json').read_text())['hashes']['risk.json']
    for f in re.findall(r'report\("([^"]+)"',local('dashboard/src/App.tsx').read_text()):
        assert local(f).exists(),f
    for name,key,n,metric,expected in [
        ('vehicles','vehicle_id',160,None,None),('facilities','facility_id',6,None,None),
        ('trips','trip_id',64637,None,None),('shipments','shipment_id',607522,'weight_t',189857.138),
        ('trip_segments','segment_id',134260,None,None),('trip_shipments','link_id',617833,None,None),
        ('fuel_records','fuel_id',61234,'litres',1438347.852058),
        ('electricity_records','electricity_id',8760,'kwh',1230696.706244)]:
        for fmt in ['csv','parquet']:
            files=[i['path'] for i in INDEX.values() if i['path'].startswith('data/annual/') and '/stage03/' in i['path'] and i['path'].endswith('/'+name+'.'+fmt)]
            view=name+fmt
            sql(f'create view {view} as from read_{fmt}({files!r},hive_partitioning=false)')
            assert sql(f"select count(*),count(distinct {key}), count(*) filter(where case_id='REP-TW-25') from {view}").fetchone()==(n,n,n),name
            if metric:
                raw={'weight_t':'raw_weight_kg/1000','litres':"if(raw_unit='L',raw_value::double,NULL)",'kwh':"if(raw_unit='MWh',raw_value::double*1000,NULL)"}
                value=raw[metric] if fmt=='csv' else metric
                count,total=sql(f'select count({value}),sum({value}) from {view}').fetchone()
                assert count==n
                near(total,expected)
        assert sql(f'select count(*) from {name}csv anti join {name}parquet using({key})').fetchone()==(0,)
        print(name,n,metric or '',expected or '')
    for a,b,k in [('trip_segments','trips','trip_id'),('trips','vehicles','vehicle_id'),('trip_shipments','shipments','shipment_id'),('trip_shipments','trip_segments','segment_id')]:
        assert sql(f'select count(*) from {a}parquet anti join {b}parquet using({k})').fetchone()==(0,)
    for key,ref in [('factor_id',{'F14':.474,'F28b':.1108}),('gwp_id',{'AR5-N2O':265,'AR6-N2O':273,'AR5-CH4-fossil':30,'AR6-CH4-fossil':29.8})]:
        values={x[key]:x.get('value',x.get('rate')) for x in table('factor' if key=='factor_id' else 'gwpFactors')}
        assert ref.items()<=values.items()
    formulas={r['formula_id']:r for r in csv.DictReader(resolve('transport/FORMULA_REGISTER.csv').open(encoding='utf-8-sig'))}
    for i in range(18,24):assert formulas['N'+str(i)]['equation']
    for x in table('total'):
        if x['case_id']=='KERRY-TW-25' and x['accounting_framework']!='ISO14064_1':
            assert x['status']=='NOT_CALCULATED' and x['known_t'] is None
        else:
            assert x['status']=='PARTIAL'
            near(x['known_kg']/1000,x['known_t'])
            fw=x['accounting_framework']
            if fw!='ISO14064_1':near(x['denominator_tkm'],12492587.624365 if fw=='ISO14083' else 20829835.502797)
            if local('README.md').exists():assert format(x['known_t'],',.3f') in local('README.md').read_text()
    points={x['vehicle_id']:x['cluster'] for x in table('points')}
    assert Counter(points.values())=={1:55,2:46,3:19}
    for x in csv.DictReader(resolve('fleet/dashboard_data/cluster_assignments.csv').open()):
        assert points[x['vehicle_id']]==int(x['cluster'])
    for x in table('clusters'):near(x['litres']/x['km']*100,x['l_100km'])
    near(sum(x['share'] for x in table('pca')),1)
    assert {f'S{i}' for i in range(9)}<={r['canonical_scenario_id'] for r in table('strategies')}
    assert any(r['comparable_reduction_kg'] is not None and r['comparable_reduction_kg']<0 for r in table('sim'))
    for t,file in [('joint','JOINT_MONTE_CARLO_DRAWS'),('paired','PAIRED_DRAWS')]:
        p=path('risk/private/'+file+'.parquet')
        sql(f"create view {t} as from '{p}'")
    assert sql("select count(*),count(distinct (profile,scenario,price_case,draw_id)) from joint where case_id='REP-TW-25'").fetchone()==(60000,60000)
    assert sql("select count(*),count(distinct (profile,price_case,draw_id)) from paired").fetchone()==(30000,30000)
    assert sql("""select count(*) from joint a join joint b using(profile,price_case,draw_id)
        join paired c using(profile,price_case,draw_id) where a.scenario='S6' and b.scenario='S7'
        and abs(a.carbon_reduction_tCO2e-b.carbon_reduction_tCO2e-c.carbon_delta_t)<1e-6
        and abs(a.net_energy_saved_TWD-b.net_energy_saved_TWD-c.energy_delta_TWD)<1e-5""").fetchone()==(30000,)
    for r in table('jointSummary'):
        stats=sql("select count(*),avg(carbon_reduction_tCO2e),avg(net_energy_saved_TWD) from joint where profile=? and scenario=? and price_case=?",[r[k] for k in ['profile','scenario','price_case']]).fetchone()
        assert stats[0]==r['n']==5000
        near(stats[1],r['carbon_mean']);near(stats[2],r['energy_mean'])
    print('Profiles, cases, factors, GWP, functional units, PCA, clusters, 60000 draws and 30000 pairs verified')
if __name__=='__main__':verify()
