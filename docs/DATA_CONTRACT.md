# 年度契約與結果選取

由 [版本入口](../data/versions.json) 的 official 選擇資料識別碼，再透過 [查找表](../data/registry.json) 解析相對位置及 SHA-256。非現行的模型與參考資料亦可核對指紋。正式讀取不以目錄時間或最大檔名判定版本。可攜套件以 [表級清單](../dashboard/src/meta.json) 記錄輸出欄位、單位、計算式、來源、列數與雜湊，view/ 前綴只用於展示。原始版本與提交見 [來源紀錄](../SOURCE_PROVENANCE.csv)。

|粒度|必要鍵與檢查|可用範圍|
|---|---|---|
|年度核算|case_id × profile × accounting_framework，2025 年共 18 列|known_kg 與 known_t 換算，強度以 kg 除相符 tkm。未核算不得填零|
|年度營運|vehicle_id、trip_id、segment_id、shipment_id、link_id 在各表唯一|只讀 annual。samples、已複製別名與不同格式不能堆疊。運單 kg 轉 t，總表與分表不能重複入帳|
|服務|case_id、period、contract_id、shipment_id。元素另用 chain_id、sequence_no|分配按承運、受益池及原分母，路段不可重複分配。KERRY 兩條服務軌均拒算|
|分析|scheme、purpose、partition、model_id、trip_id|分時序及未見車。固定特徵順序、契約版本與母體。normal-v1 與實耗分開|
|風險|profile、scenario、price_case、draw_id|配對表省略 scenario，差值方向 S6 減 S7。企業僅節電率與電價網格|

CSV 原值依欄位契約解析。JSON 的 null、字串狀態、數字零及未揭露欄位分開保存。Parquet 使用實體 schema，讀分區時避免自動加入重複鍵。封存脈絡中的來源識別、歷史路徑和報告連結僅供稽核。請依新索引定位，禁止執行歷史交接包內的腳本。

[欄位字典](../outputs/02/methods/DATA_DICTIONARY.csv) · [模型輸入](../outputs/06/fleet/dashboard_data/MODEL_INPUT_CONTRACT.json) · [輸出](../outputs/06/fleet/dashboard_data/MODEL_OUTPUT_CONTRACT.json) · [單位](../stages/02/evidence/methods/FUNCTIONAL_UNIT_SPECIFICATION.md)
