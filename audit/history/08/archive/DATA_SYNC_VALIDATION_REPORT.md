# 完整資料同步驗收

2026-12-14 · T05.4-2025-v1 · 私人研究封存

[分支](https://github.com/JohnWu777/logistics-carbon-analytics/tree/task-05-4-full-data-sync) · [資料提交](https://github.com/JohnWu777/logistics-carbon-analytics/commit/b2a55354435dc8769fb7ac537a56a6d84680465b) · [Draft PR #9](https://github.com/JohnWu777/logistics-carbon-analytics/pull/9) · [資料指南](DATA_ACCESS_GUIDE.md)

封存基準 f251ac9bb447127a0b559d6bfd6679fe70b54788。資料提交 b2a55354435dc8769fb7ac537a56a6d84680465b，後續只追加驗收文件。研究與 Gate A–D 均維持 CONDITIONAL。

|驗收|結果|依據|
|---|---|---|
|05.4A 本機及遠端盤點|PASS|9 個分支、PR #1–8、8 份發布清冊共 1,125 筆，633 筆按提交核回，492 筆在 Mac 對應原版|
|05.4B 研究母體|PASS|正式全年主鍵及關聯、增量、模型及抽樣可讀|
|05.4C 資料安全|PASS|限自有或已允許研究成果，排除原件、UI 與環境，個人家目錄識別另做去識別副本|
|05.4D GitHub 同步|PASS|549 個新增檔案，663 個 Git 物件檢查，未動舊分支或合併|
|05.4E 新 clone|PASS|獨立 HTTPS clone 核回資料提交及全部新增檔案|
|05.4F 整體授權範圍|PASS|1,990 個可取得路徑，無必要且已授權資料未同步|

## 實測

MacBook Air M1、Python 3.12.16，原專案 HEAD、狀態、保護範圍中繼指紋前後一致。以 git ls-remote、獨立 bare clone、git ls-tree 及 SHA-256 比對各分支。以來源路徑、分類、秘密樣式、Parquet 文字內容及 ZIP 成員篩檢，未載入或執行模型。所有提交物件限定清冊及封存控制檔。確認 GitHub 私人與推送權限。掃描無法取代授權所有人的法律判斷。

[GitHub 普通 Git 限制](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github) 50 MiB 提醒、100 MiB 上限。[LFS](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-git-large-file-storage) 依方案而異，本機無 git-lfs，未啟用或購買。兩份大型 CSV 以 44,000,000 bytes 分割共 9 片，保留原始位元。未使用 LFS pointer。由獨立 clone 實測 git rev-list --objects --all --disk-usage，同步前 7,249,588 bytes，資料提交後 370,705,462 bytes。此為可達 Git 物件壓縮大小，不包含工作樹與後續驗收文字，非帳務用量。

依指南先在新 clone 執行 verify.py，再執行 restore.py 並逐一將原路徑與來源雜湊比較。CSV 列與欄名、JSON 解析、Parquet 實體 schema 與分批完整讀取、6 包解壓成員逐一比對。14 份 joblib 只作完整性核對。CSV 與 Parquet 雙格式對照全年主鍵，驗證車輛、趟次、區段、運單關聯。其他資料以完整位元及結構比對確認沿用相同內容，沒有重跑年度業務規則。首輪驗證發現既有 data/raw/README.md 的非表格描述未登錄，已補正後重新驗證。

```text
vehiclescsv 160
vehiclesparquet 160
facilitiescsv 6
facilitiesparquet 6
tripscsv 64637
tripsparquet 64637
shipmentscsv 607522
shipmentsparquet 607522
trip_segmentscsv 134260
trip_segmentsparquet 134260
trip_shipmentscsv 617833
trip_shipmentsparquet 617833
P1tickets 607522
P2tickets 607522
joint 60000
paired 30000
PASS 1990 Counter({'csv': 1036, 'parquet': 315, 'md': 203, 'json': 144, 'py': 122, 'svg': 36, 'png': 33, 'ts': 17, 'txt': 15, 'joblib': 14, 'sh': 11, '': 9, 'mjs': 7, 'sql': 6, 'zip': 6, 'tsx': 3, 'cjs': 3, 'log': 3, 'checks': 2, 'ipynb': 2, 'jsonl': 2, 'toml': 1}) models 14
549 additions, 1990 restored paths, 633 historical objects OK
before 7249588
after 370705462
```
