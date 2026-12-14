# Stage 07 驗證報告

在本機 MacBook Air M1 8 GiB、macOS 14.6.1 ARM64 及正式 Python 3.12.16 驗證。以 Stage 06 依賴為限制加裝 Streamlit 1.68.0，保留歷史 .venv、四個正式快照及六件必要模型。版本鎖與 pip check 狀態見 [環境清單](../outputs/stage07/review/environment.json)。

- 正式執行 180 個 Pytest，含 58 個 Stage 07 檢查及 122 個既有測試。包含 S0、零改善、活動粒度、同界 tkm、容量、Scope、上游防重、橋接、S7 缺值、逐票及動畫終值。
- Stage 06 verify 重新檢查 173 個封存檔案及 Stage 03–05 歷史證據。另使用原 Track A 唯讀驗證腳本。
- 六件模型載入前核對 SHA-256，時序樣本對帳 7.694387527230 L。負里程、非法輸入、未見路線、缺欄及事後洩漏欄位拒算。歷史模型中的 Pandas 日期別名發出未來棄用警告，現行鎖定環境結果相同。
- 本機 Chrome 17 個 Dashboard 操作檢查加 1 個動畫操作全數通過。以真實畫面和實際下載檔驗證；核算終值另在 Python 對帳。
- 冷啟動、單筆推論、年度查詢及設計抽樣分開量測。瀏覽器及 Streamlit RSS 為單次操作階段的截面值，Python 記錄峰值。代表性操作可回測；尚未長時間或多使用者壓測。

[Chrome 測試](../outputs/stage07/review/dashboard_interaction_test_results.csv) · [模型拒算與重載](../outputs/stage07/review/model_applicability_test_results.csv) · [效能](../outputs/stage07/review/performance_benchmark.csv) · [準入限制](Stage07-Gate-D.md)
