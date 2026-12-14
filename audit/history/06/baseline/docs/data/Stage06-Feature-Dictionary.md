# Stage 06 欄位字典與資料粒度

研究年度為 2025。[CURRENT](../../outputs/stage06/CURRENT.json) 定位程式驗收後的版本。來源版本及指紋見該版清冊。組合鍵均包含 case_id，官方 BENCHMARK 保留自身的比較母體、比較期與 benchmark_id。

## REP 發車前介面

完成派車後、發車前，以這十個欄位送入已保存的 Pipeline。欄序可不同，欄名需完整且不得夾帶其他欄位。特徵轉換使用 CASE 同一趟的派車資料，以及派車時已可取得的車籍容量。

| 欄位 | 類型與單位 | 語義 |
| --- | --- | --- |
| record_date | 日期，Asia/Taipei | 派車日期，模型展開週期日與年相位。 |
| planned_km | 連續，km | 已安排路線長度。 |
| planned_order_t | 連續，t | 已計畫全趟訂單重量，包含途中裝卸的需求。 |
| planned_stops | 整數，次 | 計畫區段抵達次數。 |
| planned_route | 類別 | 派車計畫的路線。 |
| planned_empty_return | 布林 | 計畫空返旗標，缺同界計畫空車里程比例。 |
| home_id | 類別 | 車籍歸屬據點。 |
| vehicle_type | 類別 | 派車資料的車型，已與車籍核對。 |
| age_years | 整數，年 | 派車年減車籍型式年度。 |
| planned_order_capacity_ratio | 連續，比率 | 全趟計畫訂單 t 除以車籍 capacity_t，轉運或途中更替時可超過 1。 |

`target_fuel_litres` 是已履行、自營、柴油道路實耗的訓練標籤，粒度一趟一筆。從燃料紀錄選 `kind=consumption` 及 `use_type=road`，以 `case_id + trip_id` 對實際區段耗用。標籤、實績欄、排放、行程資訊、vehicle_id、trip_id 及 audit 注入真值皆在允許特徵之外。

## 資料產品與單位

| 資料產品 | 粒度與鍵 | 主要單位及用途 |
| --- | --- | --- |
| kerry_annual_activity | 企業年度觀測，case_id、observation_id | L、kWh、m³、t，OBSERVED。天然氣零有原文，缺值保留。 |
| kerry_annual_carbon_management | 年度活動或排放，case_id、activity_year、metric_kind、metric | 原活動量與 tCO₂e 的不同列，保留 OBSERVED、ESTIMATED、DERIVED。 |
| official_benchmark | benchmark_id | 原單位及原參考期，BENCHMARK 僅供同界檢核。 |
| rep_operations | case_id、trip_id | km、t、tkm、L、kgCO₂e。Loaded-km 與 Empty-km 相加為總車公里。 |
| rep_vehicle_annual / monthly | case_id、vehicle_id，月表另含 month | 年或月的 km、tkm、容量公里、L、L/100 km、活動日、kgCO₂e。 |
| rep_fuel_forecast | case_id、trip_id | 前述發車前契約及目標 L，vehicle_id 供分組。 |
| rep_fuel_audit | case_id、trip_id | 道路實耗 L、實際車公里、空車公里、容量公里、實載 tkm、實際區段抵達次數。 |
| rep_anomaly_truth | case_id、trip_id | normal_litres、extra_litres（L）、injected 布林及 injection_kind。僅供明確揭露的評估。 |
| shipment_trip_links | case_id、shipment_id、trip_id | 配送票與趟次橋接，供時間及車輛隔離測試。 |
| dashboard_kpis | case_id、month、contract | 每月承運活動、同界油耗及服務強度。 |
| demand / excluded_records | case_id、month 或 case_id＋趟次／運單 | 已履行與未履行運單及 t。未履行 demand_id 是批次鍵，shipment_id 是運單鍵。 |
| facility_electricity / refrigerant_activity | case_id、月、站所及用途，或 case_id、balance_id | 總／分電表 kWh，冷媒按平衡帳和物種 kg。 |
| indirect_activity | case_id、month、process、unit | 既有活動量，單位依流程，未知排放留缺。 |

站所用電以總表作總量，子表供用途或對帳。距離加權重量裝載率以 tkm 除以 capacity-km，空車率以 empty-km 除以 vehicle-km，油耗效率以分組總 L 與總 km 除算。B1、B2、B3 各取自己的分配結果／同界實載 tkm，保留 Stage 05 空返規則。避免彙總不同顆粒的比率、生命週期或兩案排放。模型輸出另標 MODEL_PREDICTION，且交叉、校準和缺值語意保留。
