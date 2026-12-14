# Stage 04 ｜ 組織溫室氣體盤查

**Organizational GHG Inventory**

哪些排放源主導組織小計？係數修訂如何影響判讀？

## 輸入與來源

[Scope](../../outputs/04/revision/SCOPE_RESULTS.csv) · [氣體](../../outputs/04/revision/ORGANIZATION_CATEGORY_GAS.csv) · [橋接](../../outputs/04/revision/LEGACY_TO_REVISED_RECONCILIATION.csv) · [月、站及車型](../../audit/validation/derived/siteP1.csv)

## 方法與正式成果

P1 單位為 tCO₂e。KERRY Scope 1／2／3 已知量為 38,037.717、21,594.882、14,635.531，合計 74,268.130。REP 為 3,956.676、291.675、2,446.852，合計 6,695.203。合計採未四捨五入值。KERRY 柴油 CO₂ 37,943.281，REP 自營道路燃燒 3,441.117。應先核對燃料用途及委外範圍，再拆解站點與車型。

直接燃燒用係數法，逸散依設備質量平衡，補充量不能一律當損失。CO₂、CH₄、N₂O 及冷媒依物種及資料可用性分列。AR5／AR6 僅對有質量之共同氣體池比較。KERRY 的非 CO₂ 燃料氣體用途不足，不能報零。P0 至 P1 小計增加包含補列購電及上游，不能解讀成營運變差。

![組織溫室氣體盤查 · 04-hotspots](../../docs/figures/04-hotspots.png)

## 重現與驗收

先依[環境指南](../../REPRODUCIBILITY_REPORT.md)安裝相依套件，在專案根目錄執行。

```sh
.venv/bin/python src/results.py scopes
.venv/bin/python -m tests.validate
```

三口徑的 Scope、來源及氣體池已對帳。PARTIAL。缺企業分表及逐設備證據，月站車型診斷限 REP。

[返回研究主頁](../../README.md) · [資料缺口](../../DATA_GAP_REGISTER.csv) · [原始指紋](../../SOURCE_PROVENANCE.csv)
