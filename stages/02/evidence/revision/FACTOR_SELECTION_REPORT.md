# FACTOR SELECTION REPORT · T05.1-2025-v1

2026-12-13　｜　2025 台灣研究　｜　基礎 50e53968a688　｜　CONDITIONAL

## 選用決策
先問同廠、同服務、同單位及是否已涵蓋運送與能源。L1 供應商、L2 台灣官方、L3 國內 LCA／EPD、L4 國際官方、L5 文獻、L6 研究界限、L7 無證。分級為內控。候選篩選按官方資料列順序編碼，首行為表頭，Unicode 正規化後比名稱與數值，未將同名年度平均。台灣 28176 兩份封存僅代表取得的分頁。188 個候選列含排除項。詳細決策依 EMISSION_FACTOR_REGISTER，來源取得失敗不代表有文件，見 access 欄。
## 電力
[113 原公告](https://www.moeaea.gov.tw/ecw/populace/content/wHandMenuFile.ashx?file_id=16728) 與 [環境部鏡像](https://ghgregistry.moenv.gov.tw/Upload/News3/00003245_001.pdf) p1 支持 F14。 [114 公告](https://www.moeaea.gov.tw/ecw/populace/content/wHandMenuFile.ashx?file_id=17083) p1 區分 0.466 產業、0.471 住宅及 0.467 公用售電管理平均。能源署直連本機回傳阻擋頁，已用環境部 PDF 與既有 GRID.pdf 核對。分子均扣除線損承擔量。HIST-CFP-2 第114列（2022 背景、2025 公告）列為 ISO 類別 4.2、GHG 類別 3，TPEX p23 示範購入電力上游含線損。因此條件採 F28b 作生成燃料上游及線損整體代理，不再加線損率、F28 或 0.6058 全電力足跡。發電與上游年份不同，無法拆出各自線損，也不以跨年差額推定線損。
[環氣排字第1129110182號函](https://oaout.moenv.gov.tw/Law/ExecutiveData.aspx?id=5261&type=2) 說明三限當年係數尚未公告等情形。FAQ p8 Q6–8 補充指定事業、115/6/2 前完成上傳及查驗的既有結果，以及非公用供電條件。P1 採前一年純屬研究。REP 模擬低壓，KERRY 未核定逐戶契約。P2 只換生成係數。兩案均不主張法定適用。LABEL 第3至5條涉及申請及查驗，不能以研究分母申請認證。
## 技術相容性
UK25 Material use 第8–13列以生產至銷售點含運送為界。U37–40 採含成形或相應木料，U41 限礦物基液壓油，未另包入採購貨運。UK25 Water treatment D17 對應接管排水，供水用 T36。國外使用技術與企業現況未匹配，保留地域與時間代理限制。Waste disposal 第11–12列顯示回收與能量回收只列運送，掩埋已含運送，不再疊加。
F02/03 限已知道路，F05/06、F16 在 KERRY 只列全車用假設。FUEL_SCREEN 記錄額外 CH₄、N₂O 和上游，未進清冊。F22–27 假設值僅測例。F29 的 0.131 缺能源邊界，即使有 1,477,768.044 委外 tkm 也拒算替代，保留 172,737.190 L 柴油法。F30 苗栗廠、F31 面積、F32 掩埋仍 HOLD。F28、F11–13 排除於現行版本。熱值 F17/18、AR5 CO₂ 1、CH₄ 28、N₂O 265、HFC-134a 1300 各換算一次。CO₂e 已嵌入的因子不再乘 GWP。
## 新增與恢復
| factor_id | name | rate | unit | locator | decision |
| --- | --- | --- | --- | --- | --- |
| F28b | 電力間接碳足跡 | 0.110800 | kgCO2e/kWh | HIST-CFP-2 row 114 電力間接碳足跡(2022) | CONDITIONAL_PROXY |
| G134 | HFC-134a | 1,300.000000 | kgCO2e/kg | AR5 HFC-134a, GWP100 p2 | APPROVED_RESEARCH |
| U37 | Plastics: LDPE and LLDPE (incl. forming) | 2.965078 | kgCO2e/kg | Material use!D76 | CONDITIONAL_PROXY |
| U38 | Plastics: PP (incl. forming) | 2.577572 | kgCO2e/kg | Material use!D78 | CONDITIONAL_PROXY |
| U39 | Wood | 0.269504 | kgCO2e/kg | Material use!D34 | CONDITIONAL_PROXY |
| U40 | Plastics: average plastic film | 2.916505 | kgCO2e/kg | Material use!D73 | CONDITIONAL_PROXY |
| U41 | Mineral oil | 1.401000 | kgCO2e/kg | Material use!D31 | CONDITIONAL_PROXY |
| U42 | Tyres | 3.335572 | kgCO2e/kg | Material use!D33 | SCENARIO_ONLY |
| U43 | Water treatment | 0.170880 | kgCO2e/m3 | Water treatment!D17 | CONDITIONAL_PROXY |
| U44 | Plastics: LDPE and LLDPE (incl. forming) | 1.097901 | kgCO2e/kg | Material use!G76 | SCENARIO_ONLY |
| U45 | Plastics: PP (incl. forming) | 1.312572 | kgCO2e/kg | Material use!G78 | SCENARIO_ONLY |
| U46 | Plastics: HDPE (incl. forming) | 3.095155 | kgCO2e/kg | Material use!D75 | SCENARIO_ONLY |
| U47 | Paper and board: board | 1.199725 | kgCO2e/kg | Material use!D85 | SCENARIO_ONLY |
| U48 | Plastics: PS (incl. forming) | 4.376804 | kgCO2e/kg | Material use!D79 | SCENARIO_ONLY |
| I49 | 焚化塑膠化石 CO₂ | 2.750000 | kgCO2/kg | PDF 6,18–19 7.4.1.1, 7.4.2 | CONDITIONAL_PROXY |
| I50 | 連續階梯爐 N₂O | 0.012455 | kgCO2e/kg | PDF 18–19 表7.4.1 | CONDITIONAL_PROXY |
| L51 | 修復與再製 | 0.355000 | kgCO2e/repair | p1,6 US survey | SCENARIO_ONLY |

本版為電力與缺口增量修訂。依據 SOURCE_REGISTRY、PARENT_AUDIT 與同版清冊；不作查驗或標示聲明。
