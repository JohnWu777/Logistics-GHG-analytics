# 2D 碳排放數位孿生

REP 以封存分段順序播放虛構路線。示意節點不表示 GPS、車輛實際定位與到達時間。一次重播限制為單趟及其適用運單。

Track A 的月度及據點視圖含場內燃燒、冷媒與用電。趟次動畫僅在終點出現道路燃燒及其上游的組織終值。Track B 從載貨分段、空返與場站分配累計。B1 取營運，B2／B3 含適用上游。單票空返按該票 tkm 分配，場站使用既有裝卸受益量分配。承攬與未核算項保留空值。C 模式使用 S0 與正式發布的年度情境，顯示活動、電力、Scope 與服務分子差異。

以同一 trip_id 和 vehicle_id 查封存的模擬實耗、時序點估計、預測區間與異常。若趟次未出現在封存測試集，模型結果保留缺值。車群按同車 ID 映射。查看一筆實際對帳例及對應入帳量。 [事件清冊](../outputs/stage07/review/digital_twin_event_manifest.csv) · [模型查詢實例](../outputs/stage07/review/model_trip_example.json) · [動畫操作](../outputs/stage07/review/screenshots/digital-twin-replay.png)
