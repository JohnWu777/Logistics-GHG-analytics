# DATA_CONTRACT ｜ T04-2025-v1 · 2026-12-13

UTF-8 CSV 空白與 JSON null 表示不可用，不補零。維持 task03/dashboard_data_contract.md、dashboard_metric_registry.csv 及各原始狀態。新增營運與 ML 資料預設 REP-TW-25、2025、合成衍生，carbon_hotspots 依各列案例及體系。period 是 YYYY-MM，ML month 是 1–12。原始 source_version 與模型版獨立。
同粒度互斥列才能加總。車輛數須去重。load_rate=Σtkm/Σcapacity_tkm，empty_rate=Σempty_km/Σkm，l_100km=100Σlitres/Σkm，km_per_l=Σkm/Σlitres。工程強度=Σroad_wtw_kg/Σtkm。分群 share 分母只含自營。org_road_kg 含組織道路直接與上游，direct_kg 只限自營直接。service_kg 是 ISO14083 貨件道路與場站分配總和。禁止與道路物理量相加。PCR 強度僅取年度 cfp_annual。依 metric_registry 與檔名限定母體。
模型誤差以 L/趟，bias=預測−實耗，residual 方向相反。比率 0–1，pct 為百分點。PC 分數與載荷無單位。direction 是殘差正負號。測試樣本點預測每模型每切分 60，區間每用途切分 160，稽核每方法每真假旗標交叉 20，種子 20261213。樣本不代表整體分布。
