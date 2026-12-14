# ANOMALY_DETECTION_REPORT ｜ T04-2025-v1 · 2026-12-13

IF 訓練情境重建，MAD 使用時序 M3 殘差，驗證集 98 百分位門檻 0.61328、19.68814。9,201 筆時序測試有 133 個注入。IF／MAD 的 Precision 17.88/20.59%，Recall 24.06/26.32%，F1 0.205/0.231，ROC-AUC 0.802/0.889，AP 0.137/0.195。誤報 147/135，漏報 101/98。前 25 筆命中 8/16，僅支持人工排序。anomaly_groups、anomaly_curve_points、anomaly_precision_at_k 與分層樣本保留方向及調查線索，禁止判定故障、舞弊或節油。
