"""Read frozen results from the selected release."""
from catalog import resolve,local
import csv,json,argparse
v=json.loads(local('data/versions.json').read_text())
cli=argparse.ArgumentParser()
cli.add_argument('table',choices=v['official'],default='annual',nargs='?')
cli.add_argument('--profile',choices=v['profiles'])
cli.add_argument('--case',choices=v['cases'])
a=cli.parse_args()
with resolve(v['official'][a.table]).open(encoding='utf-8-sig') as f:
    reader=csv.DictReader(f)
    for key,arg in [('profile',a.profile),('case_id',a.case)]:
        if arg and key not in reader.fieldnames:cli.error('No selection key '+key)
    for row in reader:
        if a.profile and row['profile']!=a.profile:continue
        if a.case and row['case_id']!=a.case:continue
        print(json.dumps(row,ensure_ascii=False))
