"""Create the private V2 data package without any local storage or API credentials."""
from catalog import ROOT,local,digest
from zipfile import ZipFile, ZIP_DEFLATED, ZipInfo
import json,hashlib
base=local('dashboard')
out=local('dashboard/package')
out.mkdir(exist_ok=True)
members=sorted((base/'public/data').glob('*.json'))+[base/'src'/name for name in
    ('adapter.ts','riskAdapter.ts','meta.json','dataVersion.json','risk.json','tabs.json')]
meta=json.loads((base/'src/meta.json').read_text())
assert len(members)==113 and len(meta)==108
for k,v in meta.items():
    file=base/('src/risk.json' if k=='risk' else f'public/data/{k}.json')
    assert digest(file)==v['digest']
    if k!='risk':assert len(json.loads(file.read_text()))==v['count']
files={str(p.relative_to(base)):p.read_bytes() for p in members}
files['CONNECT.md']=(base/'CONNECT.md').read_bytes()
manifest={'version':'2025.1','year':2025,'visibility':'private','tables':107,'risk':'src/risk.json','lookup':'local only',
          'files':{k:hashlib.sha256(v).hexdigest() for k,v in files.items()}}
files['manifest.json']=(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n').encode()
(out/'manifest.json').write_bytes(files['manifest.json'])
dest=out/'V2-Data-Package.zip'
with ZipFile(dest,'w') as z:
    for name,b in files.items():z.writestr(ZipInfo(name,(2026,12,14,0,0,0)),b,compress_type=ZIP_DEFLATED)
with ZipFile(dest) as z:
    assert z.testzip() is None and set(z.namelist())==set(files)
    assert all(z.read(k)==v for k,v in files.items())
print(len(files),'verified package members',digest(dest))
