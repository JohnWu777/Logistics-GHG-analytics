# Dashboard 資料契約｜T03-2025-v1

2025 台灣年度，period 或 month 用 YYYY-MM，否則為年度。UTF-8 CSV 空欄與 JSON null 都是未提供。UNKNOWN 量未知，NOT_CALCULATED 不可核算，UNALLOCATED 已知未分配，EXCLUDED 界外，NOT_APPLICABLE 無對應業務。PROVEN_ZERO 必須有明示證據。服務數值均 PARTIAL，ISO 代碼不代表符合性或查驗。

以 dataset_index.json 決定可用檔案。dashboard_metric_registry 用檔名與欄名組成 metric_id，value 為欄名指標，按該列 case_id、period、單位與限制解讀。動態單位用 unit、raw_unit 或 activity_unit。合成衍生資料保持模擬血緣。原始量與轉換量不能相加，kgCO₂e 及 tCO₂e 也不可疊加。只在同案例、同框架、相同粒度內使用互斥列。版本與品質由索引和案例表繼承，逐筆公式與因子見本機清冊。

交叉分析只用指定事實表。加權裝載率為 Σtkm / Σcapacity_tkm，空車率為 Σempty_km / Σvehicle_km，燃效為 Σvehicle_km / Σlitres，道路強度為 Σroad_wtw_kg / Σtkm。分母為零或缺值時顯示缺值。年度 TOC／HOC 分別用 kgCO₂e/tkm 和 kgCO₂e/t，不合併異質分母。PCR 分母只在相容年度母體有效。排放熱點以已知小計為分母，不能用來估計未知排放。上游、使用與 WTW 僅按同界擇一表示。

不跨表乘接獨立彙總。案例以 case_registry 為準，dimensions 的站、車、路線與月份只對 REP 有效。缺乏該維度時停用篩選。數量型主檔、比率、係數、存量、平均值與重複小計不可跨列加總。稽核來源與參數台帳不作活動表。
