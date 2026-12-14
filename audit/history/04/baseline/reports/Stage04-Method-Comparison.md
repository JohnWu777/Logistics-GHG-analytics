# Stage 04 核算方法與互斥情境

BASELINE 採台灣 2025 盤查登錄參考口徑 AR5 GWP100。基準的 CH₄ 使用環境部指引通用值 28，N₂O 為 265，HFC-134a 為 1,300。化石燃料來源另有紀錄；台灣通用值以獨立 GWP 鍵保存。AR6 比較只替換 Scope 1 原氣體權重，化石 CH₄ 採 29.8、N₂O 為 273、HFC-134a 為 1,530。代表性案例由 3,956.676 變為 3,960.374 tCO₂e。企業剩餘已算實質成分為 CO₂，兩版相同。整合 CO₂e 因子的 GWP 沿用原發布口徑，缺逐氣體分解及版本時保留未知。列管資格與同年受控場址另待證據。[環境部問答，第 8 頁](https://ghgregistry.moenv.gov.tw/upload/Tools/AI/%E6%BA%AB%E5%AE%A4%E6%B0%A3%E9%AB%94%E6%8E%92%E6%94%BE%E9%87%8F%E7%9B%A4%E6%9F%A5%E7%99%BB%E9%8C%84%E4%BD%9C%E6%A5%AD%E5%95%8F%E7%AD%94%E9%9B%86_%E6%87%89%E7%9B%A4%E6%9F%A5%E7%99%BB%E9%8C%84%E4%B9%8B%E6%8E%92%E6%94%BE%E6%BA%90.pdf#page=8) · [GHG Protocol GWP100，第 2 頁](https://ghgprotocol.org/sites/default/files/2024-08/Global-Warming-Potential-Values%20%28August%202024%29.pdf#page=2)

## 柴油碳平衡

兩法使用相同的 1,438,347.852 L 模擬柴油。Q01 將 L × 8,636 kcal/L × 4.1868 × 10⁻⁹ 換為 TJ，再以 Q02 乘 74,100 kg CO₂/TJ。Q04 使用 0.84 kg/L × 0.86 × 1 × 44/12，得到 2.6488 kg CO₂/L。三項物性參數為代表性假設。每升係數法約為 2.67925 kg CO₂，差異來自熱值與每單位熱量碳排對體積的換算，對照的是密度、含碳量與氧化率的乘積；現有資料無法辨識其中哪一項造成偏差。

| 同池比較，t CO₂ | 排放係數法 | 碳質量平衡法 | 平衡法減係數法 |
|---|---:|---:|---:|
| 自營道路 | 3,388.858 | 3,350.344 | −38.513 |
| 非道路機具 | 462.501 | 457.245 | −5.256 |
| 固定柴油 | 2.333 | 2.307 | −0.027 |
| 合計 | 3,853.692 | 3,809.896 | −43.796 |

絕對差 43.796 t CO₂，有號差占係數法 CO₂ 的 −1.13647%。各用途採同一柴油物性，故百分比相同。MASS_BALANCE 僅交付燃料池，非 CO₂ 氣體依原技術係數在情境內各算一次。企業缺油品批次物性及實耗調節，保留質量平衡缺口。[逐池比較](../outputs/stage04/snapshots/2025-d5dfa11c0905e0714bb6/fuel_mass_balance_comparison.csv)

![燃料方法比較](../outputs/stage04/snapshots/2025-d5dfa11c0905e0714bb6/figures/REP-TW-25-fuel-method.svg)

## 冷媒封帳

每月按站、設備及物種核對瓶存和設備內量；正常補充、充填及回收屬內部流。purchase、disposal 與設備攜入攜出按跨界方向記帳，跨站調撥須具成對憑證。此快照未生成跨站調撥或設備退役，對應行為以測試案例驗證。全年買入 3.266403 kg、外送 1.200000 kg，年初及年末瓶存和設備量相同。72 筆反算共 2.066403 kg HFC-134a，基準為 2.686324 tCO₂e，AR6 局部比較為 3.161597 tCO₂e。leakage 事件只用於核對；逐月餘差在 10⁻⁷ kg 允差內。模擬守恆支持資料及程式一致性，企業實際冷媒仍須秤重及物料流憑證。[站月冷媒封帳](../outputs/stage04/snapshots/2025-d5dfa11c0905e0714bb6/refrigerant_mass_balance.csv)

## 購電與能源上游

BASELINE 對兩案例假設一般產業供電。ALTERNATIVE_FACTOR 僅於購電池採 2025 公用售電業平均 0.467 kgCO₂e/kWh，企業及模擬案例分別為 21,275.970、287.368 tCO₂e，供所在地平均量級參考。產業電價值及公用售電平均均有供應組合限制；缺逐戶，亦缺可滿足市場基礎品質準則的契約或憑證。未建立 AS_REPORTED。上游 F28b 僅計購電間接部分，未加完整電力生命週期或另一筆輸配損失。[Scope 2 方法指引](https://ghgprotocol.org/scope-2-guidance) · [情境分表](../outputs/stage04/snapshots/2025-d5dfa11c0905e0714bb6/scenario_summary.csv)

