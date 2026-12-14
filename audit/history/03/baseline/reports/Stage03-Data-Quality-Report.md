# Stage 03｜資料品質及驗收

**2026-12-08 · Stage 03 內部驗收 CONDITIONAL · REP-TW-25 品質 PASS · Gate A／B CONDITIONAL**

本機以 CPython 3.12.16（`.venv312/bin/python`）、DuckDB 2.0.1、單執行緒及 512 MB 上限執行。小型批次與低／高檢查皆通過，低／高僅驗證三日的參數組合。2025 全年基準以固定種子 260802 生成及重播，兩次 CSV、Parquet、清冊及對帳結果一致。全量快照 SHA-256 為 `99df54a1c259f3f6efd677a0eff5388ce0414b8215fe5c954d5e5daf4a1c4fbc`。

## 邏輯表與筆數

| 邏輯表 | 筆數 | 分類 | 狀態與用途 |
|---|---:|---|---|
| source_registry | 45 | REFERENCE | 來源版次、出處、權利與雜湊 |
| emission_factors | 32 | REFERENCE | Stage 02 驗證因子及 BLOCKED 版本 |
| official_benchmark | 48 | BENCHMARK | 官方比較基準，獨立分區 |
| cases | 2 | OBSERVED、SYNTHETIC | 企業工作邊界及代表性案例 |
| facilities | 6 | SYNTHETIC | 六處虛構站所 |
| vehicles | 160 | SYNTHETIC | 160 輛自營與承攬代表性車輛 |
| equipment | 18 | SYNTHETIC | 發電機、堆高機及冷媒設備 |
| trips | 64,637 | SYNTHETIC | 運輸任務及承攬責任 |
| trip_segments | 134,260 | SYNTHETIC | 站對、里程與分段序 |
| shipments | 607,522 | SYNTHETIC | 託運票、實重及容積 |
| trip_shipments | 617,833 | SYNTHETIC | 分段在車票與重量 |
| fuel_records | 61,234 | SYNTHETIC | 道路、固定及非道路實耗 |
| electricity_records | 8,760 | SYNTHETIC | 站所總表、底載、裝卸與充電 |
| refrigerant_records | 72 | SYNTHETIC | 站所、期間及物種的開閉存 |
| material_movements | 264 | SYNTHETIC | 洩漏、購入、移轉、回收及外送分錄 |
| scope3_activities | 83,936 | SYNTHETIC | 承攬運輸、能源上游、包材與廢棄物 |
| gwp_factors | 16 | REFERENCE | 物種、版本與時間尺度 |
| results | 0 | EMPTY | 空表，供後續核算寫入 |

可運用的年度活動視圖有 6 筆已標記可選用的企業公開年度量，保留所有 88 筆跨年活動摘錄及版本。官方 48 筆比較資料獨立存放，生成只取 Stage 02 模擬參數與 Stage 03 研究假設。ESTIMATED 與 DERIVED 無獨立公司活動列，企業缺口仍按 Stage 01 缺口清冊及 Stage 02 可行性矩陣管理。

## 執行與對帳證據

- 小型及單元測試 18 通過、0 失敗。全年逐月品質檢查 1,862 通過、0 失敗、隔離 0 筆。
- 以原始 Git archive `7bc80213293a9eeeb4e76df71aac2ce3af630e63` 與 `.venv/bin/python`（CPython 3.15.2）回歸，71 個交付 SHA、57 個公式及拒算案例、8 個模型及台帳測試通過。Stage 01 原件整套重新取證未執行，沿用 Gate A／B 限制。
- 全年自營道路實耗 1,264,853.63 L，分段對帳 1,264,853.63 L。電力總表 615,348.35 kWh，子表合計 615,348.35 kWh。冷媒逸散 2.066403 kg，逐站逐月庫存守恆。
- 代表性案例產出 12,492,587.62 tkm，實現空段里程率 11.00%，承攬分段占 12.02%。512 張需求因容量或班次限制未派車，已在 audit 保存。832 筆道路油耗有注入真值，另存 audit，派車資料只含計畫資訊。

## 限制與修正

- 小型測試發現 DuckDB 帶時區時間不能直接轉 TIME，冷媒對帳須明列期初欄位分組。全年試跑診斷另發現 DuckDB 將年月份目錄自動轉為 CSV 欄位，造成逐列回退，已於 CSV 匯入停用 Hive 分區推斷。修正後重跑單元、小型、全年及歷史驗證。
- 160 輛包含場內網路的合約車輛。路網、油耗係數與場站分錄屬研究假設，分布無企業實績校準。需求未派車不納入運輸活動，按需求台帳保留。
- 燃料對帳範圍為行程總量對分段實耗及上游活動池。公司油槽採購與期初末存、比對用實際車型與引擎、電表、實際冷媒簿與處置廠文件待取得。企業活動只可使用公開年度量及其適用條件。
- 間接活動條件沿用 Stage 02。處置場與承攬係數尚待匹配，正式排放結果留至後續階段。

## 重建與交接

執行 `./scripts/run_stage03.sh`。全量 Parquet 約 22.5 MiB，CSV 約 260.1 MiB。以 `outputs/stage03/CURRENT.json` 追溯本機全量快照。Git 保存三日小型樣本、程式、參數及全量資料清冊，`outputs/stage03/release/file_hashes.csv` 記錄每個完整檔案的大小與 SHA-256。樣本並非全年清冊之切片，樣本由自己的車隊規模與執行參數重建。

Stage 04 可讀企業年度活動、代表性案例的耗用、電力總表、冷媒盤存及間接活動量，搭配驗證因子、GWP 與公式台帳。比較基準只供對照。企業完整組織盤查仍須核定設備控制權、用油用途、採購與盤存、冷媒設備及用電係數條件。

[表統計](../outputs/stage03/release/table_counts.csv) · [品質檢查](../outputs/stage03/release/quality_checks.csv) · [本機結果](../outputs/stage03/release/full.json) · [歷史回歸](../outputs/stage03/release/validation_results.txt) · [本機執行](../docs/LOCAL_EXECUTION_GUIDE.md)
