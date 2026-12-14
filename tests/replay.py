"""Local verification of trusted, digest-pinned test populations. Never fits estimators."""
from src.catalog import INDEX, resolve, ROOT
from src.analytics.feature_engineering import RAW
import pandas as pd
import numpy as np
import json, joblib
from threadpoolctl import threadpool_limits

def source(name):
    return resolve("fleet/dashboard_data/"+name)

def rows(name):
    data=pd.read_parquet(resolve("fleet/private/"+name+".parquet"))
    assert set(data.case_id)=={"REP-TW-25"}
    return data

def compare(a,b):
    np.testing.assert_allclose(a,b,atol=1e-6,rtol=1e-7)

def verify():
    assert json.loads(source("MODEL_INPUT_CONTRACT.json").read_text())["features"]==RAW
    models={v['sha256']:k for k,v in INDEX.items() if v['path'].endswith('.joblib')}
    assert len(models)==14
    registry=pd.read_csv(source("model_registry.csv"))
    assert set(models)<=set(registry.artifact_sha256)
    def load(name,scheme='temporal'):
        row=registry[(registry.scheme==scheme)&(registry.model_id==name)]
        return joblib.load(resolve(models[row.artifact_sha256.item()]))
    data=rows("predictions")
    cohort=rows("cohort").set_index("trip_id")
    assert cohort.index.is_unique
    test=cohort.grouped_vehicle=='test'
    assert not set(cohort[test].vehicle_id)&set(cohort[~test].vehicle_id)
    assert not data.duplicated(['trip_id','scheme','model_id','partition']).any()
    normal=source("normal_rate_coefficients.csv")
    params=pd.read_csv(normal)
    features=['age_years','planned_order_capacity_ratio','planned_stops','planned_empty_return']
    metrics=pd.read_csv(source("model_metrics.csv"))
    assert len(metrics)==28
    for (scheme,name),g in data.groupby(['scheme','model_id']):
        x=cohort.loc[g.trip_id]
        assert (x[scheme].to_numpy()==g.partition.to_numpy()).all()
        compare(x.target_fuel_litres,g.target_fuel_litres)
        if name.startswith('M'):
            y=np.maximum(0,load(name,scheme).predict(x[RAW]))
        else:
            assert x.eligible.all()
            p=params[params.scheme==scheme].set_index('vehicle_type').loc[x.vehicle_type]
            rate=p.baseline.to_numpy() if name=='N0' else p.intercept.to_numpy()+(p[features].to_numpy()*x[features].to_numpy(float)).sum(1)
            y=rate*x.planned_km.to_numpy()
        compare(y,g.predicted_fuel_litres)
        for part,a in g.groupby('partition'):
            m=metrics[(metrics.partition==part)&(metrics.model_id==name)&(metrics.scheme==scheme)]
            assert len(a)==m.rows.item()
            compare(np.abs(a.predicted_fuel_litres-a.target_fuel_litres).mean(),m.mae_l.item())
    print("predictions",len(data),"metrics",len(metrics))
    intervals=rows("intervals")
    a=intervals[intervals.purpose=='actual']
    for q in ['p05','p50','p95']:
        compare(load('quantile-'+q).predict(cohort.loc[a.trip_id,RAW]),a['raw_'+q])
    for m in pd.read_csv(source("prediction_interval_metrics.csv")).query("dimension=='overall'").itertuples():
        g=intervals[(intervals.scheme==m.scheme)&(intervals.purpose==m.purpose)]
        assert len(g)==m.rows
        compare(g.target_fuel_litres.between(g.calibrated_p05,g.calibrated_p95).mean(),m.calibrated_coverage)
    audit=rows("audit")
    saved=load("isolation_forest")
    context=saved['context']
    def audit_features(table, context):
        route_rate = pd.Series(
            [context["route_type_rate"].get(key) for key in zip(table.vehicle_type, table.route, strict=True)],
            index=table.index, dtype=float,
        )
        typical = route_rate.fillna(table.vehicle_type.map(context["type_rate"])).fillna(context["overall_rate"])
        return pd.DataFrame({
            "fuel_relative_to_type_route": table.actual_fuel_litres / (table.actual_km * typical),
            "mass_utilization": table.actual_tkm / table.capacity_km,
            "empty_km_fraction": table.empty_km / table.actual_km,
            "km_per_leg": table.actual_km / table.actual_stops,
        })
    
    
    def make_scores(table, model, context, center, scale):
        observed = table.copy()
        observed["isolation_forest"] = -model.score_samples(audit_features(table, context))
        observed["residual_mad"] = np.abs(observed.residual_litres - center) / scale
        return observed
    
    
    for method,g in audit.groupby("method"):
        scores=make_scores(g,saved["model"],context,saved["residual_center"],saved["residual_scale"])
        compare(scores[method],g.score)
        assert (g.flag==(g.score>=g.threshold)).all()
    print("intervals",len(intervals),"audit",len(audit),"models",len(models))

if __name__=='__main__':
    with threadpool_limits(limits=1):
        verify()
