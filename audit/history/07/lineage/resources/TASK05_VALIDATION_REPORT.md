# TASK05 VALIDATION REPORT ｜ T05-2025-v1 · 2026-12-13

**Task 05 CONDITIONAL**　2025 台灣。基底 a514d69627ab752647826bf202f6deab0bc6e064。本機 MacBookAir10,1、M1、8GB、Python 3.12.16。核心研究及情境數值檢查通過，只能在已核對的研究條件內解讀。

|任務|判定|驗收與保留條件|
|---|---|---|
|05A|PASS|原始配對清冊、Task 01–04 發布、Stage 07 輸入與模型雜湊。Task 00 採既有配對，不重做遷移|
|05B|PASS|九材質、六站、三來源廢物流、水平衡與周轉。未取得的處理係數保持空白|
|05C|CONDITIONAL|四份研究報告已交付，企業及三體系仍為部分核算|
|05D|CONDITIONAL|分期優先矩陣已交付，時窗、設備與投資待補|
|05E|PASS|中英文 README、摘要、個案與面試指南|
|05F|PASS|166 檔，完整保留 T04 的 113 檔，新增 53 檔，重建封包一致|
|05G|CONDITIONAL|整合測試通過。發布證據以外層索引與 Git PR 為準，繼承應用限制|
|05H|CONDITIONAL|活動、零改善、組合、敏感度、收斂與成本範圍驗證。EV 全鏈、處理廠、轉換性能及投資財務未放行|
|05I|CONDITIONAL|最新下載版原碼與工作副本分離。僅完成局部本機映射，舊方法標作歷史，未核驗細項保留位置並拒算|

Gate A／B／C 維持 CONDITIONAL。Gate D／E 未作最終判定。不得宣稱已符合標準、第三方查驗、正式標籤、真實企業績效或完成正式 Make 版本遷移。

## 證據及重現

執行 .venv312/bin/python -B src/task02/protect.py before 和 after、pip check、bash src/task05/run.sh，含測試完整選擇器及 Node 轉接驗證。原專案及舊資料 metadata、Git HEAD 與狀態相同。未重訓。pytest 69 通過，0 失敗，分套件 {'tests.test_task05': 40, 'tests.test_task03': 18, 'tests.test_stage06': 1, 'tests.test_stage07': 10}。含上次排除的情境隔離測例。歷史測試不累加。Node 18 項斷言通過，Chrome 21 項檢查通過，另有 Vite build 及 tsc --noEmit。原件與副本 index.css 位元相同。詳細紀錄在 private/logs、tests.xml、final-browser.log、final-build.log 及 private/*.png。
初次試跑修正清冊僅本機的定位、資源彙總資料型態、冷媒補充扣回收、活動引擎方法縮排與空返分子來源。第一次整合 68 通過、1 失敗，測例從選定對讀取未附 work 欄。改為以雙趟鍵連回 pair_checks 重驗並核對筆數。pnpm 離線快取不足，依原鎖檔安裝於副本，停用安裝腳本。未升級既有 Python 套件。
以不同輸出目錄重跑資源、引擎、統計及資料包，ZIP SHA-256 e8a4bef6243072be84ad55e621311383c5096d57419667634265cfe9a8292fbc，抽樣 Parquet SHA-256 54a8b5c4017ad94171cbd0ccfa78ce80e5cd90549c73d53ea5cf42d0a965543c，兩次相符。明細、圖表、原 Make 壓縮檔、Git 物件、工作副本及修改腳本僅本機保存。發布清冊列入關鍵證據及原件指紋，排除依賴快取、清冊自身及外層索引。
最新本機 Make 的 33 個原檔逐一核對 Git blob。工作副本執行 pnpm run build、node_modules/.bin/tsc --noEmit、node browser.cjs。使用本機 Chrome 及攔截至 dist 的靜態資產，無外部服務。測試導覽、案例、小計下載、Sankey 路徑、GWP 輸入、工程及 PCR 選擇、委外切換、樣本與包材、企業拒算。此測試不涵蓋所有計算器公式、響應式、雲端帳號、正式版、授權 API 或全量逐票。原 Make 的 Fleet／Simulator／Twin／Audit 是預留頁。沒有以舊 Streamlit 替代。
資料字典與指標合併於 dashboard_metric_registry，完整對照／元件盤點見 DASHBOARD_DATA_MAPPING，模型風險見 model_risk_summary，成本與投資見 energy_cost_sensitivity、macc_data 及 management_priority_matrix。未授權介面改版未實施。
