# 資料契約 · 2025-v1｜2026-12-12

繼承 methodology/task01/schema.sql。資料夾為唯讀關聯投影，SQL 欄位與本版 DATA_DICTIONARY 對照。每列 case_id、activity_year、版本及品質須可回查。來源縮寫見 SOURCE_REGISTRY，加號表示同時使用，S03 與 S04 舊 source_id 回原台帳。營運日期採台北時間。候選框架清單只表示可供審查，正式結果唯一 accounting_framework 為 ISO14064_1。

| 表與粒度 | 案例內鍵 | 連接及讀法 |
|---|---|---|
| legs 每段 | segment_id | 原 trip_segments → trips → vehicles。operator_id、contract_id、category_id。distance_km 原工程距離。subcontract_litres 僅承攬，observed_litres 為原自營模擬油耗。兩欄互斥 |
| hub_activity_records 每站月 | facility_id + period | 原電表及 shipment_events。sub_share 為委外出站噸占比。總表與分表不可相加 |
| transport_chain_elements 月分區 | chain_id + sequence_no | chain_id 即 shipment_id，序一為出發 HOC，後接實際在車段。中途未轉載與終端無額外作業推定。HOC 以 t、TOC 以 tkm 加總，原量以 t 記 |
| operation_categories 年類別 | category_id | 站別 HOC、承運群組與車型 TOC。空段留在 legs 的 TOC，不產生空貨件 |
| maintenance、wash | activity_key | vehicle_id、facility_id，維修接觸發 trip_id。原量 L，洗車轉 m³。濾芯以個計 |
| materials、pallet_pool | activity_key | 站日，分材接舊 activity_id，板以循環次數計。issued、returned 與 opening_pallets 以板計 |
| refrigerant | balance_id | 原設備、站月、物種與雙庫。原量為購入 kg，quantity 為逸散 kg |
| kerry | observation_id | K25 原年量及一筆排水代理。母項與分項避免雙加 |
| process_activity | activity_key | 材料、托板、保養、清洗的服務投影，禁止與明細疊加 |
| activity_links | activity_key | source_table + source_pk + snapshot_id 唯一定位。hub 映射站月，subcontracted_transport 映射 legs.segment_id。油料及冷媒等回 S03 |
| ISO14064_1_EMISSION_INVENTORY | result_id | accounting_results 投影。activity_key 接活動，related_activity_key 接關聯池。gas_kg 是氣體質量，kgco2e 轉 t 除千。公式與係數回 T01，Q02 熱值依柴油 F17、汽油 F18 |

列量未提供以 NULL 保存。未知不代表零。未核算來源另列 UNCALCULATED_SOURCES，無足夠證據不填排放。未分配車充是已知電量的子集。PROVEN_ZERO 限 K25 明示未使用天然氣，該氣源的 CH₄ 和 N₂O 零不能推至其他燃料。企業無月別以 ANNUAL_ONLY 標記。本版只準備服務輸入，不生成服務排放分配或完成跨框架排放對帳。
