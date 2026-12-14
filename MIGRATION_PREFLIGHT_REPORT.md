# 遷移前測 ｜ 2026-12-14

**PASS，限已核准的私人研究範圍。** 目標目錄及遠端未占用。透過 Mac Git 認證與 GitHub API 確認 JohnWu777、repo 權限及兩來源私人狀態，目標查詢 404。未使用 Fork。gh 未安裝。未變更來源分支、refs 或工作樹。

|來源|本機與遠端核對|檔案數|
|---|---|---:|
|logistics-carbon-analytics · task-05-5-dashboard-v2-integration|381c8042fb4f65488ff9800a2d291352fe590a07|3,331|
|domestic-logistics-carbon-analytics · stage-07-decarbonization-dashboard|4a20117f5abc4bbb69f3616575984d65b92b2dc9|2,027|

MacBookAir10,1、Apple M1、8 GiB、macOS 14.6.1、arm64。Git 2.56.1。Python 3.12.16 鎖檔逐項相符，pip check 通過，DuckDB 2.0.1、PyArrow 26.0.1。系統 Node 22 缺 simdjson.38，改用本機獨立 Node 24.22.3。Vite 8.1.7、TypeScript 5.9.3、Playwright 1.62.1、Chrome。未更動系統套件。

## 封存與授權

基準提交的 1,894 個追蹤檔與 1,990 個封存邏輯路徑去重後共 2,186 項。原始驗證程式唯讀核對 1,459 個既有路徑、527 份新增資料、4 個別名、2 個大檔共 9 片、6 包 ZIP 成員、315 份 Parquet 和 14 個模型。抽查版本索引、交接清冊、方法及現行報告，逐表結合欄位、儀表板取用與適用階段分類。衍生資料與原件分列。舊研究參照只供架構比對。

[來源清冊](SOURCE_PROVENANCE.csv) 收錄大小、Git 追蹤情形、邏輯路徑、封存來源與原始 SHA-256。[指紋](audit/sources.json) 含兩個專案的 refs 及工作檔快照摘要。另有 1,145 項本機補充與 2,027 項參考專案檔案明細，僅存指定電腦的 .local/LOCAL_SUPPLEMENTS.csv。排除 Git 內部物件、環境、node_modules、Python 快取與 Finder 中繼檔。

V2.make 的 SHA-256 為 8bda2eccaecac6fff49646c3556091fa82de1707716ea910f257f0b71a222eba。以正式分支的本機 V2 整合版為遷移來源。未解包寫回、覆蓋原件、修改雲端或使用點數。雲端編輯及獨立安全副本未確認，該部分 BLOCKED。
