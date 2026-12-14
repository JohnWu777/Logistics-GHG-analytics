"""Verify the independent tree against source and migration fingerprints."""
from src.catalog import ROOT, local, digest, INDEX
import csv,json,re,zipfile,hashlib
def read(file):
    with local(file).open(encoding='utf-8-sig',newline='') as f:return list(csv.DictReader(f))
def verify():
    rows=read('SOURCE_PROVENANCE.csv')
    assert len(rows)==len({x['original_path'] for x in rows})==2186
    assert sum(r['tracked']=='True' for r in rows)==1894
    changed=[]
    for x in rows:
        if not x['new_path']:
            assert x['purpose']=='INDEX_ONLY'
            continue
        assert digest(local(x['new_path']))==x['target_sha256'],x['new_path']
        if x['target_sha256']!=x['sha256']:
            changed.append(x['new_path'])
            assert x['purpose'] in ('PORT','DISPLAY')
    assert len(changed)==10
    for record in read('ARTIFACT_REGISTER.csv'):
        assert digest(local(record['new_path']))==record['target_sha256'],record['new_path']
    for k in json.loads(local('data/versions.json').read_text())['official'].values():assert k in INDEX
    for r in read('FIGURE_REGISTER.csv'):
        if r['purpose']=='DISPLAY':
            for f in r['dependencies'].split('|'):assert local(f.strip()).exists()
    for f in [ROOT/'README.md',*ROOT.glob('stages/*/README.md'),*ROOT.glob('*REPORT.md'),*ROOT.glob('docs/*.md')]:
        for p in re.findall(r'\]\(([^)]+)\)',f.read_text()):
            if not p.startswith(('https://','http://','#')):assert (f.parent/p).exists(),(f.name,p)
    for p in (ROOT/'src',ROOT/'tests',ROOT/'dashboard/src',ROOT/'dashboard/public'):
        for f in p.rglob('*'):
            if f.is_file() and f.suffix in ['.py','.sh','.tsx','.ts','.json','.cjs']:
                assert not re.search('releases/'+'ta'+'sk|logistics-'+'carbon-analytics|/Us'+'ers/',f.read_text(),re.I),f
    with zipfile.ZipFile(local('dashboard/package/V2-Data-Package.zip')) as z:
        m=json.loads(z.read('manifest.json'))
        assert len(z.namelist())==115 and m['tables']==107
        for k,v in m['files'].items():assert digest(local('dashboard/'+k))==hashlib.sha256(z.read(k)).hexdigest()==v
    print('source paths',len(rows),'ported',len(changed),'byte-identical',sum(bool(x['new_path']) for x in rows)-len(changed))
if __name__=='__main__':verify()
