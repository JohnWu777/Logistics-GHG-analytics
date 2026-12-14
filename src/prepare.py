"""Run at repository root. Read only sealed releases. No estimator or carbon engine."""
import csv, json, hashlib, math, re, sys
from pathlib import Path
from collections import defaultdict
import duckdb
from catalog import ROOT, INDEX, resolve
import os
os.chdir(ROOT)
D=ROOT/'.local/checks'
D.mkdir(parents=True,exist_ok=True)
U=ROOT/'dashboard'
P=U/'public'/'data'
P.mkdir(parents=True,exist_ok=True)
def sha(p):
    with open(p,'rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
def read(p):
    with open(p,encoding='utf-8-sig') as f:return list(csv.DictReader(f))
def write(name,rows):
    with (D/(name+'.csv')).open('w',newline='') as f:
        w=csv.DictWriter(f,fieldnames=list(rows[0]),lineterminator='\n')
        w.writeheader();w.writerows(rows)
def save(path,data):
    path.write_text(json.dumps(data,ensure_ascii=False,allow_nan=False,separators=(',',':'))+'\n')
lookup=INDEX
used={}
def source(key):
    key=str(key)
    if key in used.values():return key
    if key not in used:
        used[key]=resolve(key).relative_to(ROOT).as_posix()
    return used[key]
paths={name:Path(name) for name in ['methods','inventory','transport','fleet','resources','revision','scenarios','risk']}
paths.update({'ml':paths['fleet']/'dashboard_data','operations':paths['fleet']/'dashboard_data/operations'})
def number(x):
    if not x:return None
    if re.fullmatch(r'-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[Ee][+-]?\d+)?',x):
        return float(x) if any(i in x for i in '.Ee') else int(x)
    return x
db=duckdb.connect()
db.execute("set threads=1")
db.execute("set threads=1; set memory_limit='1400MB';set preserve_insertion_order=false")
def sql(q):
    res=db.execute(q)
    keys=[i[0] for i in res.description]
    return [dict(zip(keys,row)) for row in res.fetchall()]
datasets={};meta={};analyses=[];tests=[]
def check(k,ok):
    assert ok,k
    tests.append(dict(test=k,status='PASS'))
def register(k,title,tab,files,rows,scope,unit,rule='直接查表',formula='LOOKUP',note='依原始資料狀態，缺值拒算',raw=None):
    assert rows and k not in datasets,k
    datasets[k]=rows
    meta[k]=dict(title=title,tab=tab,sources=[source(p) for p in files],scope=scope,unit=unit,rule=rule,formula=formula,note=note,columns=raw or ' '.join(rows[0]))
def take(k,title,tab,domain,name,scope,unit,fields='',note='依原表適用範圍，缺值不推估',where=lambda x:True):
    file=paths[domain]/(name+'.csv')
    raw=read(source(file));cols=fields.split() or [i for i in raw[0] if i not in ('source_version','legacy_scenario_id','source_sha256')]
    rows=[{i:number(r[i]) for i in cols} for r in raw if where(r)]
    register(k,title,tab,[file],rows,scope,unit,note=note)
B='BY_CASE';R='REP';K='KERRY';S='SHARED'
org='ISO14064_1';chain='ISO14083';cfp='ISO14067'
take('total','三體系年度已知小計','overview inventory.summary footprint.overview footprint.reconcile audit','revision','CROSS_FRAMEWORK_IMPACT_MATRIX',B,'tCO₂e · kgCO₂e/tkm',note='不同邊界與分母不得相加或直接排名')
take('scope','Scope 結構','overview inventory.summary inventory.org','revision','SCOPE_RESULTS',B,'tCO₂e')
take('hot','排放源與累積占比','overview inventory.hotspot inventory.sources footprint.flow','revision','HOTSPOTS',B,'kgCO₂e · 比例')
take('gas','排放類別與氣體','inventory.gwp inventory.sources','revision','ORGANIZATION_CATEGORY_GAS',B,'kgCO₂e',note='KERRY 燃料 CH₄、N₂O 尚未涵蓋，原表空池不當成零排放',where=lambda x:not(x['case_id'].startswith('KERRY') and float(x['kg'])==0))
take('month','月度組織排放','overview inventory.summary','revision','MONTHLY_RESULTS',R,'tCO₂e')
take('bench','企業報告與母公司分列','inventory.benchmark','revision','OFFICIAL_BENCHMARK_COMPARISON',K,'tCO₂e',note='NOT COMPARABLE · 邊界未確認，不計偏差率')
take('gwp','AR5 與 AR6 可表徵氣體','inventory.gwp','transport','GWP_VERSION_COMPARISON',B,'kg 氣體 · kgCO₂e',note='基準固定氣體池比較，非當前口徑全量重算。內含 CO₂e 不再換算。',where=lambda x:x['accounting_framework']==org and x['gas_kg'] and float(x['gas_kg'])>0)
take('activity','企業公開活動','inventory.org fleet footprint.activity method.design','operations','company_activity',K,'依 unit')
take('balance','燃料碳平衡核對','inventory.calculation','operations','mass_balance_comparison',B,'L · kg CO₂','case_id emission_source litres factor_co2_kg released_balance_kg reason')
take('factor','係數適用性與原始來源','method.standards inventory.calculation audit','revision','EMISSION_FACTOR_REGISTER',S,'依 unit','factor_id name raw_value raw_unit rate unit source_id locator applicable_case stage gwp decision reason_limit url')
take('formula','公式與條件','method.standards inventory.calculation','methods','FORMULA_REGISTER',S,'依 output_unit','formula_id source_or_metric equation input_units output_unit boundary_and_limits missing_rule',where=lambda r:r['formula_id']!='Q16')
take('gap','係數與證據缺口','inventory.quality audit','scenarios','EMISSION_FACTOR_GAP_REGISTER',B,'依 unit','case_id source quantity unit decision missing_evidence framework priority')
take('bridge','P0 → P1 → P2 逐池差異','footprint.reconcile audit inventory.quality','revision','LEGACY_TO_REVISED_RECONCILIATION',B,'kgCO₂e',note='跨口徑橋接專表，缺項不視為真零')
take('cat','作業類別與強度','footprint.overview footprint.activity footprint.allocation','revision','CATEGORY_RESULTS',R,'kgCO₂e · tkm 或 t','case_id profile kind category_id operator_id quantity activity_unit kgco2e intensity basis formula_id status')
take('life','服務生命週期','footprint.flow footprint.overview','revision','LIFECYCLE_RESULTS',R,'kgCO₂e')
take('energy','道路能源階段','footprint.flow footprint.activity','transport','TTW_WTT_WTW_SUMMARY',R,'kgCO₂e',note='自營、委外分列。空返已含於道路，WTW 不與分項重加。')
take('pcr','歷史 PCR 服務活動量','footprint.activity footprint.allocation method.boundary','transport','PCR_FUNCTIONAL_UNIT_RESULTS',R,'t · km · tkm')
take('pack','包材投入及取得','footprint.waste','revision','PACKAGING_LCA_RESULTS',R,'kg · kgCO₂e')
take('pallet','棧板週轉與維修','footprint.waste','revision','PALLET_LIFECYCLE_RESULTS',R,'件 · 次 · kg',note='SCENARIO_ONLY · 篩選值不可加回 CFP')
take('maint','保養耗材','footprint.waste','revision','MAINTENANCE_MATERIAL_RESULTS',R,'依 raw_unit · kg')
take('water','供水與廢水','footprint.waste','revision','WASTEWATER_ACCOUNTING_RESULTS',R,'m³ · kgCO₂e')
take('waste','廢棄物去向','footprint.waste','revision','WASTE_TREATMENT_RESULTS',R,'kg · kgCO₂e',note='未知處理量不補值，不扣抵避免排放')
take('fleet','自營與承攬效率','fleet.eda footprint.activity','ml','fleet_annual_summary',R,'km · L · tkm','control trips vehicles km empty_km tkm litres load_rate empty_rate l_100km road_wtw_kg')
take('register','車隊母體','method.synthetic fleet.eda','operations','fleet_register',R,'t')
for key,title,tab,name,cols in [
 ('pca','主成分解釋比例','segment','pca_explained_variance','component share cumulative_share broken_stick retained_in_pca_space'),
 ('loads','PCA 負荷','segment','pca_loadings','feature PC1 PC2 PC3 PC4 PC5 PC6'),
 ('clusters','K-means 群組輪廓','segment','cluster_carbon_profiles','cluster vehicles trips km tkm litres load_rate empty_rate l_100km road_wtw_kg'),
 ('stability','群數選擇與穩定性','segment','clustering_evaluation','space k standardized_silhouette refit_ari temporal_ari eligible selected'),
 ('model','模型驗證與測試','prediction','model_metrics',''),
 ('errors','路線、支援域與誤差','prediction','model_error_groups',''),
 ('intervals','預測區間覆蓋與寬度','interval','prediction_interval_metrics','scheme purpose dimension group rows raw_crossing_rate calibrated_coverage calibrated_width_l calibrated_below_rate calibrated_above_rate'),
 ('iforest','異常篩查','anomaly','anomaly_model_metrics',''),
 ('curve','ROC 與 PR','anomaly','anomaly_curve_points',''),
 ('confusion','混淆矩陣','anomaly','anomaly_confusion_matrix',''),
 ('topk','前 K 筆命中','anomaly','anomaly_precision_at_k',''),
 ('importance','特徵擾動重要性','interpretation','model_feature_importance','feature delta_mae_l sd_l rank model partition'),
 ('limits','適用範圍','governance','model_applicability_registry','')]:
    take(key,title,'fleet.'+tab,'ml',name,R,'L · 比例 · 筆數或原表單位',cols,'Stage 06 合成自營柴油模型，僅限原切分與用途。不可推論企業、因果或個別責任。')
take('strategies','策略定義','simulator.scenario','scenarios','SCENARIO_REGISTRY',R,'分類','canonical_scenario_id zh en components role')
take('sim','年度策略比較','overview simulator.overview simulator.scenario','scenarios','SCENARIO_IMPACT_COMPARISON',B,'kgCO₂e · %','case_id profile accounting_framework scenario level base_kg known_kg comparable_reduction_kg reduction_pct status limit')
take('action','活動變化','simulator.scenario','scenarios','SCENARIO_ACTIVITY_CHANGES',B,'依欄名')
take('params','策略參數','simulator.scenario','scenarios','SCENARIO_PARAMETER_REGISTRY',B,'比例 · 依欄名')
take('cost','變動能源費','simulator.cost','scenarios','COST_BENEFIT',B,'TWD',note='無完整 CAPEX、維保、融資，不計 NPV 或回收期')
take('priority','管理優先順序','simulator.decision','scenarios','MANAGEMENT_PRIORITY_MATRIX',B,'kgCO₂e · TWD')
take('grid','年度節電假設','simulator.scenario simulator.sensitivity','scenarios','KERRY_S4_ELECTRICITY_SAVING',K,'kWh · tCO₂e')
take('oat','單因子敏感度','simulator.sensitivity','scenarios','OAT_SENSITIVITY',R,'kgCO₂e','scenario parameter value framework saving_kg component_kg',note='固定原實驗基準，不套用其他電力口徑')
take('two','電耗 × 發電係數','simulator.sensitivity','scenarios','TWO_WAY',R,'kgCO₂e','generation kwh_km saving_kg scenario',note='S3 獨立雙因子實驗')
take('mc','碳減量區間','simulator.uncertainty','scenarios','MONTE_CARLO_SUMMARY',R,'tCO₂e')
take('converge','收斂診斷','simulator.uncertainty audit','risk','JOINT_MONTE_CARLO_CONVERGENCE',R,'原指標量綱')
take('paired','配對決策','simulator.decision','risk','PAIRED_SCENARIO_COMPARISON',R,'% · tCO₂e · TWD','profile price_case n S6_better_pct S7_better_pct tradeoff_pct boundary_pct carbon_mean energy_mean')
take('corr','雙變量相關','simulator.joint','risk','CARBON_COST_CORRELATION',R,'相關係數')
take('seed','合成規格','method.synthetic','operations','synthetic_parameters',R,'依 unit')
take('standard','核算體系','method.design method.standards','methods','ACCOUNTING_FRAMEWORK_REGISTRY',S,'版本')
take('check','分配守恆','footprint.reconcile','revision','ALLOCATION_CHECK',R,'件 · kgCO₂e')
take('circular','S8 功能等效與流向','footprint.waste simulator.scenario','scenarios','INTEGRATED_CIRCULARITY',R,'kg · 次',note='獨立循環情境，未證成的替代及去向保留未知')
take('points','車輛主成分投影','fleet.segment','ml','pca_scores',R,'PC 得分')
take('power','據點電力與用途','footprint.waste','operations','power_summary',R,'kWh')
take('roads','道路活動與強度','footprint.overview fleet.eda','operations','transport_activity_kpis',R,'km · kgCO₂e/tkm')
paths['resource']=paths['resources']/'dashboard_data'
take('efficiency','場站作業用電效率','footprint.waste','resource','facility_energy_efficiency',R,'kWh/t','facility_id period purpose beneficiary kwh outbound_t benefit_kwh_per_t',note='同站月出站重量按用途重列，禁止累加分母。')
take('carriers','自營及委外路線比較','footprint.analysis fleet.network','resource','carrier_matrix',R,'kgCO₂e/tkm · L/100km',note='僅限道路作業，以實載工程活動量為分母，不作服務強度排名')
take('turns','棧板循環效率','footprint.waste','resource','pallet_circularity_metrics',R,'件 · 次 · 比例')
take('prediction','逐筆油耗預測 · 正式樣本','fleet.prediction','ml','model_prediction_sample',R,'L','trip_id vehicle_type scheme purpose partition model_id target_fuel_litres predicted_fuel_litres residual_litres support','原發布抽樣只供追查。整體表現取完整切分指標。')
take('quantiles','逐趟區間 · 正式樣本','fleet.interval','ml','prediction_interval_sample',R,'L','trip_id vehicle_type scheme purpose p05 p50 p95 target_fuel_litres calibrated_p05 calibrated_p95','只供追查。覆蓋與相對寬度另取全母體。')
take('pdp','部分依賴曲線資料','fleet.interpretation','ml','partial_dependence_data',R,'L','feature value mean_prediction_l rows planned_route vehicle_type model partition','驗證範圍內的模型反應，不作外推')
take('quadrants','四象限與決策目標','simulator.joint','risk','CARBON_COST_QUADRANTS',R,'% · 次')
take('gwpFactors','GWP100 係數版本','inventory.gwp','methods','GWP_REGISTER',S,'kgCO₂e/kg gas')
take('catalogue','研究資料來源','method.data audit','methods','SOURCE_REGISTRY',S,'來源','source_id title url edition published locator source_kind scope access limit')
take('energycheck','站表與未分配車充','inventory.org footprint.waste','inventory','ENERGY_BALANCE',R,'kWh · t',note='未分配充電留在總表，未歸車，不再加總')
take('classes','資料品質分類','method.data inventory.quality','inventory','DATA_CLASS_SUMMARY',B,'活動關聯筆數')
take('inherit','原量與承攬補建','method.data fleet.network','inventory','INHERITED_ACTIVITY_BALANCE',R,'km · tkm · L · t')
take('vehicle','車型燃油與道路效率','fleet.eda','operations','transport_by_vehicle_type',R,'km · tkm · L · kgCO₂e',note='只計道路 WTW，實載工程 tkm')
take('opportunity','節電資料優先順序','simulator.decision','risk','KERRY_OPPORTUNITY_MATRIX',K,'優先序')
take('scenarioScopes','情境活動與 Scope 橋接','simulator.overview','scenarios','SCENARIO_SCOPE_BRIDGE',B,'kgCO₂e')
take('riskMatrix','風險調整與技術缺口','simulator.decision','risk','RISK_ADJUSTED_PRIORITY_MATRIX',R,'tCO₂e · TWD · %','case_id profile scenario price_case fixed_middle_t carbon_sd energy_sd target_pct pareto_means technical_gap financial_gap')
take('jointSummary','聯合抽樣分位數','simulator.joint','risk','JOINT_MONTE_CARLO_SUMMARY',R,'tCO₂e · TWD')
take('methodLimits','資料品質與適用性','method.standards','methods','STANDARDS_REGISTER',S,'版本')

def derived(k,title,tab,files,rows,unit,rule,raw,n,formula,limit):
    register(k,title,tab,files,rows,R,unit,rule,formula,'Stage 08 補充統計 · '+limit,raw)
    out=D/'derived';out.mkdir(exist_ok=True)
    write('derived/'+k,rows)
    analyses.append(dict(id=k,analysis=title,module=tab,source='|'.join(map(str,files)),version='2025.1',sha256='|'.join(sha(source(p)) for p in files),method=rule,program='prepare.py',population=n,valid=n,missing=0,exclusions='完整母體，必要鍵或度量缺失即停止',output='derived/'+k+'.csv',output_sha256=sha(out/(k+'.csv')),limitations=limit,status='PASS'))
def valid(file,key,cols,n):
    r=sql(f"""select count(*) as n,count(distinct ({key})) as u,count(*) filter(where case_id='REP-TW-25' and {' and '.join(i+' is not null' for i in cols.split())}) as v from '{file}'""")[0]
    check(str(file)+' population',list(r.values())==[n,n,n])
def total(p,fw):
    x,=[r['known_kg'] for r in datasets['total'] if r['profile']==p and r['case_id'].startswith('REP') and r['accounting_framework']==fw]
    return x
def near(a,b):return abs(a-b)<.01
for p in ['P0','P1','P2']:
    for case in ['REP-TW-25','KERRY-TW-25']:
        def selected(k):return [x for x in datasets[k] if x['case_id']==case and x['profile']==p]
        check(p+case+' unique',len(set(x['accounting_framework'] for x in selected('total')))==len(selected('total'))==3)
        for t in selected('total'):
            key=p+case+t['accounting_framework']
            if case.startswith('K') and t['accounting_framework']!=org:
                check(key+' locked',t['known_t']==t['kg_per_tkm']==None and t['status']=='NOT_CALCULATED')
                continue
            check(key+' pools',near(t['known_kg'],sum(x['kg'] for x in selected('hot') if x['accounting_framework']==t['accounting_framework'])))
            if t['accounting_framework']==org:
                for name in ['gas','scope']+(['month'] if case.startswith('R') else []):
                    check(key+name,near(t['known_kg'],sum(x.get('kg',x.get('known_kg')) for x in selected(name))))
            else:check(key+' intensity',abs(t['known_kg']/t['denominator_tkm']-t['kg_per_tkm'])<1e-9)
    check(p+' life',near(total(p,cfp),sum(x['kg'] for x in datasets['life'] if x['profile']==p)))
    cats=[x for x in datasets['cat'] if x['profile']==p]
    check(p+' categories',near(total(p,chain),sum(x['kgco2e'] for x in cats)))
    check(p+' road energy',near(sum(x['kgco2e'] for x in cats if x['kind']=='TOC'),sum(x['ttw_kg']+x['wtt_kg'] for x in datasets['energy'])))
    if p=='P0':
        files=[paths['transport']/'private'/f for f in ['shipment_cfp.parquet','shipments_chain.parquet']]
        valid(source(files[0]),'shipment_id','shipment_id partial_kg period',607522)
        valid(source(files[1]),'shipment_id','shipment_id road_kg hub_kg chain_kg period',607522)
        view=f"""select * from '{source(files[0])}' join '{source(files[1])}' using(case_id,period,shipment_id,contract_id)"""
        elements=sorted(Path(k) for k in INDEX if k.startswith('transport/private/tce_') and k.endswith('.parquet'))
    else:
        files=[paths['revision']/'private'/(p+'_shipments.parquet')]
        valid(source(files[0]),'shipment_id','shipment_id period chain_kg road_kg hub_kg partial_kg',607522)
        view=f"select * from '{source(files[0])}' where profile='{p}'"
        elements=[paths['revision']/'private'/(p+'_tce.parquet')]
    raw='period shipment_id chain_kg road_kg hub_kg partial_kg'
    rows=sql(f"""select '{p}' profile,period,count(*) tickets,sum(road_kg) road_kg,sum(hub_kg) hub_kg,sum(chain_kg) chain_kg,sum(partial_kg) partial_kg,median(chain_kg) chain_p50_kg,quantile_cont(chain_kg,0.95) chain_p95_kg,median(partial_kg) cfp_p50_kg,quantile_cont(partial_kg,0.95) cfp_p95_kg from ({view}) group by period order by period""")
    check(p+' ticket counts',len(rows)==12 and sum(x['tickets'] for x in rows)==607522)
    for col,fw in [('chain_kg',chain),('partial_kg',cfp)]:check(p+col,near(sum(x[col] for x in rows),total(p,fw)))
    derived('tickets'+p,p+' 逐票分布','footprint.analysis',files,rows,'kgCO₂e','月別總和、中位數及連續 P95，P0 依案例、月份、貨件、契約一對一',raw,607522,'N20/N23','兩種分配分開，非可加總結果')
    src=[source(x) for x in elements]
    r=sql(f"""select count(*) n,count(distinct (chain_id,sequence_no)) u,count(kgco2e) v,count(distinct chain_id) c from read_parquet({src}) where case_id='REP-TW-25' and activity_year=2025""")[0]
    check(p+' TCE key',list(r.values())==[1225355,1225355,1225355,607522])
    rows=sql(f"""select '{p}' profile,period,category_id,unit,count(*) elements,sum(quantity) quantity,sum(kgco2e) kgco2e from read_parquet({src}) group by all order by period,category_id""")
    check(p+' TCE sum',near(sum(x['kgco2e'] for x in rows),total(p,chain)))
    derived('tce'+p,p+' 逐元素分配','footprint.allocation',elements,rows,'kgCO₂e · t 或 tkm','按月、作業類別、單位彙總，不混合分母','chain_id sequence_no period category_id unit quantity kgco2e',1225355,'N20','僅工程里程')
for k,domain,src,n,key,title,tab,dim,amount in [
 ('trip','fleet','fleet',64637,'trip_id','逐趟營運分析','fleet.network fleet.eda footprint.analysis','period,facility_id,vehicle_type,control,route','km'),
 ('segment','transport','segments',134260,'segment_id','區段與空返','footprint.activity fleet.network','period,vehicle_type,control,empty','distance_km')]:
    path=source(paths[domain]/'private'/(src+'.parquet'))
    raw=f'{key} {amount} tkm litres road_wtw_kg'
    valid(path,key,raw,n)
    rows=sql(f"""select {dim},count(*) records,sum({amount}) km,sum(tkm) tkm,sum(litres) litres,sum(road_wtw_kg) road_kg,median({amount}) median_km,quantile_cont({amount},0.95) p95_km from '{path}' group by all order by {dim}""")
    check(k+' road',near(sum(x['road_kg'] for x in rows),sum(x['road_wtw_kg'] for x in datasets['energy'])))
    derived(k,title,tab,[path],rows,'km · L · tkm · kgCO₂e','分組總和與距離 P50/P95',raw+' '+dim,n,'GROUP','道路共用，無場站與 CFP')
path=source(paths['fleet']/'private/intervals.parquet')
raw='scheme purpose trip_id vehicle_type calibrated_p95 calibrated_p05 p50 target_fuel_litres'
valid(path,'scheme,purpose,trip_id',raw,26089)
rows=sql(f"""select scheme,purpose,vehicle_type,count(*) n,avg((target_fuel_litres between calibrated_p05 and calibrated_p95)::int) coverage,avg(calibrated_p95-calibrated_p05) width_l,median((calibrated_p95-calibrated_p05)/nullif(p50,0)) median_relative_width from '{path}' group by all order by scheme,purpose,vehicle_type""")
check('positive median and ordered',sql(f"select count(*) n from '{path}' where p50<=0 or calibrated_p95<calibrated_p05")[0]['n']==0)
derived('width','區間相對寬度','fleet.interval',[path],rows,'L · 比例','各切分與用途分組，平均命中、平均寬度、中位數((校準上界−下界)/P50)',raw,26089,'WIDTH','多個測試群非互斥，禁止跨群加總或外推')
path=source(paths['fleet']/'private/audit.parquet')
valid(path,'method,trip_id','method trip_id score injected',18402)
rows=sql(f"""select method,vehicle_type,flag,count(*) records,sum(injected::int) injected_count,median(score) p50_score,quantile_cont(score,0.95) p95_score from '{path}' group by all order by method,vehicle_type,flag""")
derived('anomaly','異常分數分布','fleet.anomaly',[path],rows,'筆 · 分數','按方法、車型及原旗標計數與分位數','method vehicle_type flag injected score',18402,'GROUP','同趟兩種方法不可加總。僅人工稽核排序。')
for k,file in [('risk','risk.json'),('version','dataVersion.json')]:
    src=source(paths['risk']/'adapter'/file)
    data=json.loads(Path(src).read_text())
    if k=='risk':register('risk','配對風險與年度節電熱圖','simulator.joint simulator.sensitivity',[src],[data],B,'tCO₂e · TWD',note='僅組織口徑。REP 配對，KERRY 僅年度節電。')
    if k=='version':
        # Retain the source version and schema as immutable lineage.
        data['hashes']={'risk.json':sha(U/'src/risk.json')}
        save(U/'src'/file,data)
    else:
        (U/'src'/file).write_bytes(Path(src).read_bytes())
take('trace','排放源逐池追溯','inventory.sources footprint.reconcile audit','revision','DASHBOARD_FACTOR_TRACEABILITY',B,'kgCO₂e · 原量見 unit',note='跨軌與氣體的活動量不得累加。KERRY 燃料非 CO₂ 無用途證據。',where=lambda x:not (x['case_id'].startswith('K') and float(x['kg'])==0 and x['gas'] in ['CH4','N2O']))
take('fields','資料契約與業務鍵','method.data','methods','DATA_DICTIONARY',S,'依欄位')
take('routes','路線效率','fleet.network method.synthetic','operations','transport_by_route',R,'km · L · tkm')
take('linear','線性模型診斷','fleet.interpretation','ml','regression_coefficients',R,'L')
path=source(paths['inventory']/'private/refrigerant.parquet')
cols='facility_id equipment_id species stock_open_kg stock_close_kg purchase_kg disposal_kg recovery_kg refill_kg loss_kg'
rows=sql(f"select {cols.replace(' ',',')} from '{path}' where case_id='REP-TW-25' order by facility_id,equipment_id")
register('coolant','冷媒物料流','inventory.calculation',[path],rows,R,'kg',note='設備補充量不直接視為逸散。')
path=source(paths['fleet']/'private/fleet.parquet')
cols='km tkm empty_km litres weight_t shipments'.split()
assert sql(f"select count(*) n from '{path}' where "+' or '.join(i+' is null' for i in cols))[0]['n']==0
rows=sql('select '+','.join(f'corr({a},{b}) "{a}-{b}"' for a in cols for b in cols)+f" from '{path}'")
corr=[dict(metric=a,**{b:rows[0][a+'-'+b] for b in cols}) for a in cols]
derived('correlation','車隊活動相關','fleet.eda',[path],corr,'r','全年逐趟 Pearson 相關，含自營與承攬',' '.join(cols),64637,'PEARSON','描述性，無因果推論')
for p in ('P0','P1','P2'):
    a=source(paths['transport']/'private/org.parquet')
    b=source(paths['revision']/'private'/(p+'_delta.parquet'))
    view=f"""select month,facility_id,vehicle_type,kgco2e kg from '{a}' where family!='grid' and case_id='REP-TW-25' union all select month,facility_id,null,kg from '{b}' where case_id='REP-TW-25' and profile='{p}'"""
    rows=sql(f"select '{p}' profile,month,facility_id,vehicle_type,count(*) entries,count(kg) valid,sum(kg) known_kg from ({view}) group by all order by month,facility_id,vehicle_type")
    check(p+' organization grouping',near(sum(x['known_kg'] for x in rows),total(p,org)) and all(x['entries']==x['valid'] for x in rows))
    derived('site'+p,p+' 據點與車型','inventory.hotspot',[a,b],rows,'kgCO₂e','僅加總 運輸基線非 grid 既有排放與對應 修訂版已發布取代池，按月、站、車型分列','month facility_id vehicle_type kgco2e family kg profile',sum(x['entries'] for x in rows),'SUM','未標車型保留空值，無分攤。')
take('hub','出站受益分配','footprint.allocation','operations','hub_summary',R,'t')
take('ev','S3 電動化損益平衡','simulator.sensitivity','scenarios','EV_BREAK_EVEN',R,'kgCO₂e · km · kWh/km')
take('avoid','避免排放獨立列示','simulator.scenario','scenarios','AVOIDED_EMISSIONS_SEPARATE_RESULTS',R,'kgCO₂e',note='不扣抵盤查。未證成替代基準的數值拒算。')
take('substitution','S8b 功能等效試驗','simulator.scenario','scenarios','SUBSTITUTION_SENSITIVITY',R,'kg · 比例',note='須確認耐刺、張力、破損與負荷，未知淨效益拒算。')
take('cycles','循環策略結果','simulator.scenario','scenarios','CIRCULARITY_SCENARIO_RESULTS',R,'kg · 次')
take('mcTests','減量抽樣收斂','simulator.uncertainty','scenarios','MONTE_CARLO_CONVERGENCE',R,'tCO₂e')
take('stress','柴油歷史價格壓力測試','simulator.cost','risk','DIESEL_PRICE_STRESS',R,'TWD · TWD/L',note='價格歷史點測試，與聯合抽樣分列。')
take('pricing','能源費口徑','simulator.cost','risk','COST_ASSUMPTIONS_REGISTER',R,'TWD/L · TWD/kWh')
take('finance','財務證據缺口','simulator.cost','risk','FINANCIAL_DATA_GAP_REGISTER',S,'決策')
take('uncertainty','係數不確定性','audit','revision','FACTOR_UNCERTAINTY_REGISTER',S,'適用性')
take('coverage','修訂後涵蓋比例','footprint.waste','revision','FACTOR_COVERAGE_REPORT',R,'依 unit',note='僅 現行修訂涵蓋，至少一種氣體不代表完整。')
take('kscreen','企業廢棄物等篩選','inventory.quality','revision','KERRY_NONINVENTORY_SCREEN',K,'kgCO₂e',note='非盤查、非企業實績。不得加回年度小計。')
take('fuelScreen','企業燃料用途上限試驗','inventory.quality','revision','FUEL_SCREEN',K,'kgCO₂e',note='假設上限，非燃料實際用途，不加入盤查。')
risk=datasets['risk'][0]
check('risk profile keys',len(set((x['profile'],x['scenario'],x['price_case']) for x in risk['cells']))==len(risk['cells'])==12)
check('paired 5000',all(x['n']==5000 and x['case_id']=='REP-TW-25' and near(sum(x[k] for k in ['S6_better_pct','S7_better_pct','tradeoff_pct','boundary_pct']),100) for x in risk['paired']))
heat=read(source(paths['risk']/'KERRY_ENERGY_COST_SENSITIVITY.csv'))
for g in risk['heat']:
    grid=[x for x in heat if x['profile']==g['profile']]
    assert len(grid)==1717
    for r in grid:
        i=round(float(r['saving_rate'])*1000)
        j=g['tariffs'].index(float(r['tariff']))
        assert near(g['carbon'][i],float(r['reduction_t'])) and near(g['cost'][j][i],float(r['energy_saved_TWD']))
    check('1717 KERRY cells '+g['profile'],True)
check('risk summary vs charts',all(any(a['scenario']==b['scenario'] and a['price_case']==b['price_case'] and a['profile']==b['profile'] and near(a['energy_mean'],b['energy_mean']) and near(a['carbon_mean'],b['carbon_mean']) for b in datasets['jointSummary']) for a in risk['cells']))
check('tce carrier road unchanged',all(near(sum(x['kgco2e'] for x in datasets['cat'] if x['profile']==p and x['kind']=='TOC'),datasets['roads'][0]['road_wtw_kg']) for p in ('P0','P1','P2')))
check('energy meter',all(near(x['handling_kwh']+x['base_kwh']+x['unallocated_charging_kwh'],x['total_kwh']) for x in datasets['energycheck']))
check('sim case key',len(set(tuple(x[k] for k in ['case_id','profile','accounting_framework','scenario','level']) for x in datasets['sim']))==len(datasets['sim']))
for k,rows in datasets.items():
    if k!='risk':save(P/(k+'.json'),rows)
for k,item in meta.items():
    if k=='risk':
        item.update(digest=sha(U/'src'/'risk.json'),count=1)
    else:
        item['digest']=sha(P/(k+'.json'))
        item['count']=len(datasets[k])
save(U/'src/meta.json',meta)
write('DERIVED_ANALYSIS_MANIFEST',analyses)
write('DATA_TESTS',tests)
print(len(tests),len(meta),len(analyses))
