# 獨立重現

環境為 Mac ARM64、Python 3.12.16、Node 24.22.3、Chrome。使用授權登入的 Git clone。相依套件以鎖檔為準。本次使用本機相符的 Python 及 pnpm 相依套件副本，每個驗證目錄自有環境，未把套件或安裝快取納入 Git。重新連線下載所有套件未列為驗收結果。

```sh
git clone --branch main --single-branch https://github.com/JohnWu777/Logistics-GHG-analytics.git
cd Logistics-GHG-analytics
python3.12 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
(cd dashboard && pnpm install --frozen-lockfile)
npm install --prefix .local/browser --no-save playwright@1.62.1
export NODE_PATH="$PWD/.local/browser/node_modules"
sh tests/run.sh 18741
.venv/bin/python src/results.py annual --profile P1
.venv/bin/python src/serve.py 8068
```

可從任意工作目錄用絕對路徑呼叫 tests/run.sh。測試埠若占用可改最後一個參數。套件安裝需可信索引與相符的 macOS ARM64 套件。XGBoost 重播採鎖定 sklearn 內含的 OpenMP，由 tests/replay.sh 在單次程序載入。只允許對可信提交的原始權重執行反序列化。

## 還原與重播邊界

1. src/catalog.py 逐片驗 SHA-256，按登錄順序拼接兩份歷史 CSV，補回四個別名。已存在檔案先比指紋，不覆寫不符內容。1,787 份索引物件逐檔讀回。來源 Git 與工作環境不參與解析。
2. src/prepare.py 僅重整展示資料及驗證統計。tests.validate 對照年度雙格式、關聯、分母、排放與配對資料。tests/replay.sh 讀取固定權重及係數，不擬合。src/package.py 重建可攜包。tests.integrity 驗證檔案、連結與封存差異。
3. tests/run.sh 另外建置 Vite 並使用本機 Chrome。重新驗證結果寫入 .local，保留 [首輪驗收證據](audit/validation)。需要重繪時執行 `.venv/bin/python src/figures.py`，依 [繪圖來源](docs/figures/sources.json) 對照，建議另用乾淨工作樹。字型或渲染版本變動可能改變圖片雜湊。
4. 歷史運算底稿、舊版介面與第三方全文未作為執行依賴。未重跑 ETL 模擬、正式排放計算、蒙地卡羅產生器或模型訓練。封存中的來源識別和原始連結由 [對照表](MIGRATION_MAPPING.csv) 定位。

## 驗證範圍

已在本機獨立工作樹通過資料、模型與 Dashboard 回歸。遠端重取證據以[遷移驗收](MIGRATION_VALIDATION_REPORT.md)及交付提交為準。

## GitHub 獨立取回實測 ｜ PASS

2026-12-14 從私人 GitHub main 以 HTTPS clone 至空白目錄。驗證版本為 `b23dcf230d76a3d44caf9cf845aadbdfbc671819`，初始樹 2,040 個追蹤檔，最大檔 44,712,816 bytes。Git fsck 無錯誤。以獨立 Python 3.12.16 虛擬環境及前端相依套件副本執行。pnpm 版本查詢停滯，版本由本機相依清冊辨識為 11.25.0。未測試從網路全新下載相依套件。

完整重跑 tests/run.sh 通過。六個邏輯路徑復原，1,787 份物件、91 項資料驗證、14 個模型、107 張表及風險包通過，P1 讀回六列。正式建置後 487 項斷言與附加控制測試通過，git status 無變更。首次等待首頁逾時，原因未確定。獨立重試及完整重跑均成功。

新增證據與補測工具不改變上述執行內容。啟動預覽後，在設定好 Playwright 的終端機由專案根目錄複核。

```sh
.venv/bin/python tests/publication.py
node tests/controls.cjs 8068
```

[獨立取回斷言](audit/validation/CLONE_BROWSER_TESTS.json) · [介面控制測試](audit/validation/CONTROLS.json)
