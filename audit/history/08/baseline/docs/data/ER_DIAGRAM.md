# 資料模型

關聯從父表指向多筆子列。帶 case_id 的外鍵同時比對案例。可空關聯見字典。分段是趟與票的連接點，沿 trip_shipments → trip_segments → trips 可取得派車單。

```mermaid
erDiagram
    source_registry ||--o{ emission_factors : "source_id"
    source_registry ||--o{ official_benchmark : "source_id"
    cases ||--o{ facilities : "case_id"
    source_registry ||--o{ facilities : "source_id"
    facilities ||--o{ vehicles : "facility_id"
    cases ||--o{ vehicles : "case_id"
    source_registry ||--o{ vehicles : "source_id"
    facilities ||--o{ equipment : "facility_id"
    cases ||--o{ equipment : "case_id"
    source_registry ||--o{ equipment : "source_id"
    vehicles ||--o{ trips : "vehicle_id"
    cases ||--o{ trips : "case_id"
    source_registry ||--o{ trips : "source_id"
    trips ||--o{ trip_segments : "trip_id"
    facilities ||--o{ trip_segments : "origin_id"
    facilities ||--o{ trip_segments : "destination_id"
    cases ||--o{ trip_segments : "case_id"
    source_registry ||--o{ trip_segments : "source_id"
    cases ||--o{ shipments : "case_id"
    source_registry ||--o{ shipments : "source_id"
    trip_segments ||--o{ trip_shipments : "segment_id"
    shipments ||--o{ trip_shipments : "shipment_id"
    cases ||--o{ trip_shipments : "case_id"
    source_registry ||--o{ trip_shipments : "source_id"
    vehicles ||--o{ fuel_records : "vehicle_id"
    equipment ||--o{ fuel_records : "equipment_id"
    trips ||--o{ fuel_records : "trip_id"
    cases ||--o{ fuel_records : "case_id"
    source_registry ||--o{ fuel_records : "source_id"
    facilities ||--o{ electricity_records : "facility_id"
    cases ||--o{ electricity_records : "case_id"
    source_registry ||--o{ electricity_records : "source_id"
    facilities ||--o{ refrigerant_records : "facility_id"
    cases ||--o{ refrigerant_records : "case_id"
    source_registry ||--o{ refrigerant_records : "source_id"
    refrigerant_records ||--o{ material_movements : "balance_id"
    equipment ||--o{ material_movements : "equipment_id"
    cases ||--o{ material_movements : "case_id"
    source_registry ||--o{ material_movements : "source_id"
    emission_factors ||--o{ scope3_activities : "factor_id"
    cases ||--o{ scope3_activities : "case_id"
    source_registry ||--o{ scope3_activities : "source_id"
    source_registry ||--o{ gwp_factors : "source_id"
    emission_factors ||--o{ results : "factor_id"
    gwp_factors ||--o{ results : "gwp_id"
    cases ||--o{ results : "case_id"
    source_registry ||--o{ results : "source_id"
```

results.activity_key 依公式指定表名與複合主鍵，入帳前檢查存在性與案例；多筆活動依配置表追溯後才彙總。

## Stage 05 排放分配

```mermaid
erDiagram
    trip_segments ||--|| transport_segment_emissions : segment_id
    transport_segment_emissions ||--o{ shipment_segment_allocation : segment_id
    shipments ||--o{ shipment_segment_allocation : shipment_id
    shipments ||--|| shipment_carbon_footprint : shipment_id
    trips ||--|| trip_emissions : trip_id
    facilities ||--o{ facility_service_emissions : facility_id
    emission_inventory }o--o{ track_a_track_b_reconciliation : activity_key
```

逐票結果同時取決於任務空段和裝卸兩端站月分配，三層對帳各自使用相同的組織 BASELINE。

