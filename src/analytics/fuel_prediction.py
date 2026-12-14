"""Historical pickle import path. Fixed predictions only."""
from sklearn.base import BaseEstimator, RegressorMixin
from .feature_engineering import validate_features


class TypeDistanceBaseline(RegressorMixin, BaseEstimator):
    def predict(self, x):
        validate_features(x.columns)
        return x.vehicle_type.map(self.type_rate_).fillna(self.fleet_rate_).to_numpy() * x.planned_km.to_numpy()
