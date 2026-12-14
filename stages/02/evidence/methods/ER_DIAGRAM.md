# 共用活動與三套核算結果

Task 01 v1.0 · 2026-12-12 · 2025 方法修訂。依據與限制見各節及 SOURCE_REGISTRY.csv。

原表欄位及主外鍵見 DATA_DICTIONARY.csv，增量 SQL 見 schema.sql。activity_links 以 snapshot_id、source_table、source_pk 查回原行；跨版本外鍵由匯入時檢查。歷史活動表唯讀。
```mermaid
erDiagram
    vehicles ||--o{ trips : operates
    trips ||--o{ trip_segments : contains
    trip_segments ||--o{ trip_shipments : carries
    shipments ||--o{ trip_shipments : joins
    facilities ||--o{ electricity_records : meters
    operation_categories ||--o{ transport_chain_elements : classifies
    activity_links ||--o{ transport_chain_elements : locates
    activity_links ||--o| process_activity : supplements
    accounting_results ||--o{ allocation_records : distributes
    activity_links ||--o{ accounting_results : traces
    accounting_frameworks ||--o{ accounting_results : interprets
    accounting_results ||--o{ framework_reconciliation : compares
```
正式結果查詢介面以 case_id、accounting_framework、standard_version、boundary_id、source_version 篩選，展開狀態、品質、階段、公式與因子版本；跨框架比較另讀 reconciliation。
