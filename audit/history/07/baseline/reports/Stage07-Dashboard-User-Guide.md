# Dashboard 操作

從專案根目錄執行 ./scripts/run_stage07.sh app，瀏覽 http://127.0.0.1:8501。安裝 requirements-stage07.txt 後用相同入口的 build 重建、verify 核對快照、test 執行 Stage 07 測試、evidence 量測 Python、browser 執行本機 Chrome 互動驗收。

| 頁面 | 操作 |
| --- | --- |
| 00 | 點 Stage 01–08 查看工作範圍與進度。 |
| 01 | 選案例和年度情境；完整模式可篩 REP 的 S0 營運月份及車型等條件，從排放池前往追溯。 |
| 02 | 選核算方法、Scope 和來源，展開方法、缺項及計算器。 |
| 03 | 選 B1–B3、承運方式；REP 完整模式輸入確切趟次或運單查看相關分配。 |
| 04 | 檢視模型與異常，按「重算油耗」。預填為 REP 發車前資料。 |
| 05 | 選 S0–S7、調整控制值、匯出。從「以零改善試算」驗回 S0。 |
| 06 | 查排放池與活動 ID、來源、方法、公式、係數、GWP；可用 O003 或 O009。 |
| 07 | 選組織／服務／情境，指定月份、趟次或運單。動畫內有播放、暫停、重播和時間軸。 |

完整模式依本機 CURRENT 封存讀取明細及已簽收模型。分享模式保留彙總、方法與活動情境，逐票、模型與動態路線依本機資料可用性停用。KERRY 維持獨立年度粒度。

[八頁截圖](../outputs/stage07/review/screenshots/) · [互動驗收](../outputs/stage07/review/dashboard_interaction_test_results.csv)
