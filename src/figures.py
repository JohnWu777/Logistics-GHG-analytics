"""Replot sealed table values. Never calls the simulation or fits a model."""
import os, json, csv
from collections import Counter
from catalog import ROOT, resolve, local, digest
os.environ.setdefault('MPLCONFIGDIR',str(ROOT/'.local/plot'))
import matplotlib as mpl
mpl.use('Agg')
import matplotlib.pyplot as plt
blue,teal,amber,red,navy='#286BA6','#118379','#E6A33C','#BE5452','#17324A'
mpl.rcParams.update({'font.size':10,'text.color':navy,'axes.labelcolor':navy,'xtick.color':navy,'ytick.color':navy,'axes.spines.top':False,'axes.spines.right':False,'axes.spines.left':False,'axes.spines.bottom':False})
out=ROOT/'docs/figures'
catalog=json.loads(local('dashboard/src/meta.json').read_text())
refs={}
def get(k):
    f=local(f'dashboard/public/data/{k}.json')
    assert digest(f)==catalog[k]['digest']
    return json.loads(f.read_text())
def start(i,title,note,n=1):
    global fig
    fig,axs=plt.subplots(1,n,figsize=(10,4.65))
    fig.subplots_adjust(left=.185,right=.92,top=.74,bottom=.18,wspace=.45)
    fig.text(.037,.898,'STAGE '+i+'    /    TAIWAN    •    2025',weight='bold',color=teal,fontsize=9)
    fig.text(.035,.802,title,weight='bold',fontsize=17)
    fig.text(.037,.045,note,color='#52677B',fontsize=9)
    for a in fig.axes:
        a.set_axisbelow(True);a.grid(axis='x',color='#E4EBEF');a.tick_params(length=0,pad=7)
    return axs
def save(name,keys):
    fig.savefig(out/(name+'.png'),dpi=155,facecolor='white')
    plt.close(fig)
    refs[name]=[f'dashboard/public/data/{k}.json' for k in keys.split()] or ['data/reference/data_availability_matrix.csv']
def bars(ax,items,fmt='.1f'):
    labels=[k for k,v in items];v=[v for k,v in items]
    b=ax.barh(labels,v,color=[red if x<0 else teal if i==0 else blue for i,x in enumerate(v)],height=.57)
    ax.bar_label(b,labels=[format(x,fmt) for x in v],padding=5,fontsize=9)
    ax.invert_yaxis();ax.set_xlim(min(0,min(v)*1.1)-(.14*max(v) if min(v)<0 else 0),max(v)*1.23)
a=start('01','Public evidence by availability','KERRY  •  28 requirements in the 2025 case-selection matrix. Counts describe evidence, not emissions.')
c=Counter(x['status'] for x in csv.DictReader(resolve('snapshot/data/reference/data_availability_matrix.csv').open(encoding='utf-8-sig')) if x['company']=='嘉里大榮物流' and x['year']=='2025')
bars(a,[(k.title(),v) for k,v in c.items()],'d');save('01-coverage','')
a=start('02','GWP100 depends on gas and assessment','kg CO₂e per kg of gas  •  Select the correct species and edition before applying any multiplier.')
g={x['gwp_id']:x['value'] for x in get('gwpFactors')}
bars(a,[(k,g[k]) for k in ('AR5-CH4-fossil','AR6-CH4-fossil','AR5-N2O','AR6-N2O')]);save('02-gwp','gwpFactors')
a=start('03','Trip coverage by operator','REP  •  Annual trip population. Contractor fuel is carried separately from recorded fleet fuel.')
bars(a,[(x['control'].title(),x['trips']) for x in get('inherit')],',d');save('03-trips','inherit')
a=start('04','Direct road fuel leads the inventory','REP  •  P1  •  Top six organizational sources, tCO₂e. Partial coverage.')
bars(a,[(x['emission_source'].replace('_',' '),x['kg']/1000) for x in get('hot') if x['case_id']=='REP-TW-25' and x['profile']=='P1' and x['accounting_framework']=='ISO14064_1'][:6],',.1f');save('04-hotspots','hot')
a=start('05','Transport chain composition','REP  •  P1  •  tCO₂e. Road and hub operations form the chain. The service CFP uses a separate boundary.')
bars(a,[(label,sum(x['kgco2e'] for x in get('cat') if x['profile']=='P1' and x['kind']==k)/1000) for label,k in [('Road TOC','TOC'),('Hub HOC','HOC')]],',.3f');save('05-chain','cat')
a,b=start('06','Three distinct operating profiles','REP  •  120 operating vehicles. Fuel intensity is in litres per 100 km. Clusters also reflect vehicle type.',2)
for i,color in enumerate([blue,teal,amber],1):
    p=[r for r in get('points') if r['cluster']==i]
    a.scatter([r['pc1'] for r in p],[r['pc2'] for r in p],s=24,alpha=.75,color=color,label='C'+str(i))
a.legend(frameon=False,ncol=3,loc='upper center',fontsize=8)
a.margins(y=.19);a.set_xlabel('PC1  ·  73.37%');a.set_ylabel('PC2  ·  14.34%')
bars(b,[('C'+str(x['cluster']),x['l_100km']) for x in get('clusters')]);b.set_xlabel('L / 100 km');save('06-clusters','points pca clusters')
a,b=start('06','Unseen vehicles expose an interval gap','REP  •  Left: selected test MAE in litres. Right: empirical coverage of 90% intervals. Different target populations.',2)
def label(x):return ('Time' if x['scheme']=='temporal' else 'Unseen')+' / '+('actual' if x['purpose']=='actual' else 'normal')
bars(a,[(label(x),x['mae_l']) for x in get('model') if x['selected']=='True' and x['partition']=='test'],'.3f')
bars(b,[(label(x),100*x['calibrated_coverage']) for x in get('intervals') if x['dimension']=='overall'],'.2f')
b.axvline(90,color=amber,ls='--');a.set_xlabel('MAE (L)');b.set_xlabel('Coverage (%)');save('06-replay','model intervals')
a=start('06','Anomaly flags need manual review','REP  •  9,201 test trips per method with 133 injected positives. Precision and recall in percent.')
bars(a,[(name+' / '+k,r[k]*100) for r,name in zip(get('iforest'),['IF','MAD']) for k in ['precision','recall']],'.2f');save('06-audit','iforest')
a=start('07','Annual reduction under fixed assumptions','REP  •  P1 inventory, mid case vs S0 in tCO₂e. Negative means an increase. S8 is on hold.')
bars(a,[(x['scenario'],x['comparable_reduction_kg']/1000) for x in get('sim') if x['case_id']=='REP-TW-25' and x['profile']=='P1' and x['accounting_framework']=='ISO14064_1' and x['level']=='middle' and len(x['scenario'])==2 and x['comparable_reduction_kg'] is not None],'.2f');save('07-scenarios','sim')
a=start('07','Tornado  /  diesel efficiency drives the range','REP  •  S6, P1 inventory. One parameter at a time, annual reduction in tCO₂e. Dashed line marks the mid case.')
d={}
for r in get('oat'):
    if r['scenario']=='S6' and r['framework']=='ISO14064_1':d.setdefault(r['parameter'],[]).append(r['saving_kg']/1000)
for k,v in sorted(d.items(),key=lambda z:max(z[1])-min(z[1])):
    a.barh(k.replace('_',' '),max(v)-min(v),left=min(v),color=teal,height=.6)
    a.scatter([min(v),max(v)],[k.replace('_',' ')]*2,c=blue,s=15)
a.axvline(d['fuel_efficiency'][1],ls='--',color=amber);a.set_xlim(140,610);save('07-tornado','oat')
a,b=start('07','Carbon and energy savings under uncertainty','REP  •  P1 inventory. Left: P05–P95 and median, 5,000 draws. Right: average annual energy savings by price case.',2)
for k,col in [('S6',blue),('S7',teal)]:
    m,=[r for r in get('mc') if r['profile']=='P1' and r['framework']=='ISO14064_1' and r['scenario']==k]
    a.plot([m['p05_t'],m['p95_t']],[k]*2,c=col,lw=5);a.scatter(m['p50_t'],k,c=navy,s=80,zorder=5)
    d={r['price_case']:r['energy_mean']/1e6 for r in get('jointSummary') if r['profile']=='P1' and r['scenario']==k}
    b.plot(['Adverse','Reference','Favorable'],[d[i] for i in ['adverse','reference','favorable']],marker='o',label=k,color=col)
a.margins(y=.45);a.set_xlabel('Reduction (tCO₂e)');b.set_ylabel('TWD million');b.legend(frameon=False);save('07-risk','mc jointSummary')
(out/'sources.json').write_text(json.dumps(refs,indent=2)+'\n')
