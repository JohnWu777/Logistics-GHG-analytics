# 欄位字典與版本

[逐欄字典](../../data/reference/stage02/data_dictionary.csv)逐列列出型態、單位、空值、值域、鍵及資料粒度。[結構總覽](TABLE_SCHEMA.md)列出業務唯一性。

case_id 唯一決定 boundary_id 與期間。企業年度、代表性車隊與測試各使用獨立案例。跨表 join 包含案例鍵；使用半開有效區間 [valid_from,valid_to)，末日空值表示仍有效。帳期採含首尾日期。派車時間須帶 UTC offset，入庫統一 UTC。

回填新證據時新增不可變來源、清單與快照版本，保留前版及映射。原始量以字串保留小數精度，另欄存標準活動量；計算輸出進 results，官方數值只進 official_benchmark。缺資料可留在隔離區，以缺口 ID 管理，只有符合非空欄位的資料進正式表。

## Stage 05 衍生表

| 表與鍵 | 數值／型態 | 來源與用途 |
|---|---|---|
| transport_segment_emissions · segment_id | distance_km、load_t、load_m3、actual_tkm、observed_litres、road_kg、road_wtt_kg 為 DOUBLE；empty 為 BOOLEAN | 段實耗／趟耗油 × Stage 04 已核算趟排放，委外燃料與排放留空 |
| trip_emissions · trip_id | vehicle_km、actual_tkm、litres、road_kg、road_wtt_kg、hub_kg、b1_kg、b2_kg、b3_kg | 聚合相同 trip_id；空段能源已含入趟排放 |
| shipment_segment_allocation · shipment_id × segment_id | actual_tkm、direct、upstream、volume_kg 為 DOUBLE | trip_shipments 與 shipment_events 核對，direct、upstream 為該載貨段分配 kgCO₂e |
| shipment_carbon_footprint · shipment_id | weight_t、volume_m3、actual_tkm、b1_kg、b2_kg、b3_kg 與各層 kg_per_tkm | 裝卸事件、站月處理及完整任務回配；委外完整分子留空 |
| facility_service_emissions · facility_id × month | handled_t、owned_t、hub_kg、hub_wtt_kg、unallocated_kg | 兩端處理重量、充電未歸屬量；每月分開計 |
| track_a_track_b_reconciliation · case_id × boundary_id × activity_key | 各調節金額為 DOUBLE；scenario、來源及版本為字串 | 原始 BASELINE 以 activity_key 與 related_activity_key 追溯；未知量保留空值 |

