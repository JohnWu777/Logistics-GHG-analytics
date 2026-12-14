# 資料契約與 ER｜T03-2025-v1 · 2026-12-12

依 T01 方法、T02 v1 活動以及 src/task03。來源鍵見 dashboard_data/source_registry.csv，參數見 synthetic_parameters.csv 及 src/task03/design.csv。資料分類限原五類。REP 原母體種子 260802，增量 261212，本版 261213。所有 REP 結果繼承 SYNTHETIC，統計表未逐列重複標示時依 case_registry。KERRY 僅年量、代理排水及兩套 BENCHMARK。版本與品質由 RELEASE.json 及對應框架狀態繼承。NULL 永不代換排放零。欄型見 DATA_DICTIONARY，單位隨欄名或原單位。

| 路徑／粒度 | 案例內鍵與使用條件 |
|---|---|
| activities/*.parquet | activity_key 唯一，站月接 hub_activity_records；日包材 parent_key 回 materials；pallets 站月合併原日周轉；service_events 用 asset 與觸發趟或設備日；collection.parent_key 回 waste |
| private/org.parquet | 組織清冊 result_id，原氣體 gas_kg、kgco2e、tco2e 不可相加。舊欄位接 T02，增量依 activity_key 回原量。組織排放列用係數所需量，原採購 L、用水 L 與清運 kg 回側表 |
| private/chain_inventory、lifecycle | 分別為運輸鏈與生命週期排放清冊。result_id 同源投影。版本、邊界與分母各自獨立 |
| private/segments、journey | 逐段與逐趟物理台帳，按原 segment_id、trip_id；能源單位 L，路程 km，載重 t。輸出量 kgCO₂e |
| private/categories、tce_MM、shipments_chain | category_id 年度強度；TCE 為 chain_id + sequence_no；shipment_id 即 chain_id。用 N20 分攤。多段不重複加託運重量 |
| private/reference_flow、shipment_cfp | 只限合成零擔年度母體，票分攤由 N22 參考流權重決定 |
| private/bridge、legacy_keys | 同案例、年、result_id、activity_key、量、單位、因子版本、GWP 一致才回接。歷史按邊界、來源、舊活動鍵，電表聚至站月，委外回原段 |
| dashboard_data | 只發布已授權維度摘要、固定樣本與事實表。禁止跨體系相加或由企業年量反算服務 |

```mermaid
erDiagram
    journey ||--|{ segments : trip_id
    categories ||--o{ segments : TOC
    categories ||--o{ tce_MM : category_id
    shipments_chain ||--|{ tce_MM : chain_id
    shipments_chain ||--|| shipment_cfp : shipment_id
    waste ||--|| collection : parent_key
    org ||--o| chain_inventory : result_id
    org ||--o| lifecycle : result_id
    org ||--o| bridge : result_id
```

SHA-256 清冊不自列。RELEASE.json 錨定清冊，Dashboard 清冊含其索引，索引列資料檔與欄位契約。完整明細只在指定本機。
