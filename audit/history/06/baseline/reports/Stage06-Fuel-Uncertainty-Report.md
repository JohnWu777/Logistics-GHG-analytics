# Stage 06F｜油耗分位數及區間

三個 HistGradientBoostingRegressor 使用相同的發車前資料契約與時序分割，分別估計 P05、P50、P95。P50 是條件中位數。原始分位數保留，物理下限為零並逐趟單調重排。驗證集覆蓋 91.74%，依已鎖定的單側外擴規則核得外擴 0.000 L。

時序測試名目 90% 區間，原始覆蓋為 91.23%，原始交叉 4.30%。重排與下限修正後覆蓋 **91.89%**，平均寬 8.181 L，低於下界 3.65%、高於上界 4.46%。P05／P50／P95 修正後 Pinball Loss 分別為 0.278／0.594／0.226 L。

站所或車型用量調度應先檢查各車型和路線的覆蓋與小樣本。Stage 07 年度不確定性重算需分開處理同車／同日的預測誤差相關性、活動量及係數，逐趟區間不可直接加總。

![時序測試區間](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06F/figures/prediction_intervals.png)

[分組區間指標](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06F/prediction_interval_metrics.csv) · [校準鎖定](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06F/interval_calibration.json)
