# Figma Make 資料移交｜T03-2025-v1

交付日期 2026-12-12。私人分支 task-03-service-carbon-accounting。以 releases/task03/RELEASE.json 的版本與清冊摘要定位本批資料。下載同版 Dashboard ZIP 直接匯入，入口 dataset_index.json，先檢查 dashboard_manifest.csv。無需私人 GitHub 權限，禁止將權杖寫入前端。這是資料包，未建立畫面或串接。

| 資訊模組 | 入口及粒度 | 使用方式 |
|---|---|---|
| Executive | accounting_framework_summary、hotspots、case_registry | 先選案例及框架，年度小計用 known_t，來源占比按已核算分子重算。兩案例不合計 |
| Organization | ghg_inventory_*、ghg_month_site_pool、ghg_gas_gwp_comparison | REP 月×場站×範疇×來源×氣體可交叉。車型是另張邊際表。KERRY 只有年量、官方比較與拒算。天然氣真零不擴大至全企業 |
| Transport | transport_chain_annual、transport_toc_summary、transport_hoc_summary、transport_monthly、shipment_chain_sample | 實際模擬公里。實體月排放與按全年類別強度分配的月份分開。僅抽 48 票，chain_kg 每票一次，依 sequence_no 排序 |
| Service CFP | cfp_annual、cfp_functional_units、cfp_lifecycle_stages、cfp_month_site、各物料及用水 summary | 年度零擔部分足跡，月站別僅分子。Sankey 用 waste_flow_sankey 的 kg 連線，流程樹與堆疊用同一張流程事實表 |
| Fleet | transport_fleet_cross、fleet_register | 月×站×車×路線×承運。僅道路物理池。車型、站點與路線多選後加總分子分母。Task 04 可由 vehicle_id 和月份回接，趟別需本機 trip_id，不含模型預測 |
| Simulator inputs | scenario_baseline_inputs、scenario_parameter_registry、emission_factor_registry | 只有基準及設計參數。未來情境由共用後端另版核算，前端不自行估算減量 |
| Audit | data_quality_summary、data_gap_register、uncalculated_sources、framework_reconciliation、source_registry、formula_registry | 顯示缺項、版本、條件及限制。Gate 與列狀態分開 |

所有 REP 顯示「代表性模擬」。KERRY 組織只顯示公開年量與部分研究重建。服務切換企業時顯示「缺少服務母體，拒算」，不得套入 REP 強度。沒有地址座標或即時車隊。完整本機模式另見同版 private/，不提供遠端逐票查詢。
