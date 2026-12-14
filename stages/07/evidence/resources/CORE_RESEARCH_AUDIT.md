# CORE RESEARCH AUDIT ｜ T05-2025-v1 · 2026-12-13

依 EVIDENCE.csv 對照 Task 00–04 各自提交。00 僅承接原清冊中的來源／目的 SHA 配對，未重新遷移。01–04 逐項核對本機內容，持續更新的根層文件回查各版 Git。Stage 07 原封存年度輸入、方法、成本與抽樣設計保留。Task 04 的 18 則 Pandas 警告來自舊日曆 API，環境未升級。過去排除的情境測例不計入本次通過數。
| index | 0 |
| --- | --- |
| collection | 712 |
| packaging | 19710 |
| pallets | 72 |
| power | 504 |
| service_events | 401 |
| waste | 712 |
| water | 216 |
| journey | 64637 |
| segments | 134260 |
| shipments_chain | 607522 |
| cohort | 56874 |
| normal | 56042 |
| operational | 124 |
| contractor | 36 |
| facilities | 6 |
| TCE | 1225355 |

| case_id | accounting_framework | known_t | status |
| --- | --- | --- | --- |
| KERRY-TW-25 | ISO14064_1 | 47,625.33021 | PARTIAL |
| KERRY-TW-25 | ISO14067 | — | NOT_CALCULATED |
| KERRY-TW-25 | ISO14083 | — | NOT_CALCULATED |
| REP-TW-25 | ISO14064_1 | 6,199.489 | PARTIAL |
| REP-TW-25 | ISO14067 | 6,169.01046 | PARTIAL |
| REP-TW-25 | ISO14083 | 5,788.83339 | PARTIAL |

14 個模型依清冊雜湊及 normal-v1 六列參數驗證，固定切分與樣本。模型用途見 dashboard_data/model_risk_summary.csv。公式 Q01–17、N18–26、F01–32 見 methodology/task01，新增 T33–36 見 Task 03。F15 僅有條件研究。F16 不擴用，F28、F29–32 禁用，舊 F28b 不引入。已換算的 CO₂e 不重乘 GWP。缺電力上游、處理設施、完整 PCR 及企業證據。保留 OBSERVED、DERIVED、ESTIMATED、SYNTHETIC、BENCHMARK，所有 REP 衍生分析具 SYNTHETIC 血緣。
