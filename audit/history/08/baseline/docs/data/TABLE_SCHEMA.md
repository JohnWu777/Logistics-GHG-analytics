# 邏輯表與可執行 DDL

十二張核心表保留專案名稱。另設 cases 隔離母體、trip_segments 記分段實載、equipment 區分機具、material_movements 追內外流、gwp_factors 鎖定氣體版本、results 留存計算過程。每個不可變快照內有效版本 ID 唯一。

| 表 | 粒度 | 主鍵 | 同案例業務唯一鍵 |
|---|---|---|---|
| source_registry | 一份有版本的來源／查詢摘錄 | source_id | 版本鍵 |
| emission_factors | 每個來源版次、技術、氣體與生命週期一列 | factor_id | 版本鍵 |
| official_benchmark | 每個發布版本、期間及指標一列 | benchmark_id | 版本鍵 |
| cases | 一個母體及工作邊界版本 | case_id | 版本鍵 |
| facilities | 每個有效版本的場址 | case_id, facility_id | 版本鍵 |
| vehicles | 每個有效版本的車輛 | case_id, vehicle_id | 版本鍵 |
| equipment | 每個版本的一台固定或非道路設備 | case_id, equipment_id | 版本鍵 |
| trips | 每一派車任務 | case_id, trip_id | 版本鍵 |
| trip_segments | 兩次裝卸事件間的一段 | case_id, segment_id | trip_id,seq |
| shipments | 一張唯一託運票 | case_id, shipment_id | 版本鍵 |
| trip_shipments | 每段每票一次；分票可跨段 | case_id, link_id | segment_id,shipment_id |
| fuel_records | 每筆實耗量或採購紀錄；以 kind 選取 | case_id, fuel_id | ticket |
| electricity_records | 每個電表帳期與讀值項一列 | case_id, electricity_id | meter,period_start,period_end,purpose |
| refrigerant_records | 站所×物種×盤存期間的一組庫存邊界 | case_id, balance_id | facility_id,species,period_start,period_end |
| material_movements | 每次冷媒移轉一個事件 | case_id, movement_id | ticket |
| scope3_activities | 一筆委外或上游活動或處理方式 | case_id, activity_id | ticket,category,process |
| gwp_factors | 單物種與版本及100年時距 | gwp_id | 版本鍵 |
| results | 單案例情境、活動、氣體與排放階段 | case_id, result_id | activity_key,scenario,stage,gas |

[逐欄契約](../../data/reference/stage02/data_dictionary.csv) · [SQL](stage02_schema.sql)。SQL 採 DuckDB 與 SQLite 共通的關聯約束子集，本階段以 SQLite 記憶體引擎測約束，日期及型態在 ETL 再作嚴格解析。
