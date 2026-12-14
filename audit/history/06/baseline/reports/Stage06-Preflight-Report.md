# Stage 06 前測報告

**PASS** · 2026-12-09T20:47:21+08:00（台北） · 73 項查核

PASS 70 | FAIL 0 | BLOCKED 0 | NOT APPLICABLE 3

## 本機環境

在 Apple M1 MacBook Air（MacBookAir10,1、arm64、macOS 14.6.1、8 GiB RAM）執行。專案測試檔已建立、讀回並刪除。檢測後尚有 7.04 GiB 可用。

使用 .venv312/bin/python（CPython 3.12.16、pip 26.2.2）。歷史 .venv/bin/python 為 CPython 3.15.2、pip 26.3。兩套環境皆通過 pip check。先以 Stage 03 鎖定版本做 binary-only dry-run，再安裝解析出的 wheel，原鎖定版本逐一核對。

| 套件 | 版本 |
|---|---|
| numpy | 2.5.5 |
| pandas | 3.1.2 |
| duckdb | 2.0.1 |
| pyarrow | 26.0.1 |
| pytest | 9.2.0 |
| scikit-learn | 1.9.1 |
| scipy | 1.18.1 |
| xgboost | 3.4.1 |
| matplotlib | 3.11.2 |
| joblib | 1.6.0 |
| threadpoolctl | 3.8.0 |
| plotly | 7.2.0 |

## 正式資料完整性

| 階段 | 正式版本 | 清冊檔數 |
|---|---|---:|
| 03 | 99df54a1c259f3f6efd677a0eff5388ce0414b8215fe5c954d5e5daf4a1c4fbc | 364 |
| 04 | 2025-d5dfa11c0905e0714bb6 | 44 |
| 05 | 2025-c4241a1e1a20a333b9a8 | 68 |

Stage 04 與 Stage 05 既有唯讀驗證器均通過。Stage 03 月分區涵蓋 2025 年 1–12 月。Schema、筆數與少量樣本在本機讀取，證據只保留欄位、型別、筆數與關聯結果。832 筆注入真值位於 audit/case_id=REP-TW-25/year_month=*/anomaly_truth.parquet，以 case_id、trip_id 對應到派車、趟次及一筆道路耗油。兩個正式資料關聯各讀取 5 筆。

## 小型模型與工具實測

固定 seed 20261209、96 筆合成資料、CPU 單執行緒。回歸用 72 筆訓練與 24 筆預測。主程序峰值 RSS 為 248.97 MiB。CSV 逐項記錄經過時間、CPU 時間及主程序累計峰值 RSS，Pytest 子程序的資源另列於其測試結果。

| 測試 | 結果 | 秒數 |
|---|---|---:|
| Pandas, DuckDB and Parquet I/O | PASS | 0.22753 |
| StandardScaler | PASS | 0.003177 |
| PCA | PASS | 0.000575 |
| K-means | PASS | 0.004191 |
| Multiple Linear Regression | PASS | 0.001112 |
| Ridge Regression | PASS | 0.000575 |
| Random Forest Regression | PASS | 0.006435 |
| XGBoost Regression | PASS | 0.039895 |
| Quantile Regression | PASS | 0.009215 |
| Isolation Forest | PASS | 0.007633 |
| Residual Analysis | PASS | 2.2e-05 |
| ROC-AUC | PASS | 0.00135 |
| Precision-Recall Curve | PASS | 0.00028 |
| Permutation Importance | PASS | 0.007475 |
| Partial Dependence Plot | PASS | 0.005734 |
| Matplotlib Chart Output | PASS | 0.066346 |
| Joblib Round-trip | PASS | 0.003436 |
| Pytest | PASS | 1.063215 |
| SciPy | PASS | 0.000461 |
| Plotly | PASS | 0.02865 |
| Threadpoolctl | PASS | 0.000593 |

## GitHub 交付

Stage 05 本機、遠端基準相同（918f0385cd23d717dcee76f9c8378212c43de484）。Stage 06 分支於推送前查無同名遠端分支，git push --dry-run 通過。實際推送 **PASS**，獨立核對遠端探測提交 SHA **PASS**。探測提交為 c5ee0b068fdf8d6a926dadbe6fbcefdb2d8eb9ae。

## 啟動與交接

原 DuckDB 多表抽樣關聯曾用盡暫存額度，改用 1 月分區及 PyArrow 分批讀取必要欄位後通過。832 筆真值仍逐月查核全年。

XGBoost 實測使用 scikit-learn wheel 隨附的 ARM64 libomp。從專案根目錄執行下列驗證。正式 Stage 06 的含 XGBoost 指令須沿用同一程序環境。

```sh
DYLD_LIBRARY_PATH="$PWD/.venv312/lib/python3.12/site-packages/sklearn/.dylibs" .venv312/bin/python -c "import xgboost; print(xgboost.__version__)"
```

本機分析及完整 GitHub 交付能力均已驗證。本次工作在前測結束。正式全年 EDA、模型訓練、碳排核算與減碳情境分析均未執行。當 Python、套件鎖、正式清冊與基礎提交仍相符時，可沿用本次前測。

P2 磁碟觀察列入交接。本次空間足夠完成前測，正式流程尖峰暫存空間留待該次執行確認。

[逐項結果](../outputs/stage06/preflight/check_results.csv) · [環境](../outputs/stage06/preflight/environment.json) · [輸入指紋](../outputs/stage06/preflight/input_fingerprints.json) · [模型測試](../outputs/stage06/preflight/smoke_test_results.csv) · [Git 驗證](../outputs/stage06/preflight/git_verification.json) · [判定摘要](../outputs/stage06/preflight/preflight_summary.json) · [套件鎖](../requirements-stage06.txt)
