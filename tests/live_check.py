import json,hashlib,re,csv
from pathlib import Path
from urllib.request import urlopen,HTTPError
import sys
D=Path(__file__).resolve().parents[1]
port=str(int(sys.argv[1])) if len(sys.argv)>1 else '8068'
U=D/'dashboard'
read=lambda p:json.loads(p.read_text())
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
x=read(U/'src/meta.json')
for k,m in x.items():
    if k=='risk':continue
    p=U/'public/data'/(k+'.json')
    with urlopen('http://127.0.0.1:'+port+'/data/'+p.name) as res:
        assert hashlib.sha256(res.read()).hexdigest()==m['digest']==sha(p)
    assert sha(U/'dist/data'/p.name)==m['digest']
print('live tables',len(x)-1)
for profile in ['P0','P1','P2']:
    path='http://127.0.0.1:'+port+'/lookup?case=REP&mode=ticket&profile='+profile+'&shipment_id=20250101-H01-000-1-S001'
    r=json.load(urlopen(path));assert len(r)==1
    assert abs(r[0]['chain_kg']-r[0]['hub_kg']-r[0]['road_kg'])<1e-7
    print(profile, r[0]['chain_kg'],r[0]['partial_kg'])
    try:urlopen(path.replace('REP','KERRY'));raise RuntimeError
    except HTTPError as e:assert e.code==400
print('KERRY blocked on three profiles')
for folder in [U/'src',U/'public']:
    for p in folder.rglob('*'):
        if p.is_file():
            s=p.read_text()
            assert not re.search(r'\bB[123]\b|\bTrack B\b|service_carbon_stage05|dlca_stage04|/data/stage06|Math.random',s),p
print('active source ids clean')
for p in D.glob('*.csv'):
    with p.open() as f:
        rr=csv.reader(f);n=len(next(rr));assert all(len(row)==n for row in rr),p
print('register columns OK')
