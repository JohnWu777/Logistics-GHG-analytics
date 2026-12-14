# Logistics Carbon Analytics 遷移報告

**2026-12-12｜Task 00 PASS。** 新版本機路徑為 `~/Developer/logistics-carbon-analytics`，以原 Stage 07 提交 `4a20117f5abc4bbb69f3616575984d65b92b2dc9` 建立 main。驗收結果見 [前測報告](PREFLIGHT_REPORT.md)，方法影響見 [階段影響矩陣](STAGE_IMPACT_MATRIX.csv)。

## 原始版本與 CURRENT

| Stage | 原始 GitHub／本機錨點 | 核對對象 |
| --- | --- | --- |
| 01 | main `938a72ec238cf21bc359e75a66c85cf9d8d7b881`，歷史交付修復 `6b795eb8f9892625b4e66964882f8d3cf07d9b97` | Stage 01 歷史執行驗證，Gate A CONDITIONAL |
| 02 | stage-02-methodology `7bc80213293a9eeeb4e76df71aac2ce3af630e63` | Stage 02 雜湊、公式及資料契約，Gate B CONDITIONAL |
| 03 | stage-03-data-engineering `3afdc877ae6fab3e2e8409bd079b3bc4afbf9228` | CURRENT → `99df54a1c259f3f6efd677a0eff5388ce0414b8215fe5c954d5e5daf4a1c4fbc`，處理／合成／證據三處 |
| 04 | stage-04-ghg-inventory `29b6b1af483d91c7dbb5c783d1f91c64942a71de` | CURRENT → `2025-d5dfa11c0905e0714bb6`，Track A CONDITIONAL |
| 05 | stage-05-service-carbon-footprint `918f0385cd23d717dcee76f9c8378212c43de484` | CURRENT → `2025-c4241a1e1a20a333b9a8`，Gate C CONDITIONAL；stage05-v1.0.0 |
| 06 | stage-06-eda-machine-learning `52bfa674adbd0376c949c8d337256848f022d53a` | CURRENT → `2025-e931b852fdcabb46d332`，分析 PASS，資料、特徵和 14 個模型 |
| 06 同步 | stage-06-data-sync `9d5c39bde1a148c671a31008bc51151d2bc8fcdc`，資料提交 `47901dd6d121bc1ad022cdabc514a09d5b964b3a` | 本機 workspace 的 GitHub 讀回副本及台帳。該分支供本機追溯。 |
| 07 | stage-07-decarbonization-dashboard `4a20117f5abc4bbb69f3616575984d65b92b2dc9` | CURRENT → `2025-de3a3ca0b64e8b862d42`，分析專用版本，Gate D CONDITIONAL |

原 Stage 01 狀態文件記述 `stage-01-data-acceptance` 及 `stage01-v1.0.0`。指定來源 repo 的現行 refs 與 GitHub 未見這兩個歷史 ref 名稱，正式歷史驗證使用可取得且已驗證的 6b795eb 修復提交。原 Stage 05 annotated tag 物件 `9b2cf995c2c24ce72636af01e56b44d37c78081e` 保存於 archive refs。

## 本機與 GitHub 差異

- 本機繼承 1,669 個檔案／連結，共 1,901,656,180 bytes，複製前後 SHA-256 相符。Stage 05 的 10 個連結以連結目標字串作雜湊，確認新版內部目標檔存在，報告實體也在清冊。四份同名管理文件的歷史版本以 Git 物件保留。
- 相對 Stage 06 同步分支，遷入本機檔案 904 個同路徑同雜湊、1 個經原 gzip 讀取後相符、8 個同路徑不同版本、756 個沒有同步同路徑。另有 7 個同步專有檔，保留於 archive commit。差異記在本機 `INHERITANCE_MANIFEST.csv` 的 `stage06_remote_sync_comparison`。
- 同步提供 Stage 03–06 全量資料的第二份來源，其中 Stage 05 211 MB 對帳 CSV 以 gzip 發布。Stage 07 完整分析快照與詳細證據以指定 Mac 來源為準。另保留 Stage 04/05 早期快照、原有稽核及歷史執行記錄。虛擬環境重建，除錯工作目錄、快取、鎖檔和系統雜檔排除。
- 原專案正式 checkout 的只讀前後指紋 `63cb0505658cb14b49c40c4a65a8257edd3cfd6bfe34e04000fa61d588f10c03`。完整 refs 及差異詳見本機 `outputs/task00/`。原 GitHub 經 HTTPS 查核 8 個分支與 1 個 annotated tag。
- 「大型／受限資料保留本機」適用於正式原件、全量 Parquet、長表、完整模型與證據檔。新增 GitHub 專案只發布已審核的歷史檢視成果和 Task 00 方法與交接文件。包含本機原件路徑及檔名的彙總繼承清冊保留在本機。新 repo 歷史以 main 單一 ref 推送，Stage 06 全量同步 archive ref 保留本機。

本次保留歷史快照的發布範圍，方法適用性和後續重算條件見 [重算計畫](RECOMPUTATION_PLAN.md) 與 [Task 01 交接](HANDOFF.md)。
