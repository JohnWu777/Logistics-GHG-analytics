# TASK05 1 VALIDATION REPORT · T05.1-2025-v1

2026-12-13　｜　2025 台灣研究　｜　基礎 50e53968a688　｜　CONDITIONAL

## 驗收
基線及鍵值 PASS。係數與增量資料 CONDITIONAL。三軌對帳 PASS，核算完整性 CONDITIONAL。情境與成本 CONDITIONAL。抽樣重現 PASS。本機 Dashboard PASS。雲端未同步。整體 CONDITIONAL。Task 06 未啟動。歷史模型用途限制不變。

Mac M1 8GB Darwin arm64，Python 3.12.16，pip check 通過。核對 T03/04/05 清冊 165/174/248 列及原 ZIP、14 模型、舊 Make 原始碼。指令順序見 src/task051/replay.sh。本機 .venv312/bin/python -B -m pytest -q -p no:cacheprovider tests/test_task05.py tests/test_task051.py 共 68 通過、0 失敗。Node v24.22.3 arm64 執行 test.mjs 18 項；tsc --noEmit、pnpm run build 通過。Chrome 159.0.8154.58 共 36 項通過，涵蓋案例、P1/P2、重設、Sankey、票據、下載及稽核。證據在 TEST_RESULTS 及本機 private 的 XML、日誌和畫面。

初次 P0 缺 parent_table 已明示 power。DuckDB 同名欄位造成逐票小計錯接，改按新版年度池與分配比例重算，對帳逐票三階段及年度。OAT 傳入 NumPy 純量未通過原生型別驗證，改轉 float。Homebrew Node 缺 libsimdjson.38，改用既有 ARM64 runtime。F28b 搜尋先前包含 F28 註記，已優先精確 ID。第一輪 pytest 66 通過、2 失敗，改以原有五類加其他作業驗證 S4，兩口徑殘差皆小於 10⁻⁵ kg。係數分類先轉字串以消除 pandas 警告。Vite 仍提示單一 JS 大於 500 kB，內含雙口徑資料。官方直連受限及文件未核狀況見 SOURCE_REGISTRY。

本版為電力與缺口增量修訂。依據 SOURCE_REGISTRY、PARENT_AUDIT 與同版清冊；不作查驗或標示聲明。
