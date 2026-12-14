"""Cross-check published headline values against the sealed Dashboard tables."""
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
checks=[]
def data(k):
    return json.loads((root/'dashboard/public/data'/f'{k}.json').read_text())
def match(stage,value,fmt=',.3f'):
    text=(root/(f'stages/{stage:02}/README.md' if stage else 'README.md')).read_text()
    label=format(value,fmt).replace('-','−')
    assert label in text,(stage,label)
    checks.append([stage,label])
for x in data('total'):
    if x['known_t'] is not None:match(0,x['known_t'])
for x in data('activity'):
    if x['metric'] in ['diesel','gasoline','electricity']:match(1,x['quantity'],',.0f')
for x in data('inherit'):match(3,x['trips'],',d')
for x in data('scope'):
    if x['profile']=='P1':match(4,x['known_t'])
for x in data('life'):
    if x['profile']=='P1':match(5,x['kg']/1000)
for x in data('total'):
    if x['profile']=='P1' and x['kg_per_tkm'] is not None:
        match(5,x['denominator_tkm'])
        match(5,x['kg_per_tkm'],'.6f')
for x in data('pca')[:2]:match(6,x['share']*100,'.2f')
for x in data('model'):
    if x['partition']=='test' and x['selected']=='True':match(6,x['mae_l'])
for x in data('intervals'):
    if x['dimension']=='overall':match(6,x['calibrated_coverage']*100,'.2f')
for x in data('iforest'):match(6,x['precision']*100,'.2f')
for x in data('sim'):
    if x['profile']=='P1' and x['case_id']=='REP-TW-25' and x['accounting_framework']=='ISO14064_1' and x['level']=='middle' and len(x['scenario'])==2:
        if x['comparable_reduction_kg'] is not None:match(7,x['comparable_reduction_kg']/1000)
        else:assert x['status']=='HOLD'
for x in data('jointSummary'):
    if x['profile']=='P1' and x['price_case']=='reference':
        match(7,x['carbon_mean']);match(7,x['energy_mean']/10000)
for x in data('grid'):
    if x['level']=='middle':match(7,x['reduction_t'])
print('Published value checks',len(checks))
