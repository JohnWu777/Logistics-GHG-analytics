# 功能單位與核算方法

功能單位為 1 噸貨物實際承運 1 公里。TCE 由裝卸後載重固定的公路段界定，TOC 分自營／承攬與車型，HOC 採六個常溫站及其裝卸作業。共載運單可辨識，缺零擔或整車商業契約。年度零擔 PCR 分母、SFD、DAF 均須具備另行核定的基礎，詳 transport_distance_methodology.csv。

B1 含自營 TTW 道路直接燃燒、場站固定／非道路能源、購電與常溫空調逸散。B2 在 B1 上加入同量燃料 WTT 及電力供應上游含線損。運輸作業 TTO 與場站作業各自留痕；柴油 WTW 為 TTW 加 WTT。B3 再審查包材、保養、廢水與廢棄物。三者為巢狀專案口徑。企業原量缺服務歸屬。REP 場站負載中的充電以總表和充電子表拆出，無道路電動車工單，保留未分配。場站底載與變動耗能之共同權重取站月已完成裝卸量。

繼承 Stage 02 已核方法矩陣之 ISO 14067:2018 與 ISO 14083:2023 官方摘要、GLEC 3.3（2026-10）、台灣自願性核定標示規則及 PCR 22-009 v3.0。PCR 官網封存查詢列核准日 2022-06-30、無有效期限。專案未取得 ISO 授權全文；僅作部分 CFP 研究。官方係數用於合成活動時，活動分類仍為 SYNTHETIC，輸出為 DERIVED。來源及限制見 data/reference/stage02/methodology_reference_matrix.csv。

台灣運研所公路貨運手冊以車種及重量區分強度；本案額定載重無法直接對應車輛總重與空返涵蓋。英國 DESNZ 2025 貨運係數以英國車隊調查為基礎，無個別台灣承攬能源資料。F29 不放行。F15 與 F28b 依既有背景年繼承。F16 僅用於企業汽油上游的原清冊對帳。[運研所手冊](https://www.iot.gov.tw/uploads/asset/data/66198008367376304acd4ead/TDF002.pdf) · [DESNZ 方法](https://assets.publishing.service.gov.uk/media/6846b0870392ed9b784c0187/2025-GHG-CF-methodology-paper.pdf)

版本 `2025-030c4bf416c084aa4e53`。研究年度 2025，單位以表頭為準。
