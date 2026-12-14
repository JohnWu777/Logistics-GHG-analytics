# Stage 06G｜事後異常油耗稽核

原始 832 筆道路油耗注入分別落在 555 筆訓練、144 筆驗證及 133 筆時序測試。未注入紀錄只是模擬評估的負類。測試母體為 9,201 趟，注入率 1.45%。

Isolation Forest 以訓練期車型及路線實耗基準正規化，再搭配同趟實際裝載、空車及運行資訊。Residual MAD 用獨立驗證集的預測殘差中位數與尺度估計。兩法皆使用驗證集 2% 標記預算設定門檻，測試集用連續分數建立 ROC 與 PR。

| 方法 | 標記趟次 | Precision | Recall | F1 | ROC-AUC | AP | P@25 | P@50 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| isolation_forest | 179 | 17.9% | 24.1% | 0.205 | 0.802 | 0.137 | 32.0% | 26.0% |
| residual_mad | 170 | 20.6% | 26.3% | 0.231 | 0.889 | 0.195 | 64.0% | 48.0% |

Residual MAD 的 AP 與精確排序在本次注入設計較高。170 趟進入門檻稽核，仍漏掉多數注入。逐案保留正負方向，先核對油單、路線、怠速與維護資料。區間外記錄供輔助複核。殘差值及標記不轉算為可實現減碳量。

![Precision–Recall](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06G/figures/anomaly_precision_recall_curve.png)

[ROC](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06G/figures/anomaly_roc_curve.png) · [門檻](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06G/anomaly_threshold_analysis.csv) · [混淆矩陣](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06G/anomaly_confusion_matrix.csv) · [Precision@K](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06G/anomaly_precision_at_k.csv) · [Git 可檢視稽核樣本](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06G/anomaly_audit_sample.csv)
