# Stage 04｜驗收與重現紀錄

**CONDITIONAL**。2025 年企業部分重建及經限縮的模擬清冊可交付。兩案的缺項仍足以影響完整組織排放。Gate A 與 Gate B 保留 CONDITIONAL，Gate C 留待 Stage 05 Track B 完成後進行。

| 項目 | KERRY-TW-25 | REP-TW-25 | 判斷依據 |
|---|---|---|---|
| A 輸入及邊界 | CONDITIONAL | PASS | 364 個輸入檔案的 SHA-256 及大小吻合。企業有六筆同年候選，待受控場址及用途；模型資產與月份完整。 |
| B 方法 | CONDITIONAL | CONDITIONAL | Q01–Q05、Q08 已放行，逐氣體及整合係數分開；Q07、Q09 的委外及材質／處理技術證據不足。 |
| C 結果與驗證 | CONDITIONAL | CONDITIONAL | 程式、單位、唯一鍵、守恆及重播通過。企業缺比較母體，模型仍有承攬等缺項。 |
| D 交付及後續使用 | PASS | PASS | 清冊、程式、測試、圖表及缺口具版本與鍵值。如進入 Track B 須重新界定服務邊界。 |
| 分案結論 | CONDITIONAL | CONDITIONAL | 限於研究情境與各自已核算來源。 |

## 本次實測

Mac OS 14.6.1 arm64，專案 .venv312/bin/python 3.12.16。執行環境的 11 個鎖定套件相符且 pip check 退出 0。DuckDB 2.0.1 採單執行緒與 512 MB 上限，明細按月處理。基準提交為 3afdc877ae6fab3e2e8409bd079b3bc4afbf9228，fetch 後相對已驗收的 Stage 03 無遠端變更。

2026-12-09 00:51:33–00:51:55（台北）完成正式執行。40 個 pytest 案例通過（0.74 秒），1 月批次驗證 50,775 筆含局部情境的結果，全年兩次各產生 619,069 筆。41 個核算產品（含 Parquet、清冊、彙總與圖表）逐位元相同。另附執行清冊、輸入驗收及驗證文字後，共 44 個檔案列入發布雜湊。pytest 與核算程序退出碼均為 0。分月檢查含趟次／分段油量、總分表、能源上游逐憑證、委外量及站月冷媒。年活動、月度與各可分組子集另做加總驗證。

首輪測試通過後，小批次發現 DuckDB 2.0.1 Relation 不支援 fetchone；該次核算退出 1，未發布結果。修正彙總讀取後重跑成功。研究另查得台灣列管 AR5 規則，正式快照選用 AR5 及獨立 AR6 局部比較。先期研究版本保留本機，正式索引只指向本報告的版本。

交付前另對封存清冊執行 33 個唯讀稽核，包括手算輸入與實值、量綱、拒算、唯一性及所有原始快照指紋，全部通過。逐項預期、實際、允差及狀態另列。單元測試原始輸入與斷言位於 tests/test_stage04.py，執行時間與逐案例狀態見測試紀錄。[33 項稽核紀錄](../outputs/stage04/review/acceptance_checks.csv) · [40 個測試案例](../outputs/stage04/review/pytest_cases.csv) · [全年數值對帳](../outputs/stage04/snapshots/2025-d5dfa11c0905e0714bb6/numerical_checks.csv)

## 繼承證據

Stage 03 全年 1,862 項品質檢查與固定種子重播、Stage 02 的 57 個公式與 8 個模型測試、Stage 03 的 18 個測試，均沿用歷史驗收證據。本次未改歷史公式、DDL 或 Stage 03 生成程式。啟動前 14 項預檢據交接繼承，Stage 04 實際另核 364 個封存輸入的檔案大小與雜湊，運算後再核一次。[本次與歷史證據分列](../outputs/stage04/snapshots/2025-d5dfa11c0905e0714bb6/input_validation.json)

## 重現入口

在持有 Stage 03 全量快照的 Mac 專案根目錄執行 `./scripts/run_stage04.sh`。Stage 04 只讀先前核定輸入，使用暫存區完成一月、全年與重播，通過後發布。唯讀檢查既有交付可執行 `.venv312/bin/python scripts/verify_stage04_release.py`。GitHub 僅包含摘要、圖表與小型結果樣本。使用完整快照的指引與來源 SHA 見交接。[正式索引](../outputs/stage04/CURRENT.json) · [發布雜湊](../outputs/stage04/snapshots/2025-d5dfa11c0905e0714bb6/file_hashes.csv) · [執行清冊](../outputs/stage04/snapshots/2025-d5dfa11c0905e0714bb6/calculation_manifest.csv)

