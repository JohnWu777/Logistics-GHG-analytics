# 2025 研究資料入口 · T05.4

2026-12-14。僅限授權私人研究。入口為 DATA_VERSION_INDEX.json 與 DATA_CATALOG.csv。從指定分支下載完整內容，請使用 Git clone，避免只讀 main。原版 release manifest 仍保留當時的 LOCAL_ONLY 分類。本版僅新增授權封存層。

```sh
git clone --single-branch --branch task-05-4-full-data-sync https://github.com/JohnWu777/logistics-carbon-analytics.git
cd logistics-carbon-analytics
PY="$HOME/Developer/logistics-carbon-analytics/.venv312/bin/python"
"$PY" -B releases/task054/verify.py
"$PY" -B releases/task054/restore.py
```

使用既有 Python 3.12、pyarrow 與 DuckDB。verify 從根目錄驗證內容、解壓與鍵。restore 僅於新 clone 補回相同內容別名及分割檔，已存在檔案只核對，無需 LFS。分割順序見 PARTS.csv，按編號逐位元組拼接後以原 SHA-256 驗證。跨分割點不可單獨解析 CSV。請先檢查來源和雜湊，模型反序列化只限可信版本與相容環境。

## 查詢方法

先依 task、version、case_id、category、format 篩選，讀 github_path。path 是原本機相對路徑。EXISTING 是基礎樹既有內容，DUPLICATE 是同一份資料的別名，ADD 是新增資料。不要合併別名、不同版本、樣本與全年資料。branches 為同步前含相同內容的分支。PARENT_RELEASE_AUDIT 依當時 PR 提交追溯滾動文件。欄位數及列數適用表格，CSV 欄位按文字讀取，實體型別以 Parquet 與各版契約為準。JSON 以頂層計數。歷史快照以各 CURRENT.json 選正式版本，非現行版本僅供追溯。

- 年度母體從 data/synthetic/stage03 與 data/processed/stage03 讀取，排除 -sample。模型在 outputs/stage06/snapshots，特徵在 data/processed/stage06。原推論限制不變。
- Task 01 見 methodology/task01。02、03、04 的正式增量、三軌明細、預測與驗證見 releases/taskXX/2025-v1/private。Task 05 與 05.1 保留各自抽樣、側表、P0/P1/P2 分區及逐票資料。依 Task 05.1 的基準與增量契約讀取，不疊加重複排放池。
- 05.2 的 SCENARIO_REGISTRY 是現行情境代碼來源。05.3 的 JOINT_MONTE_CARLO_DRAWS、PAIRED_DRAWS 依 profile、price_case、draw_id 及適用的 scenario 讀取。三體系、兩案例、不同口徑不得直接加總。KERRY 僅限公開年量與條件式試算。
- 03、04、05 的原始交接 ZIP 按清冊讀取。05.1–05.3 在 packages 下提供 DATA_ONLY 版本，排除 local_make 及受限成員。內含的舊版索引僅記錄原版，資料版用本目錄 ZIP_MEMBERS.csv 驗證。資料版不含可部署介面。
- 第三方原件、授權未核資料、.make、工作副本、環境及含本機識別的紀錄不應公開。原始證據重驗、需要本機封存的舊 replay 與完整 UI 仍須原 Mac。請勿將封存推論為查驗、認證或 Gate 升級。
