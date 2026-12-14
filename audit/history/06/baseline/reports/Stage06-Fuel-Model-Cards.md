# Stage 06E｜模型卡

使用對象為獨立代表性 REP-TW-25 的自營柴油道路任務。介面接受已核定的 10 個發車前欄位並回傳 L，負值以零為下限。車型基準對未見車型退回訓練車隊總率。其他模型使用訓練集擬合 imputer、StandardScaler 和 one-hot，未知類別可轉換。資料附帶年份、案例與來源，車輛僅作切分與稽核。

| 模型 | 運用方式與限制 |
| --- | --- |
| M0 車型里程基準 | 固定車型平均率，先用於未見車輛。路線、裝載、車齡及異常使個別趟次產生偏差。 |
| M1 MLR | 用於檢查標準化係數方向。加法規格無法完整重現依車型而異的里程油耗斜率。 |
| M2 Ridge | 以驗證 MAE 選正則化強度，適合檢視係數穩定性。 |
| M3 Random Forest | 可捕捉車型、里程及計畫負載的交互作用，選為時序模型。訓練外車組的誤差另見留出結果。 |
| M4 XGBoost | CPU hist、淺樹及驗證集 early stopping。需以已驗證的 libomp 程序環境載入。 |

Joblib 僅由信任的本機快照載入。模型用途為燃料規劃與技術展示。真實企業部署須先有逐趟可信標籤、資料漂移監測、同車時序與未見車輛驗證。

[registry 與模型雜湊](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06E/model_registry.csv) · [驗證及測試指標](../outputs/stage06/snapshots/2025-e931b852fdcabb46d332/06E/model_metrics.csv)
