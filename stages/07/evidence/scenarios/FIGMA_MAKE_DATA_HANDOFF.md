# Figma Make 本機交接

2026-12-13 · T05.2-2025-v1 · 2025 台灣 · c6fdedd75b93 · CONDITIONAL

Dashboard_Data_T052_2025-v1.zip 僅供本機或已授權工作區使用。解壓核對 PACKAGE_INDEX 每一 member 的 bytes、sha256，ZIP 自身雜湊見上層 RELEASE.json。先複製現有 T05.1 Make 專案，保留原始 .make。將 local_make/ 下的相對路徑貼入副本，再將 adapter/ 完整置於 src/adapter/。沿用相依版本與鎖檔。若既有環境無法直接匯入 ZIP，先在本機解壓並依路徑逐檔替換。沒有雲端同步或部署證據。

snapshot.json 與 sensitivity.json 分別為 P1、P2。dataVersion.json 驗證版本及四檔雜湊。metricMapping.json 對應彙總 CSV。REP 逐票示例繼承原 48 票樣本，不代表全量明細。原始快照的 snapshot 屬 T05.1 基準血緣。S4 採 annual 順序索引，0 至 100 對應節電率 0–10%，沒有插值。REP 與 KERRY 分開下載 JSON。測試先看 TEST_RESULTS，再依 src/task052/replay.sh 重現。
