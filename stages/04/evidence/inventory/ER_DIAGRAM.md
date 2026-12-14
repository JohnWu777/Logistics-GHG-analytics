# 增量關聯 · 2025-v1｜2026-12-12

依 S03、T01 與 DATA_CONTRACT。各關係均帶 case_id，僅顯示本版需要的連接。

```mermaid
erDiagram
    facilities ||--o{ vehicles : home
    vehicles ||--o{ trips : dispatch
    trips ||--|{ legs : trip_id
    trips ||--o| fuel_records : road_only
    legs ||--o{ trip_shipments : segment_id
    shipments ||--|{ trip_shipments : shipment_id
    shipments ||--|{ transport_chain_elements : chain_id
    operation_categories ||--o{ transport_chain_elements : category_id
    activity_links ||--o{ transport_chain_elements : activity_key
    activity_links ||--o| process_activity : activity_key
    activity_links ||--o{ accounting_results : activity_key
    facilities ||--|{ hub_activity_records : facility_id
    facilities ||--|{ refrigerant : facility_id
    scope3_activities ||--o{ materials : activity_id
    vehicles ||--o{ maintenance : vehicle_id
    vehicles ||--o{ wash : vehicle_id
```
