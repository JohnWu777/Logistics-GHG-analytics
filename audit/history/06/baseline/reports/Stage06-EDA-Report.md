# Stage 06C｜REP 代表性營運 EDA

車籍登錄 124 輛自營及 36 輛承攬，全年活動車為 120 輛自營與 35 輛承攬。607,522 張已履行運單與 512 張未履行運單構成需求母體，履行率 99.916%。

| 承運 | 趟次 | 車公里 | 實載公里 | 空車公里 | 實載 tkm | 貨重 t | 裝載率 | 空車率 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 自營 | 56,874 | 6,251,588.6 | 5,565,409.0 | 686,179.5 | 11,014,819.6 | 167,099.6 | 37.44% | 10.98% |
| 承攬 | 7,763 | 839,944.0 | 745,739.8 | 94,204.2 | 1,477,768.0 | 22,757.5 | 36.63% | 11.22% |

自營效率為 20.23 L／100 km、4.943 km／L。裝載率用總 tkm 除以總載重容量公里，空車率用總空車公里除以總車公里。以自營趟次做描述時，重量裝載率與 L／100 km 的 Pearson r 為 -0.099、Spearman r 為 -0.013。同車趟次相關且資料為模擬，係數供營運分層檢查。

組織排放已核算 5,285.370 tCO₂e。服務各邊界如下，承攬分子維持缺值，空返依 Stage 05 同任務受益分配。

| 邊界 | 已分配 tCO₂e | kgCO₂e／實載 tkm |
| --- | --- | --- |
| B1 | 4,133.867 | 0.375301 |
| B2 | 5,150.374 | 0.467586 |
| B3 | 5,150.374 | 0.467586 |

場站總／分表、冷媒物料流、廢棄物及包材活動另列。充電欠車輛受益鍵。焚化與包材的匹配係數仍待補。

![月度趟次](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06C/figures/monthly_trips.png)

[月度 KPI](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06C/monthly_operational_kpis.csv) · [車型](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06C/vehicle_type_analysis.csv) · [車齡](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06C/vehicle_age_analysis.csv) · [路線](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06C/route_analysis.csv) · [場站](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06C/facility_emission_analysis.csv) · [相關矩陣](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06C/correlation_matrix.csv)
