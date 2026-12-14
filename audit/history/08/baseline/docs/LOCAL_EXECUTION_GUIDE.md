# Mac 本機重現

先讀 `AGENTS.md` 並確認任務所屬階段。以下指令從專案根目錄執行。

| 用途 | Interpreter | 已驗證版本 |
|---|---|---|
| Stage 01–02 歷史驗證，包含後續階段重跑歷史成果 | `.venv/bin/python` | CPython 3.15.2，pip 26.3 |
| Stage 03–08 | `.venv312/bin/python` | CPython 3.12.16，pip 26.2.2 |

歷史驗證使用 Python 標準函式庫。資料科學環境這次驗證的主要套件為 NumPy 2.5.5、Pandas 3.1.2、DuckDB 2.0.1、PyArrow 26.0.1、Pytest 9.2.0。完整鎖定版本見 `requirements-stage03.txt`，本機執行證據見 `outputs/environment/`。

## 執行前確認環境

```sh
task_python="$PWD/.venv312/bin/python"  # 歷史驗證改用 "$PWD/.venv/bin/python"
"$task_python" -VV
"$task_python" -c 'import sys; print(sys.executable); print(sys.prefix); print(sys.base_prefix)'
"$task_python" -m pip --version
"$task_python" -m pip list
"$task_python" -m pip check
```

執行相應階段的測試使用 `"$task_python" -m pytest`，啟動 Streamlit 使用 `"$task_python" -m streamlit run <入口檔>`。Shell script 預設使用所屬階段的專案 interpreter，並允許環境變數指定另一個已驗證路徑。環境異常先檢查版本、執行路徑和套件依賴，依診斷修正。保留已有虛擬環境與全域 Python 設定。

## 在新工作副本建置

歷史環境需先有已驗證的 CPython 3.15.2。在沒有 `.venv` 的新工作副本，以該 interpreter 的絕對路徑設定 `historical_python`，再執行下列指令。歷史測試需要標準函式庫，重建時由 `venv` 初始化的 pip 版本可以不同。

```sh
test -x "${historical_python:?請先指定已驗證的 Python 3.15.2 絕對路徑}" &&
  "$historical_python" -VV &&
  test ! -e .venv && test ! -L .venv &&
  "$historical_python" -m venv .venv
```

資料科學環境先以 `brew list --versions python@3.12` 檢查 Homebrew。缺少時執行 `brew install python@3.12`。以下建置指令用於沒有 `.venv312` 的新工作副本。已有合格環境可直接沿用。

```sh
stage03_base="$(brew --prefix python@3.12)/bin/python3.12"
"$stage03_base" -VV &&
  test ! -e .venv312 && test ! -L .venv312 &&
  "$stage03_base" -m venv .venv312 &&
  .venv312/bin/python -m pip install -r requirements-stage03.txt &&
  .venv312/bin/python -m pip check
```

pip 由 `venv` 初始化。Scikit-learn、SciPy、Streamlit、Plotly 到對應階段再安裝。

## Stage 02 歷史快照

交付雜湊涵蓋專案文件。先解出已驗證提交，再使用現有歷史環境執行快照中的腳本。ZIP 若是同一提交的原始快照，解壓後同樣可用 `STAGE02_PYTHON` 指向原專案 interpreter。

```sh
project_python="$PWD/.venv/bin/python"
stage02_dir="$(mktemp -d)"
git_sha=7bc80213293a9eeeb4e76df71aac2ce3af630e63
git archive --output "$stage02_dir/source.tar" "$git_sha" &&
  tar -xf "$stage02_dir/source.tar" -C "$stage02_dir" &&
  (cd "$stage02_dir" && STAGE02_PYTHON="$project_python" ./scripts/run_stage02.sh)
```

腳本在 Stage 02 原始工作目錄預設使用 `.venv/bin/python`，可透過 `STAGE02_PYTHON` 指定已驗證的歷史環境。先檢查交付雜湊，再用同一 interpreter 執行兩套測試。每次在執行目錄的 `outputs/stage02/runs/` 建立獨立記錄。固定交付證據位於該快照的 `outputs/stage02/`。

## 歷史修復版

管理文件已正常更新，Stage 01 的逐位元組驗證請對獨立的修復快照執行。在 Git 專案根目錄使用以下指令。

```sh
project_python="$PWD/.venv/bin/python"
historical_dir="$(mktemp -d)"
git archive 6b795eb8f9892625b4e66964882f8d3cf07d9b97 | tar -x -C "$historical_dir"
PYTHONDONTWRITEBYTECODE=1 "$project_python" "$historical_dir/tests/validate_stage01.py"
```

僅取得全部 29 個指定版本的原件時才可通過 --evidence-dir；檔名與擷取方法見原驗證器、src/fetch_evidence.py 及 source_registry。原件置於授權私有位置。Git ZIP 僅包含可再交付的專案檔；現行可用性、歷史指紋及重新取得的官方網址均隨專案交付。

## 遠端交付與補正

若本機已有同名分支，核對 origin、main 與分支 SHA，再執行下列命令。已存在的 PR 沿用原頁。

```sh
git push -u origin stage-02-methodology
git ls-remote --heads origin refs/heads/stage-02-methodology
gh pr list --base main --head stage-02-methodology
gh pr create --base main --head stage-02-methodology --title 'Stage 02 方法與資料模型' --body-file reports/Stage02-Gate-B.md
```

無 gh 的 Mac 可於 GitHub 的 Compare & pull request 選擇 base main、compare stage-02-methodology。保留待審狀態。

## Stage 03 重現

```sh
./scripts/run_stage03.sh smoke
./scripts/run_stage03.sh
```

正式指令依序執行單元與整合測試、小型批次、低高情境、全年基準及固定種子重播，然後用獨立 Git archive 回歸歷史交付。可用 STAGE03_PYTHON 與 STAGE02_PYTHON 指定符合本機版本的 interpreter。在驗證完成後以 `outputs/stage03/CURRENT.json` 的快照清冊定位完整資料。程式以每月一批讀入 CSV、匯出 Parquet，採單執行緒、512 MB DuckDB 上限及 1 GB 暫存上限。記憶體內同時只有一個月的交易及參考主檔。

`outputs/stage03/runs/` 保留每次測試、環境與回歸。失敗批次保留原始 CSV 及隔離紀錄於 `outputs/stage03/failures/`，不發行資料快照。已發行的全量快照依 SHA 存於 data/synthetic/stage03 與 data/processed/stage03；Git 交付有樣本與 SHA 清冊。若以 Git clone 開始，先依上方步驟建立尚未存在的雙環境，再執行 Stage 03 全程。

## Stage 04 執行及交付後稽核

在本機專案根目錄執行 `./scripts/run_stage04.sh`，使用既有 .venv312 與 requirements-stage03.txt。須具備已驗收的 Stage 03 全量快照，程式會檢查 364 項輸入並按月核算；通過 40 個測試、1 月批次、全年重播與輸入未變更檢查後發布到 outputs/stage04/CURRENT.json。完整 Parquet、原件及診斷保留本機。Git 上的小型檢視樣本不足以重建全年活動。

已有本機核算結果時，執行 `.venv312/bin/python scripts/verify_stage04_release.py` 可直接核對目前索引、明細及輸入指紋，並印出逐項稽核 CSV。歷史查核記錄在 outputs/stage04/review/，執行期診斷在 outputs/stage04/validation/run-*/。

## Stage 06｜2025 EDA、ML 與發布

正式資料需本機 Stage 03–05 的 CURRENT 及其指向的全年檔案。使用 `.venv312/bin/python`（3.12.16）和 `requirements-stage06.txt`。沿用 Stage 06 Preflight 確認的 ARM64 套件版本。下列操作從專案根目錄執行。

| 指令 | 執行 |
| --- | --- |
| `./scripts/run_stage06.sh smoke` | 以正式 1 月分區測欄位、關聯、油耗及 tkm 守恆。 |
| `./scripts/run_stage06.sh 06B` 到 `06H` | 執行至所選階段，使用有效的輸入、程式與檔案清冊 Checkpoint。 |
| `./scripts/run_stage06.sh 06I` 或 `full` | 執行全部必要階段，正式重播與測試，驗證後出版。 |
| `./scripts/run_stage06.sh resume` | 續跑本機工作版本；已發布時重驗現行版本。 |
| `./scripts/run_stage06.sh verify` | 唯讀檢核完整 Stage 06 版本及 Stage 03–05 檔案。 |
| `.venv312/bin/python scripts/verify_stage06_release.py --review-only` | 檢查 GitHub 發行範圍的衍生檔案，列出本機專用檔案數。 |

工作成果於 `outputs/stage06/.work` 及 `data/processed/stage06/.work`。通過後發布至各自的 `snapshots/<release-id>`。完整本機結果由 `outputs/stage06/CURRENT.json` 解析。先前版本或失敗診斷可依法追溯。只需重跑受變更影響的階段。Stage 05 既有驗證器的 key 包含原 DATA_CONTRACT，Stage 06 驗證使用 Stage 05 提交的封存版本並確認歷史文字與現在前綴一致。

本機啟動腳本驗證 scikit-learn wheel 隨附的 ARM64 libomp。Stage 07 含模型載入的程序可沿用以下程序環境，無須改全域 Shell 或重裝套件。

```sh
stage06_omp="$PWD/.venv312/lib/python3.12/site-packages/sklearn/.dylibs"
test -r "$stage06_omp/libomp.dylib"
DYLD_LIBRARY_PATH="$stage06_omp" OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 \
MKL_NUM_THREADS=1 VECLIB_MAXIMUM_THREADS=1 .venv312/bin/python - <<'PY'
from pathlib import Path
import json
import joblib
from src.analytics.common import frame
from src.analytics.feature_engineering import RAW
from src.analytics.model_evaluation import prediction

pointer = json.loads(Path("outputs/stage06/CURRENT.json").read_text())
sample = frame(Path(pointer["data_path"]) / "rep_fuel_forecast.parquet", RAW).head(3)
model = joblib.load(Path(pointer["path"]) / "06E/models/temporal-M3.joblib")
litres, floor_count = prediction(model, sample)
print(litres, floor_count)
PY
```

模型、車級／趟級 Parquet、完整稽核清冊留在本機。GitHub 保存衍生彙總與檢視樣本，涉及 Stage 07 的真實補件待另行取得。

[前測結果](../reports/Stage06-Preflight-Report.md) · [正式驗收](../reports/Stage06-Validation-Report.md) · [欄位字典](data/Stage06-Feature-Dictionary.md)
