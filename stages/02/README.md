# Stage 02 ｜ 研究方法與系統邊界

**Research Methodology & System Boundaries**

同一公升柴油如何支援三個研究問題，又能避免重複計入？

## 輸入與來源

[方法](evidence/methods/RESEARCH_METHODOLOGY.md) · [標準登錄](../../outputs/02/methods/STANDARDS_REGISTER.csv) · [公式](../../outputs/05/transport/FORMULA_REGISTER.csv) · [分配規格](evidence/methods/ALLOCATION_METHODS.md)

## 方法與正式成果

以營運控制界定 ISO 14064-1 組織，按路段與場站界定 ISO 14083，按功能單位與生命週期界定 ISO 14067 Partial CFP。GLEC 3.3 供方法對照。歷史公路貨運 PCR 22-009 v3.0 只供零擔方法研究，現行適用性未核定。

燃料按原量、熱值與各氣體係數得到氣體質量，按 GWP100 表徵。AR5 化石甲烷 30、非化石 28，AR6 分別為 29.8、27。已內含 CO₂e 的係數不再乘 GWP。冷媒另採期初存量、購入、回收及期末存量等流量作質量平衡。

P0 保留舊涵蓋。P1 納入當期可用係數及補列池，發電 0.474、電力上游 0.1108 kgCO₂e/kWh。P2 的發電改用 0.466，其餘條件同 P1。

![研究方法與系統邊界 · 02-gwp](../../docs/figures/02-gwp.png)

## 重現與驗收

先依[環境指南](../../REPRODUCIBILITY_REPORT.md)安裝相依套件，在專案根目錄執行。

```sh
.venv/bin/python src/results.py formulas
.venv/bin/python -m tests.validate
```

核回 N18–N23、GWP 與電力係數。Gate B CONDITIONAL。ISO 全文逐條符合性及 PCR 有效性仍待合法證據。

[返回研究主頁](../../README.md) · [資料缺口](../../DATA_GAP_REGISTER.csv) · [原始指紋](../../SOURCE_PROVENANCE.csv)
