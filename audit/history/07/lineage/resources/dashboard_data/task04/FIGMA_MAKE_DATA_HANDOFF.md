# FIGMA_MAKE_DATA_HANDOFF ｜ T04-2025-v1 · 2026-12-13

從 dataset_index.json 讀入。tce_month_category 按月份及作業類別拆分，activity 只在同 unit 加總。gwp_recast_scope 僅含可重表徵氣體，禁止替換年度小計。task03/ 是原版三體系完整資料及獨立字典，保留當時的交接狀態。新版 Fleet 使用 fleet_cross_filter_data 作月／場站／車型／控制／路線彙總，車輛下鑽用 task03/transport_fleet_cross 依 vehicle_id 關聯 cluster_assignments。兩表不得直接多對多相乘。
分群圖取 pca_scores 及 pca_loadings。散布、箱型及預測比較取固定樣本，正式誤差看全母體 model_metrics 與 model_error_groups。ROC 的 x/y 是 FPR/TPR，PR 是 Recall/Precision。區間取 prediction_interval_sample。稽核取 anomaly_audit_sample，按方法分層，勿由樣本推盛行率。
註明「2025 REP 合成歷史重播」。關閉可編輯、即時推論及缺分母強度。禁止載入模型或把樣本當 API。KERRY 只顯示原有可核年度值。詳見 MODEL_* 及 DATA_CONTRACT。無前端實作。
