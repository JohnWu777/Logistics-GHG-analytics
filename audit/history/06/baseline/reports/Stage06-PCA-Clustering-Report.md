# Stage 06D｜車輛年度 PCA 與分群

使用 120 輛有營運資料的自營車。4 輛登錄自營車在資料中無全年營運趟次。特徵標準化後保留六項營運指標。停靠次數以實際行程的區段抵達次數近似，包含返站。油耗效率保留一種尺度，碳強度及排放量供分群後比較。

PC1 和 PC2 分別解釋 73.37%、14.34%，合計 87.70%。保留二維以對照 broken-stick 參考及雙軸營運解讀。K=2–8 分別在原始標準化與 PCA 空間評估。評分比較皆使用共同標準化空間的 silhouette，加上重抽與奇偶月 ARI，並要求最小群組規模。選出 PCA 空間 K=3。共同空間 silhouette 為 0.638，80% 車輛重抽 ARI 為 1.000，117 輛奇偶月皆有活動車的 ARI 為 1.000。

| 群組 | 車數 | km／趟 | 裝載率 | 空車率 | L／100 km | B2 kgCO₂e／tkm | B2 占比 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 55 | 69.0 | 50.3% | 14.7% | 14.56 | 0.620 | 28.5% |
| 2 | 46 | 167.3 | 36.9% | 8.6% | 23.04 | 0.419 | 66.2% |
| 3 | 19 | 275.2 | 19.2% | 9.9% | 33.90 | 0.543 | 5.3% |

群 1 先試回程集貨及短程電動化的班次、配電與續航條件。群 2 優先核對同路線車型匹配及實耗改善，涵蓋最大 B2 排放份額。群 3 先查過大車型及可整併班次。群組差異含車型與路網設計，應在真實同車型同路線資料再驗證。

![PCA biplot](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06D/figures/pca_biplot.png)

[解釋變異](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06D/pca_explained_variance.csv) · [負荷矩陣](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06D/pca_loadings.csv) · [比較與穩定性](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06D/clustering_evaluation.csv) · [群組車型與 B1–B3](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06D/cluster_profiles.csv)
