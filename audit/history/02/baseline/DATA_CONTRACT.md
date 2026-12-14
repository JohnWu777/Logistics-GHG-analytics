# Stage 01 資料契約

## Task 05.3 · 2026-12-13

[年度減碳與能源費](releases/task053/2025-v1/README.md) · [報告](releases/task053/2025-v1/CARBON_COST_RISK_REPORT.md) · [發布索引](releases/task053/RELEASE.json)

T05.3-2025-v1 延續 08d1e18c07c0，研究 CONDITIONAL。逐次鍵為 case_id、profile、scenario、price_case、draw_id。共用碳減量不按體系複製。新發布版與 T05.2 情境架構版本分開，零、負分母及未知禁止換算每噸效益。

---

## Task 05.2 · 2026-12-13

[Task 05.2](releases/task052/2025-v1/README.md) · [驗收](releases/task052/2025-v1/TASK05_2_VALIDATION_REPORT.md) · [版本索引](releases/task052/RELEASE.json)

2026-12-13 更新至 T05.2-2025-v1，基於 c6fdedd75b93，整體 CONDITIONAL。KERRY 僅開放 ISO14064_1 年度購電 S4 假設，P1 中案 1,332.140 tCO₂e。REP S6 含電動化，S7 不含，S8 循環獨立。原 Gate 不變，Task 06 未啟動。

新情境結果鍵為 scenario_schema_version、case_id、profile、accounting_framework、canonical_scenario_id、level。活動及成本不帶體系，抽樣不帶 level。滑桿鍵用 saving_rate 取代 level。歷史代碼只可經版本映射一次。HOLD 與空值不得補零。

---

CSV 採 UTF-8 BOM 與標題列，第一列為欄名。頁碼預設 PDF 實體頁，自 1 起算；網站則記錄證書編號、公司代號、資料表列或章節。空字串代表未提供或該欄不適用，實際零值須有原文依據。報告公布月、核准日、下載日與盤查年度分欄或在期別中明示。

| 表 | 識別鍵 | 使用方式 |
|---|---|---|
| source_registry | source_id | 文件或查詢快照、官方網址、版本、發布及擷取時間、頁碼、邊界、權利註記、原始回應位元組與 SHA-256。動態入口的 URL 可能指向查詢表單或資料集，格式欄指明雜湊對象。 |
| public_activity_data | observation_id | company、activity_year、metric、reported_value、original_unit 是公布原量。每筆可連 source_id／pdf_page。年度、約數、變動量、實物、金額及筆數必須按 qualification 分讀。「主列」及「歷史對照」不可合計。 |
| data_availability_matrix | company + year + metric | 每個公司年度有相同 28 項，以 selected=Y 篩選當期；status 判斷能否取得，use_path 說明後續可如何使用。參照碼以豎線分隔。 |
| missing_data_register | gap_id | metric_ids 以分號分隔；所列內部單據為索取項目，未假定外部存在同名公開文件。 |
| official_benchmark | benchmark_id | 公司與官方公布結果；核准事件年與底層活動年度分讀。所有列類型 BENCHMARK。comparability 僅針對選案；CONDITIONAL 代表需同期間、邊界、氣體、GWP、能源來源與分配，且具可比活動覆蓋率。 |
| emission_factors | factor_id | 每列載明版本、氣體、分母、地區、生命週期及 GWP 處理。含物理轉換參數；燃燒係數為 kg 氣體/TJ，用電及上游係數已含 CO₂e。 |

**可取得性。** AVAILABLE 為已取得且核對該列定義之資料；PARTIAL 為僅部分粒度或欄位；UNVERIFIED 為目標年度或文件無法證實；MISSING 為本次檢索未取得所需資料；NOT APPLICABLE 須有明確不適用或未使用之依據。未找到資料不等於企業沒有該活動。

**使用路徑。** DIRECT_ANNUAL 為能直接使用之年度活動量，DIRECT_PART 須核對覆蓋或分類。NO_ACTIVITY 限明示能源項目。METHOD 為規則或係數。DESCRIPTIVE 與 BENCHMARK_ONLY 限敘述或比較。ESTIMATE_IF_ANCHORED 須先有獨立代理量；SYNTHETIC_DEMO 僅在真實明細持續缺乏時進行代表性示範；HOLD 暫緩計量。

**資料類型。** OBSERVED 指公開活動數據；DERIVED 指由公開輸入可重現推導；ESTIMATED 指使用代理量或假設；SYNTHETIC 指生成紀錄；BENCHMARK 指已公布排放結果。係數、熱值及適用規則為參考資料。純單位換算的官方結果仍保留 BENCHMARK 身份。所有已交付活動列屬 OBSERVED，無模擬或推估交易列。

**品質限制。** 計算與比較時不得把金額強度當運量、件數當噸、全組織能源當常溫服務能源、查證年度當盤查年度或將不同方法結果相加。柴油、汽油採低位熱值；不得以公斤氣體係數再與已含GWP的係數疊加。資料的重列與排放基準衝突保留不同版本，不得覆寫。

## Stage 02 版次

[十二核心與六輔助表](docs/data/TABLE_SCHEMA.md)及[欄位字典](data/reference/stage02/data_dictionary.csv)定義操作層。舊版六張來源表唯讀保存；原值、計量因子與結果分欄。複合外鍵包含案例；BENCHMARK 不作活動輸入。交叉映射及粒度規則見 [ETL 規格](docs/methodology/ETL_SPECIFICATION.md)。

## Stage 03 實體交付

18 張邏輯表採用 [Stage 02 DDL](docs/data/stage02_schema.sql)。CSV 暫存以 UTF-8、標頭列及 `\N` 表示空值，原始字串、原單位及憑證鍵予以保留。段長以 m、貨重及在車重以 kg 作為原始輸入，標準化為 km／t。間接活動質量以 t 匯出。年月分區以臺北時間判定，帳期及事件保留日期與時區。模擬輸入來源為 REP-DESIGN-V1，版本、參數與指紋在快照台帳。

`annual/public_activity_annual` 保留全部原始跨年摘錄。OBSERVED 為可對應標準量之有值年度資料。ACTUAL_ZERO 有明示證據。UNKNOWN 指未揭露數值。NOT_APPLICABLE 指不適用於此標準化活動視圖，原值可供其他用途。缺少企業交易憑證的平台項目為 MISSING，索件及用途限制沿用缺口台帳。企業趟次、車籍與帳單待取得。

`trip_segments` 與 `segment_operations` 以 case_id＋segment_id 連結，後者包含時間、實載、空段、tkm 與實耗。shipment_events 記錄每票起訖裝卸，dispatch_plan 記錄派車時可取得的輸入。segment_operations 的燃料為實績目標資料，audit/anomaly_truth 僅供異常評估，audit/vehicle_design 為生成器內部參數。空車的空返燃料保留在同趟。results 在 schema_only 提供空表結構。

## Stage 04 排放結果擴充

快照中的 emission_inventory.parquet 沿用 results 的非負 kgco2e、案例、來源、公式、因子、氣體、情境與生命週期唯一鍵。以 case_id + activity_key + scenario + stage + gas 查一筆；result_id 含相同識別元素。原始與結果分類分列 activity_class／data_class。新增 quantity／unit、raw_value／raw_unit、gas_kg、tco2e、GWP_version、parameter_ids、factor_version、calculation_run_id、排放池與資產／活動關聯。kgco2e、tco2e 可以在單一案例及方案內依共同單位彙總；同活動 quantity 會在逐氣體結果重複，活動覆蓋應先去重。整合因子的 gas_kg 留空。冷媒 Q05 的原始盤存與流向由 balance_id 及站月封帳表追溯。

月份與資產欄位依實際粒度保存。電力總表已有子表用途，未從已計入總表的充電另建排放。版本化 F28b 與 AR5-CH4-generic-TW 由本次 registry 定義。未核算、拒算及不適用活動屬 uncalculated_sources；ACTUAL_ZERO 只用於有零活動證據者。聚合需保留組織範圍，氣體表的天然氣零值只對應該披露活動。年度與場站、車型等視圖是同一清冊的不同切面。

## Stage 05 服務結果

以 Stage 03 CURRENT 的 case_id 與業務鍵連結。只允許單向衍生。正式年度產品由 Stage 05 CURRENT 定位。代表性活動標為 SYNTHETIC，衍生排放標為 DERIVED。segment_id／trip_id／shipment_id 分別為三張明細的案例內唯一鍵。shipment_segment_allocation 以 case_id、shipment_id、segment_id 唯一識別裝卸後仍在車的運單。詳 docs/data/DATA_DICTIONARY.md。

跨軌對帳以 case_id、activity_year、boundary_id、scenario、activity_key 與版本識別；同活動之不同氣體先按源鍵合計。所有 kg 欄為 kgCO₂e，actual_tkm 為實際行駛實載噸公里。核算使用雙精度且不預先四捨五入。各層獨立守恆，未知為空值。企業無服務分母；企業對帳中可分配金額為零僅指已歸票金額。Stage 06 依 dispatch_plan 連接相同 case_id、trip_id；未履行需求及承攬未知燃料不作實耗標籤。


## Stage 06 分析資料

2025 年分析綁定 Stage 03–05 的驗收版本。KERRY-TW-25 年度 OBSERVED 活動、ESTIMATED／DERIVED 結果、官方 BENCHMARK 與 REP-TW-25 SYNTHETIC 活動維持獨立。歷史 Stage 05 驗證沿用基礎提交的契約指紋。

REP 油耗預測以 `case_id + trip_id` 唯一，標籤為自營已履行柴油道路耗用 L。預測時點為派車後、發車前。實際耗用、運行、排放及注入真值隔離。車輛鍵只供資料切分與稽核。計畫貨重／車籍載重容量為趟次需求代理，可超過 1，實載重量裝載率另以同界 tkm／容量公里計算。服務 B1、B2、B3 按各自同界分子與 tkm 除算，承攬、企業服務及待核算排放保持缺值。

[Stage 06 欄位、來源及粒度](docs/data/Stage06-Feature-Dictionary.md) · [正式版本索引](outputs/stage06/CURRENT.json)

## Stage 07｜減碳情境及追溯

`outputs/stage07/CURRENT.json` 綁定 2025 已驗證原活動、組織、服務、ML 版本及分析清冊 SHA-256。正式全年快照留本機，`outputs/stage07/review/` 提供年度衍生數值、去識別的容量候選統計及測試證據。完整模式由歷史 CURRENT 定位明細。展示模式可依彙總活動驅動同一重算函式，且停用逐票與模型功能。

情境主鍵為 `case_id, activity_year, scenario_id, level, baseline_id`；試算另保存完整參數向量。排放元件以 `pool, activity_id, gas, formula_id` 拆分，同一活動量在不同氣體元件只計一次。共同柴油池需辨識道路 L 與場內 L；新 EV 購電與既有場站總表分開。B1–B3 各自連同 Scope、分配外量與殘差核對，禁止跨軌加總。未核算資料保持 NULL。情境值標 SCENARIO，模型結果標 MODEL_PREDICTION。S7 的包材投入與廢物出流分列，循環包材當量無法代替堆疊實體存量，擴充基準新增排放保留缺值直至證據放行。

## Task 01 v1.0 · 2026-12-12

現行方法採 methodology/task01/schema.sql 與 DATA_DICTIONARY.csv。活動只存一次；延伸欄位按 TASK02_DATA_REQUIREMENTS.csv 以既有鍵增量連接。每個結果必有獨立核算體系、標準版本、研究邊界、資料品質、核算狀態、符合性與公式／因子血緣。CALCULATED 已核算；PARTIAL 部分；NOT_CALCULATED 缺必要條件；UNALLOCATED 已知池未分配；EXCLUDED 已知界外；NOT_APPLICABLE 有理由不適用；UNKNOWN 量未知；PROVEN_ZERO 有證據真零。缺項保留 NULL。Gate 屬研究版本決策，另見驗收報告。

## Task 05.1 · 2026-12-13

增量讀取見 releases/task051/2025-v1/README.md。profile、case_id、accounting_framework 共同分隔，歷史值不覆蓋。
