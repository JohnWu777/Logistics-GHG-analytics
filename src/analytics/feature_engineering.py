"""Explicit, closed pre-departure feature contract."""
import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

RAW = [
    "record_date", "planned_km", "planned_order_t", "planned_stops",
    "planned_route", "planned_empty_return", "home_id", "vehicle_type",
    "age_years", "planned_order_capacity_ratio",
]
NUMERIC = [
    "planned_km", "planned_order_t", "planned_stops", "age_years",
    "planned_order_capacity_ratio", "planned_empty_return", "weekday_sin",
    "weekday_cos", "annual_sin", "annual_cos",
]
CATEGORICAL = ["planned_route", "home_id", "vehicle_type"]
FEATURES = NUMERIC + CATEGORICAL
TARGET = "target_fuel_litres"


def validate_features(columns):
    if len(columns) != len(RAW) or set(columns) != set(RAW):
        raise ValueError("Pre-departure input must match the approved feature contract exactly")


def transform(table):
    validate_features(table.columns)
    date = pd.to_datetime(table.record_date, errors="raise")
    weekly = 2 * np.pi * date.dt.dayofweek / 7
    annual = 2 * np.pi * (date.dt.dayofyear - 1) / 365
    return table.assign(
        weekday_sin=np.sin(weekly), weekday_cos=np.cos(weekly),
        annual_sin=np.sin(annual), annual_cos=np.cos(annual),
        planned_empty_return=table.planned_empty_return.astype(float),
    )[FEATURES]


