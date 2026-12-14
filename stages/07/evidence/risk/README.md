# Task 05.3 使用入口

T05.3-2025-v1 · 2026-12-13 · 2025 台灣 · 基礎 08d1e18c07c0 · CONDITIONAL

[風險報告](CARBON_COST_RISK_REPORT.md) · [驗收](TASK05_3_VALIDATION_REPORT.md) · [資料字典](DATA_DICTIONARY.csv) · [Figma 交接](FIGMA_MAKE_DATA_HANDOFF.md)

自專案根目錄執行 `.venv312/bin/python -m http.server 8053 --bind 127.0.0.1 --directory releases/task053/2025-v1/private/working/dist`。開啟 http://127.0.0.1:8053/?page=simulator 。本機逐次檔位於 private/JOINT_MONTE_CARLO_DRAWS.parquet 與 private/PAIRED_DRAWS.parquet。

獨立重現使用 `bash src/task053/replay.sh`。需本機授權資料、原版工作副本、封存 cpc.html 與已驗證工具鏈。輸出新暫存目錄，比對抽樣、表格及 Adapter 雜湊。研究不代表企業實績、查驗或投資推薦。
