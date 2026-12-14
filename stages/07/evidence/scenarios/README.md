# Task 05.2 情境研究與使用入口

2026-12-13 · T05.2-2025-v1 · 2025 台灣 · c6fdedd75b93 · CONDITIONAL

[年度購電試算](KERRY_S4_METHODOLOGY.md) · [策略比較](DECARBONIZATION_SCENARIO_REPORT.md) · [敏感度](SENSITIVITY_UNCERTAINTY_REPORT.md) · [能源費](COST_BENEFIT_REPORT.md) · [驗收](TASK05_2_VALIDATION_REPORT.md)

現行情境由 SCENARIO_REGISTRY.csv 定義。研究年度、兩案例、三體系與基準承接 T05.1，年度小計不可跨案例或跨體系加總。SCENARIO_IMPACT_COMPARISON.csv 用 case_id、profile、accounting_framework、canonical_scenario_id、level 加版本識別。S0 用 base，拒算用 blocked 或保留原程度與 HOLD。欄位尾碼 kg、t 指碳量時為 CO₂e，reduction_pct 為百分數，saving_rate 為比例。空值與零分開。iso14067 的強度須依每列分母讀取。

從專案根目錄執行 `.venv312/bin/python -m http.server 8052 --bind 127.0.0.1 --directory releases/task052/2025-v1/private/working/dist` 後開啟 http://127.0.0.1:8052/ 。資料包與工作副本只留指定 Mac。詳見 [Figma 交接](FIGMA_MAKE_DATA_HANDOFF.md)。

重現採 `bash src/task052/replay.sh`，需要 T05.1 完整本機封存、K25 與既有依賴。輸出到新暫存目錄並比對，禁止覆寫封存。歷史 .make、原始資料、時窗、模型及歷史 Git 不動。無查驗或績效宣稱。
