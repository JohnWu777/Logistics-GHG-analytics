# Stage 06｜高階主管摘要

**正式分析驗收 PASS。** 2025 年嘉里大榮年度活動支持 73,929.737 tCO₂e 條件式部分重建。柴油燃燒與外購電力合占 80.04%。管理先從油品實耗及用途調節、站所電表與實載服務資料著手。企業範疇三、冷媒及同界服務分母仍有缺口。

獨立代表性案例 REP 全年 64,637 趟，56,874 趟自營柴油可供預測。120 輛有活動自營車的 PCA/K-means 選出三個群組。中程群占自營 B2 已分配排放約 66.2%，短程群可先查空返與電動化條件，長程群可先檢查低裝載班次與車型匹配。

時序模型選 M3，留出 MAE 0.955 L，改善車型里程基準 46.3%。未見車輛選 M0。90% 名目油耗區間於時序留出集覆蓋 91.89%，平均寬度 8.18 L。Residual MAD 在模擬注入評估達 ROC-AUC 0.889、AP 0.195。模型成效及分群適用於代表性資料。

Gate A、B、C 維持 CONDITIONAL，Gate D 保留分析及 ML 證據，完整驗收需 Stage 07 情境與 Dashboard。Stage 07 僅建立候選條件，仍需另行授權。

[模型比較](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06E/model_comparison.csv) · [情境參數候選](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06H/scenario_parameter_candidates.csv) · [正式驗收](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06I/validation_summary.json)
