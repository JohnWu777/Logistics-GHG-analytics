"""Loopback only. Run from repository root after the production build."""
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Lock
query_lock=Lock()
from urllib.parse import urlsplit,parse_qs
import json,duckdb,re,sys
dist=Path(__file__).resolve().parents[1]/'dashboard/dist'
assert (dist/'index.html').is_file()
port=int(sys.argv[1]) if len(sys.argv)>1 else 8068
db=duckdb.connect()
db.execute("set threads=2; set memory_limit='1GB'")
from catalog import resolve,ROOT
def table(key):
    return resolve(key).relative_to(ROOT).as_posix()
import os
os.chdir(ROOT)
cfp=table('transport/private/shipment_cfp.parquet')
chain=table('transport/private/shipments_chain.parquet')
tickets={p:table(f'revision/private/{p}_shipments.parquet') for p in ('P1','P2')}
audit=table('fleet/private/audit.parquet')
def query(mode,p,q):
    assert p in ('P0','P1','P2')
    if mode=='ticket':
        code=q.get('shipment_id','').strip()
        assert re.fullmatch('[0-9A-Za-z_-]{1,64}',code)
        view=f"""select a.shipment_id,a.period,a.contract_id,a.weight_t,a.ref_tkm,b.road_kg,b.hub_kg,b.chain_kg,a.partial_kg
        from '{cfp}' a join '{chain}' b using(case_id,period,contract_id,shipment_id) where a.case_id='REP-TW-25'""" if p=='P0' else f"select shipment_id,period,contract_id,weight_t,ref_tkm,road_kg,hub_kg,chain_kg,partial_kg from '{tickets[p]}' where profile='{p}' and case_id='REP-TW-25'"
        result=db.execute(f'select * from ({view}) where shipment_id=?',[code])
    elif mode=='audit':
        cond=["case_id='REP-TW-25'"];args=[]
        for k in ['record_date','vehicle_type','vehicle_id','route','method','flag']:
            if q.get(k):
                cond.append('lower(cast('+k+' as varchar))=lower(?)')
                args.append(q[k][:100])
        order={'score':'score desc','date':'record_date','residual':'abs(residual_litres) desc'}[q.get('sort','score')]
        limit=int(q.get('limit','25'))
        assert limit in [10,25,50,100]
        result=db.execute(f"""select trip_id,vehicle_id,record_date,vehicle_type,route,method,score,flag,actual_fuel_litres,predicted_fuel_litres,residual_litres,threshold from '{audit}' where {' and '.join(cond)} order by {order},trip_id limit {limit}""",args)
    else:raise ValueError
    cols=[c[0] for c in result.description]
    return [dict(zip(cols,row)) for row in result.fetchall()]
class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*a,**kw):super().__init__(*a,directory=str(dist),**kw)
    def do_HEAD(self):return self.send_error(405)
    def do_GET(self):
        if self.headers.get('Host') not in [f'127.0.0.1:{port}',f'localhost:{port}'] or self.headers.get('Sec-Fetch-Site')=='cross-site':return self.send_error(403)
        url=urlsplit(self.path)
        if url.path!='/lookup':return super().do_GET()
        try:
            q={k:v[0] for k,v in parse_qs(url.query).items()}
            if q['case']!='REP':raise ValueError
            with query_lock:
                body=json.dumps(query(q['mode'],q['profile'],q),default=str,allow_nan=False).encode()
        except (AssertionError,KeyError,ValueError,duckdb.Error):return self.send_error(400)
        self.send_response(200)
        self.send_header('Content-Type','application/json')
        self.send_header('Cache-Control','no-store')
        self.end_headers();self.wfile.write(body)
    def log_message(self,*args):pass
if __name__=='__main__':ThreadingHTTPServer(('127.0.0.1',port),Handler).serve_forever()
