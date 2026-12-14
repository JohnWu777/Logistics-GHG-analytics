# CarbonLens V2 相容性

**本機指定回歸 PASS，完整控制項等價 CONDITIONAL，Figma Make 雲端 BLOCKED。**

使用原九項導覽及視覺架構。來源連結改指向新私人庫的 main，保留原案例 ID、型別、單位、拒算、下載、查詢與選擇器。未更動原始 V2.make。版本與 schema 識別保留在原始資料的來源追溯欄位。輸出檔的本次版本為 2025.1。

|驗證|結果|
|---|---|
|靜態資料|107 張 JSON 表與風險包逐檔相符，核對列數、摘要、年份、缺值及風險 12 組鍵|
|資料準備|[91 項檢查](audit/validation/DATA_TESTS.csv) 全通過，另核對 [14 份補充統計](audit/validation/DERIVED_ANALYSIS_MANIFEST.csv)|
|應用程式|TypeScript、正式建置、Chrome [487 項斷言](audit/validation/BROWSER_TESTS.json) 通過，零頁面錯誤|
|API|三口徑單票分配守恆、KERRY 三次拒查、REP 異常排序。綁定 IPv4 loopback|
|範圍|兩案例、三口徑、九項導覽與子頁、體系切換、氣體質量換算、承運篩選、單票、下載、分配流圖、路網、策略與價格、企業節電率及拒算|
|未驗證|所有可輸入值排列、手機、逐像素等價、雲端原件、所有歷史控制及未展示研究項目|

儀表板資料準備改以領域識別碼選檔。meta 的 sources 只含庫內路徑，dataVersion 只列本包所需的 risk.json 指紋，原完整版本另存於研究封存。風險介面核對原始來源識別，未重寫抽樣值。API 限制 REP，前端拒算無法替代存取控制。本機可信環境以外禁止開放服務。

[預覽](docs/figures/overview.png) · [運輸鏈](docs/figures/service.png) · [聯合風險](docs/figures/risk.png) · [節電熱圖](docs/figures/heat.png) · [套件清單](dashboard/package/manifest.json) · [安全接入](dashboard/CONNECT.md)

第二個獨立目錄初次啟動時，首頁未在 5 秒內出現。調整為靜態檔並行供應、DuckDB 查詢互斥，首次載入等待上限 30 秒。原預覽埠已有其他程序，保留原服務。新埠 8068 重測 487 項，斷言順序及讀取表集合與首次成功結果一致。截圖有動態繪圖時間差，不以像素相同作為整體判準。

## 追加桌面互動檢查

[新回歸記錄](audit/validation/CONTROLS.json) 及[測試碼](tests/controls.cjs) 覆蓋 104 個頁面狀態。107 張表逐一試搜尋無結果與重設，執行 130 次欄位篩選、59 次分頁往返、23 個選擇器操作、10 組氣體與版本換算、12 次排序及條件查詢，檢查 36 個可見 SVG 實例的尺寸與非有限值。包含企業節電率上下限、資料切換及通知。未逐一複核每種輸入排列與圖形座標。

GitHub clone 第一次冷啟動再度逾時，無法確定原因。之後單獨與整套執行均通過。原桌面預覽另連續載入八次成功。兩份補測的表格出現次序略有差異，表名集合、控制項及檢查計數相同。
