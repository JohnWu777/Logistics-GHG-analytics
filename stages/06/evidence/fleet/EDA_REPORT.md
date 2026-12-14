# EDA_REPORT ｜ T04-2025-v1 · 2026-12-13

三份原清冊逐一按案例、排放源及體系加總，核對 dashboard_data/task03/accounting_framework_summary.csv。REP 的 ISO14064_1、ISO14083、ISO14067 分別為 6,199.489、5,788.833、6,169.010 tCO₂e，皆 PARTIAL，禁止跨體系加總。carbon_hotspots 的自營道路燃燒 3,441.117 t，分占 55.51%、59.44%、55.78%。
REP Scope 1/2/3 為 3,956.676、286.752、1,956.061 t。Scope 3 之類別 3 與 4 為 586.886、1,369.175 t。12 月組織排放最高 586.811 t。氣體質量及 GWP 依 ghg_gas_gwp_comparison，gwp_recast_scope 限可重表徵氣體。REP 組織、鏈、CFP 可比部分改採 AR6 分別增加 3.947、3.937、3.941 t，不重乘內含 CO₂e。
KERRY 年度組織可核小計 47,625.330 t，柴油占 79.67%。同案控制範圍、冷媒、用油及電價證據不足，官方比較 NOT COMPARABLE。服務拒算，未拆月、站或車。缺口見 data_gap_register、uncalculated_sources、quality_uncertainty。
核算分解沿用 task03/ 的 ghg_inventory_*、transport_physical_monthly、transport_monthly、cfp_month_site 及 cfp_process_summary。包材、棧板、保養、水、廢水、廢棄物流量分見 packaging_material_summary、pallet_reuse_summary、maintenance_material_summary、water_wastewater_summary、waste_material_summary 及 waste_treatment_summary。未核算量不得解讀為零。
