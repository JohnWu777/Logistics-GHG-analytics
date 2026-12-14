# STAGE07 INTEGRATION SPEC ｜ T05-2025-v1 · 2026-12-13

只接受 2025 REP 之情境，示例見 dashboard_data/scenario_input_contract.json。前端依版本、scenario、level、accounting_framework 唯一鍵查固定結果。任意合法值只走本機 Python，從根目錄執行
~~~sh
PYTHONPATH=. .venv312/bin/python -B src/task05/engine.py '{"case_id":"REP-TW-25","year":2025,"scenario":"S1","parameters":{"fuel_efficiency":0.05}}'
~~~
輸出依序是活動、Scope 與三份清冊摘要。未指定措施歸零，電耗及因子保留中案。未來授權後可提供 POST /v1/scenarios，追加版本與授權驗證，422 拒算，409 版本不合。禁止傳入模型、憑證、私人 Git URL 或 JavaScript 計算式。服務未部署。完整抽樣須離線重建。
