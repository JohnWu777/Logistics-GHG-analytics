# Stage 01 ｜ 資料蒐集與選案

**Data Collection & Case Selection**

哪一家業者有可定位的年度投入，又能揭示服務資料缺口？

## 輸入與來源

[年度活動](../../data/reference/public_activity_data.csv) · [來源台帳](../../outputs/01/methods/SOURCE_REGISTRY.csv) · [可用性矩陣](../../data/reference/data_availability_matrix.csv) · [企業基準](../../data/reference/official_benchmark.csv)

## 方法與正式成果

比較嘉里大榮、台灣宅配通、新竹物流、中華郵政 2023–2025 年原量與服務參照。先確認單位、期間、法人與控制邊界，再區分年度投入、估計量和外部基準。係數另查 [來源及用途](../../outputs/02/revision/EMISSION_FACTOR_REGISTER.csv)。

選取嘉里大榮 2025。公開柴油 14,161,910 L、汽油 42,905 L、購電 45,558,823 kWh。28 項需求有 7 項可用、11 項部分取得、9 項缺失、1 項不適用。官方與母公司 Scope 1 基準 51,619.78 和 51,598.34 tCO₂e 分列，缺少同母體證明，不能計算盤查偏差率。

![資料蒐集與選案 · 01-coverage](../../docs/figures/01-coverage.png)

## 重現與驗收

先依[環境指南](../../REPRODUCIBILITY_REPORT.md)安裝相依套件，在專案根目錄執行。

```sh
.venv/bin/python src/results.py activities
.venv/bin/python -m tests.validate
```

輸入登錄與案例選取核回。Gate A 保留 CONDITIONAL。需取得場址與控制清冊、氣體涵蓋及同年度服務量。

[返回研究主頁](../../README.md) · [資料缺口](../../DATA_GAP_REGISTER.csv) · [原始指紋](../../SOURCE_PROVENANCE.csv)
