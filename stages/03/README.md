# Stage 03 ｜ 資料工程與模擬

**Data Engineering & Simulation**

能否沿同一運單追到車輛、趟次、路段與相關活動？

## 輸入與來源

[年度資料](../../data/annual) · [獨立樣本](../../data/samples) · [模擬參數](../../outputs/03/fleet/dashboard_data/operations/synthetic_parameters.csv) · [資料契約](../../docs/DATA_CONTRACT.md)

## 方法與正式成果

沿用封存的 REP 年度模擬。原始 CSV 依月份與案例分區，轉為 Parquet 的標準單位。依車輛接趟次、趟次接路段、路段經關聯表接運單。保留路線、場站電表、冷媒、物料、廢棄物去向及未服務需求。自營原始油耗與承攬補建側表分列。

全年登錄 160 車、6 站、64,637 趟、134,260 段、607,522 票及 617,833 筆連結。自營 56,874 趟，承攬 7,763 趟。貨重 189,857.138 t。61,234 筆燃料及 8,760 筆電表紀錄均核回。電表同時有總表和分表，逐列總和僅用於格式對帳，禁止直接解讀成年度用電。

![資料工程與模擬 · 03-trips](../../docs/figures/03-trips.png)

## 重現與驗收

先依[環境指南](../../REPRODUCIBILITY_REPORT.md)安裝相依套件，在專案根目錄執行。

```sh
.venv/bin/python src/results.py annual
.venv/bin/python -m tests.validate
```

八表雙格式主鍵及四組關聯通過。REP 合成資料限制與企業缺口維持 CONDITIONAL。重複別名不構成新增樣本。

[返回研究主頁](../../README.md) · [資料缺口](../../DATA_GAP_REGISTER.csv) · [原始指紋](../../SOURCE_PROVENANCE.csv)
