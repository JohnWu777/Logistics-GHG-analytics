# Stage 06F｜油耗模型解釋

用時序驗證集 8,987 趟重複 5 次置換，以 MAE 增量量測已選 M3 的輸入依賴。

| 特徵 | 置換後 MAE 增量 L | 標準差 L |
| --- | --- | --- |
| planned_km | 20.159 | 0.046 |
| vehicle_type | 4.594 | 0.058 |
| age_years | 0.895 | 0.006 |
| planned_order_t | 0.203 | 0.007 |
| planned_route | 0.200 | 0.003 |

MLR 與 Ridge 提供標準化連續特徵和參考水準的 one-hot 係數。訓練數值設計的條件數為 2.458。計畫公里、路線與車籍條件影響油耗且受模擬規則限制。逐欄置換可能破壞原有相關關係，數值用於理解模型依賴。

PDP 限於驗證中出現最多的路線與車型配對。該分層有 789 趟，穩定支持欄位為 age_years。行程公里、停靠或欄位相依組合若缺乏區間內的變異，保留排除理由。PDP 展示固定其他輸入時的模型反應，措施證據仍須來自同界試驗。

[係數](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06F/regression_coefficients.csv) · [VIF](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06F/collinearity_diagnostics.csv) · [重要性](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06F/feature_importance.csv) · [PDP 原始點](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06F/partial_dependence_data.csv)
