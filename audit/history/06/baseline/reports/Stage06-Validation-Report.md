# Stage 06I｜正式驗收與重現

Stage 06 內部技術驗收 **PASS**。476 個 Stage 03–05 封存檔案的大小與 SHA-256 前後一致。歷史 Stage 05 驗證器沿用 Stage 05 提交的資料契約雜湊。驗證要求現行契約保留歷史文字，再接受 Stage 06 新增章節。

Pytest 98 項全數通過，0 失敗。Stage 04 獨立唯讀驗證 33 項全數通過。另執行 7 項重新擬合與評估重播，容差 atol=1e-07、rtol=1e-08。十個點模型、三個分位數模型與 Isolation Forest 均通過重載預測。重現以數值結果及模型可重載為準。

本機 arm64 CPython 3.12.16，版本鎖與 ARM64 OpenMP 路徑已驗證。CPU 與 BLAS/OpenMP 單執行緒，DuckDB 回歸沿用 512 MB，月批 ETL 使用 PyArrow 欄位投影與趟次先聚合，未發生 DuckDB ETL 溢寫。RSS 為各執行程序累計峰值，Pytest 與 Stage 04 在獨立子程序執行。

| 階段 | 本機秒數 | 程序峰值 RSS (MiB) | 前置空間 (GiB) | 後置空間 (GiB) |
| --- | --- | --- | --- | --- |
| 06B | 4.52 | 519.0 | 9.022 | 9.009 |
| 06C | 0.84 | 361.8 | 9.012 | 9.011 |
| 06D | 1.15 | 292.6 | 9.012 | 9.011 |
| 06E | 17.89 | 587.4 | 9.011 | 8.992 |
| 06F | 12.75 | 336.4 | 8.943 | 8.940 |
| 06G | 0.92 | 336.4 | 8.940 | 8.932 |
| 06H | 0.07 | 98.4 | 8.804 | 8.804 |
| 06I | 21.80 | 540.0 | 8.848 | 8.840 |

Gate A／B／C 為 CONDITIONAL。Stage 06 的驗收僅支持 Gate D 的分析與 ML 範圍。

[完整 Pytest 日誌](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06I/pytest.log) · [測試逐項](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06I/test_results.csv) · [重播結果](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06I/reproducibility_summary.json) · [歷史指紋](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06I/historical_integrity.json) · [執行環境](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/environment/runtime.json)
