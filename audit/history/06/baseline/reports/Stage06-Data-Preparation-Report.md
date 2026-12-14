# Stage 06B｜分析資料工程

研究母體為 2025 年 Stage 03–05 驗收快照。先用 PyArrow 讀取 1 月必要欄位，逐趟加總區段後才關聯計畫、車籍與已驗收的服務排放。1 月 5,297 趟、4,649 個有效標籤，關聯前後道路油量均為 103,907.287 L，單月 ETL 約 0.48 秒，程序峰值 RSS 為 243.8 MiB。所有正式交易分區保留。

| 資料集 | 筆數 |
| --- | --- |
| rep_operations | 64,637 |
| rep_fuel_forecast | 56,874 |
| rep_fuel_audit | 56,874 |
| rep_anomaly_truth | 56,874 |
| excluded_records | 8,275 |
| shipment_trip_links | 607,522 |
| facility_electricity | 288 |
| indirect_activity | 60 |
| refrigerant_activity | 72 |
| demand | 12 |
| data_quality_summary | 12 |
| rep_vehicle_annual | 120 |
| rep_vehicle_monthly | 1,361 |
| vehicle_register | 160 |
| facility_register | 6 |
| kerry_annual_activity | 6 |
| official_benchmark | 48 |

REP 自營柴油標籤每趟取一次道路實耗。全年道路耗用 1,264,853.634 L 與分段耗用一致。排除 7,763 趟無可用實耗的承攬任務及 512 張未履行運單。未履行 demand_id 可涵蓋多張運單，以 shipment_id 作排除清冊的運單鍵。車籍與案例鍵、區段重量、油耗、tkm 和 B1–B3 均已對帳。832 筆注入用獨立資料表封存，目標欄與發車前模型輸入有不同用途。

[月批品質](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06B/data_quality_summary.csv) · [欄位時點](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06B/feature_availability_matrix.csv) · [資料集清冊](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06B/dataset_manifest.csv)
