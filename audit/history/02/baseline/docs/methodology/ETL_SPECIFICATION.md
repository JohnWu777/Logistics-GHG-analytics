# 輕量 ETL 與欄位映射

Stage 03 逐月串流 UTF-8 CSV，先計算輸入 SHA、大小與表頭，按版本建立 staging。保留台灣日曆／時區，數值解析保留來源字串及單位。顯式宣告型態讀入 DuckDB；通過約束後可輸出按案例／年月分割的 Parquet，營運明細與 BENCHMARK 分區。M1 8GB 建議單程序、一次一個月，DuckDB 使用有限記憶體及暫存目錄。Stage 02 無需安裝 DuckDB。

| 來源與條件 | 目標欄位與轉換 | 對帳 |
|---|---|---|
| source_registry | source_id、title_version→title、official_url→uri、locator、sha256、redistribution→rights、retrieved_Taipei→retrieved_at | 原表保留；新增版本使用新鍵；假設來源用 DESIGN |
| official_benchmark | reported_value 保留字串、unit 原樣、period 取 inventory_period_or_event、boundary_id 連披露版 | 保留48筆與多版本，不入活動 |
| emission_factors_validated | value 轉數值或 NULL、版本、分子分母、生命週期與條件 | 用 factor_id 定位單一版，BLOCKED 禁用 |
| public_activity_data | observation_id、raw_value=reported_value、raw_unit=original_unit；依 metric 正規化年度活動視圖 | 原量保留在 Stage 01 表；缺表號、設備或日期時不製造假憑單 |
| 車籍、資產及合約 | 案例＋版本車／站／機具鍵，記有效期和控制權 | 受控與承攬分離，未知待補 |
| 油卡／機具油槽／電費單 | fuel_records.litres、electricity_records.kwh；kg 油需密度、MWh×1000 | 購入＋期初−期末−轉出＝耗用；總分表調節 |
| 派車單、託運單、裝卸掃描 | trips、shipments、trip_segments、trip_shipments；kg÷1000→t，m÷1000→km | 每段實載與容量、票重、連續站對及時序 |
| 維修秤重／冷媒回收單 | 站×物種×期間餘額與單筆 material_movements | 依內部／跨界分錄封帳 |
| 廢棄物聯單、包材採購、承運商 | scope3_activities.quantity、unit、factor_id、ticket | 路段或處理廠配對；數量與金額分流 |
| 派生結果 | case_id、活動鍵、formula_id、factor_id、gwp_id、scenario、kgco2e | 檢查輸入 lineage，禁止跨軌相加 |

穩定鍵加來源版本做冪等載入。先暫存、做主外鍵與業務唯一性／日期／數量檢查，失敗行寫隔離表後保留原檔與錯誤碼。整批需待對帳與有效版本核對完成才在交易中發行快照。重跑同一 SHA 應得到同一鍵集合；新證據生新快照，避免覆蓋原始版本。
