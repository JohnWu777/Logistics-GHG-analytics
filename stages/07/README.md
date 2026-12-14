# Stage 07 ｜ 減碳情境與決策

**Decarbonization & Decision Analytics**

若優先整併趟次，再導入電動化，能源費與減碳結果如何變動？

## 輸入與來源

[參數](../../outputs/07/scenarios/SCENARIO_PARAMETER_REGISTRY.csv) · [減量](../../outputs/07/scenarios/SCENARIO_IMPACT_COMPARISON.csv) · [配對](../../outputs/07/risk/PAIRED_SCENARIO_COMPARISON.csv) · [企業情境](../../outputs/07/risk/KERRY_ENERGY_COST_SENSITIVITY.csv)

## 方法與正式成果

相對 S0，REP P1 組織中案 S1 燃油效率、S2 調度、S3 電動化、S4 節電、S5 冷媒的年減量依序為 214.871、139.509、−1.010、25.555、0.336 tCO₂e。柴油效率改善 0–10%，S6 電動化占比 0–20%，中案 0.85 kWh/km。先處理整併再套用剩餘活動量，S6 為 371.312、排除電動化的 S7 為 373.295。S8 循環需確認功能等效與流向，中高案 HOLD，避免排放獨立列示。

每組沿用 5,000 次 Monte Carlo。P1 參考價下 S6／S7 平均減量 368.324／375.273 t，年能源費平均節省 253.473／280.378 萬元。配對後 S7 同時較佳占 63.48%，有利價格下 S6 平均多省 6.359 萬元。機率只描述設計抽樣。敏感度最大為柴油效率。

KERRY 限購電 S4。節電率 0–10%、電價 1.75–7.03 元/kWh，每口徑 1,717 格。5% 節電對應 P1 1,332.140 t、P2 1,313.916 t。

![減碳情境與決策 · 07-scenarios](../../docs/figures/07-scenarios.png)

![減碳情境與決策 · 07-tornado](../../docs/figures/07-tornado.png)

![減碳情境與決策 · 07-risk](../../docs/figures/07-risk.png)

![減碳情境與決策 · heat](../../docs/figures/heat.png)

## 重現與驗收

先依[環境指南](../../REPRODUCIBILITY_REPORT.md)安裝相依套件，在專案根目錄執行。

```sh
.venv/bin/python src/results.py risk
.venv/bin/python -m tests.validate
```

60,000 筆聯合抽樣及 30,000 筆配對差核回。Gate D CONDITIONAL。缺契約電價、維運及資本支出，不能外推 ROI、企業機率或投資排名。

[返回研究主頁](../../README.md) · [資料缺口](../../DATA_GAP_REGISTER.csv) · [原始指紋](../../SOURCE_PROVENANCE.csv)
