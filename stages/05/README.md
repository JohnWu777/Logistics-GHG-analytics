# Stage 05 ｜ 運輸鏈與服務碳足跡

**Transport Chain & Service Carbon Footprint**

如何在貨件經過多個節點時分攤道路與場站排放？

## 輸入與來源

[功能單位](../../outputs/05/transport/PCR_FUNCTIONAL_UNIT_RESULTS.csv) · [分配檢查](../../outputs/05/revision/ALLOCATION_CHECK.csv) · [生命週期](../../outputs/05/revision/LIFECYCLE_RESULTS.csv) · [逐票分布](../../audit/validation/derived/ticketsP1.csv)

## 方法與正式成果

P1 REP 道路 TTW 3,911.060 加 WTT 973.249 得 Road TOC 的 WTW 4,884.309 tCO₂e。六站 HOC 973.742 tCO₂e 依出站噸分攤，未分配車充 32,708.571 kWh 另列。ISO 14083 鏈小計 5,858.051，以實載重量乘實駛距離 12,492,587.624 tkm，工程強度 0.468922 kgCO₂e/tkm。

歷史零擔 N22 採 189,857.138 t 乘平均趟距 109.713207 km，得到 20,829,835.503 tkm。N23 按票重比分配。全車 N21 需同組重量與趟距，無適用母體。Partial CFP 取得、服務、末端分別 1,900.024、4,702.834、57.710 tCO₂e，小計 6,660.567，強度 0.319761 kgCO₂e/tkm。各項獨立取位。不得跨體系相加、排序或將強度之差當作減量。

![運輸鏈與服務碳足跡 · 05-chain](../../docs/figures/05-chain.png)

![運輸鏈與服務碳足跡 · service](../../docs/figures/service.png)

## 重現與驗收

先依[環境指南](../../REPRODUCIBILITY_REPORT.md)安裝相依套件，在專案根目錄執行。

```sh
.venv/bin/python src/results.py service
.venv/bin/python -m tests.validate
```

各口徑 607,522 票、1,225,355 元素核回。Gate C CONDITIONAL，REP PARTIAL，KERRY NOT_CALCULATED。SFD、DAF 與標準強度待驗證。

[返回研究主頁](../../README.md) · [資料缺口](../../DATA_GAP_REGISTER.csv) · [原始指紋](../../SOURCE_PROVENANCE.csv)
