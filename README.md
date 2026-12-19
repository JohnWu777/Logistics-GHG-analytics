# Logistics-GHG-analytics 物流產業碳盤查與低碳轉型決策分析

**2025 台灣境內常溫物流研究 ｜ 組織盤查、運輸鏈與服務碳足跡**

同一批貨物經過車輛與轉運站，可能同時出現在組織盤查、運輸鏈及服務足跡。管理者需要知道哪些排放可歸責、哪些可以分配，以及哪些仍缺證據。本研究以共同活動鍵串接三套邊界，再用車隊資料檢視油耗、模型誤差與減碳策略。

**Abstract.** This study links a public Taiwanese logistics case with a separate synthetic fleet for 2025. We trace fuel, electricity and freight through organizational, transport-chain and partial service footprints. The fleet analysis reveals a substantial prediction-interval gap on unseen vehicles. Paired scenarios show how charging prices can change the preferred option for energy savings. Corporate service emissions remain uncalculated.

[本機重現](REPRODUCIBILITY_REPORT.md) · [資料契約](docs/DATA_CONTRACT.md) · [成果索引](RESEARCH_RESULT_INDEX.csv) · [圖表索引](FIGURE_REGISTER.csv) · [驗收](MIGRATION_VALIDATION_REPORT.md)

## 研究設計

- **KERRY-TW-25** 使用公開年度原量與企業比較基準。控制、燃料用途與服務量不足時保留缺值，不用模擬結果補企業實績。
- **REP-TW-25** 使用封存的代表性合成車隊。160 輛登錄車、6 站、64,637 趟和 607,522 票讓逐段與逐票分配可以獨立查核。模型和情境結論限於這個研究設計。

```mermaid
flowchart LR
  A[01 選案] --> B[02 邊界與方法] --> C[03 年度資料]
  C --> D[04 組織盤查]
  C --> E[05 運輸鏈與服務]
  D --> F[06 車隊與模型]
  E --> F
  F --> G[07 情境決策] --> H[08 驗證與發布]
```

|研究報告|核心問題|
|---|---|
|[01 資料蒐集與選案](stages/01/README.md)|哪一家業者有可定位的年度投入，又能揭示服務資料缺口？|
|[02 研究方法與系統邊界](stages/02/README.md)|同一公升柴油如何支援三個研究問題，又能避免重複計入？|
|[03 資料工程與模擬](stages/03/README.md)|能否沿同一運單追到車輛、趟次、路段與相關活動？|
|[04 組織溫室氣體盤查](stages/04/README.md)|哪些排放源主導組織小計？係數修訂如何影響判讀？|
|[05 運輸鏈與服務碳足跡](stages/05/README.md)|如何在貨件經過多個節點時分攤道路與場站排放？|
|[06 車隊分析與機器學習](stages/06/README.md)|排放規模與效率落在哪些群組？模型遇到未見車輛時還可靠嗎？|
|[07 減碳情境與決策](stages/07/README.md)|若優先整併趟次，再導入電動化，能源費與減碳結果如何變動？|
|[08 驗證、儀表板與發布](stages/08/README.md)|能否從乾淨目錄依新索引重建讀取環境，並在本機追到來源？|

## 排放來源與邊界

以 ISO 14064-1 組織邊界盤點 Scope 1–3，依 ISO 14083 與 GLEC 方法拆分道路及場站，另依 ISO 14067 研究部分服務生命週期。歷史公路貨運 PCR 僅用於功能單位研究。係數法、冷媒質量平衡及可換算的 AR5／AR6 氣體池分開處理。

**2025 年已知小計，單位 tCO₂e。** P1 為現行研究主口徑，P0 為修訂前基準，P2 只調整發電係數。下表各欄邊界重疊，禁止加總或跨欄排名。KERRY 的運輸鏈及服務一律為 NOT_CALCULATED。

|口徑|KERRY 組織|REP 組織|REP 運輸鏈|REP Partial CFP|
|---|---:|---:|---:|---:|
|P0|47,625.330|6,199.489|5,788.833|6,169.010|
|**P1**|**74,268.130**|**6,695.203**|**5,858.051**|**6,660.567**|
|P2|73,903.659|6,690.281|5,853.390|6,655.906|

[原始數值與分母](outputs/04/revision/CROSS_FRAMEWORK_IMPACT_MATRIX.csv) · [Scope 明細](outputs/04/revision/SCOPE_RESULTS.csv) · [修訂橋接](outputs/04/revision/LEGACY_TO_REVISED_RECONCILIATION.csv)

KERRY 的 45,558,823 kWh 購電為 P1 涵蓋擴大的關鍵。REP 道路 TOC 4,884.309 t 已在運輸鏈內，加入 HOC 973.742 t 後，按實載工程噸公里得到 0.468922 kgCO₂e/tkm。部分服務足跡按歷史零擔方法得到 0.319761 kgCO₂e/tkm。分母不同，兩值之差不能解讀為節省。

![REP 組織排放熱點](docs/figures/04-hotspots.png)

## 車隊與機器學習

第二群占自營道路排放 67.07%，第三群載重利用率只有 19.20%。前者適合優先查核里程與調度，後者需先確認容積及到貨時窗。分群特徵與車型高度相關。

![120 輛營運自營車投影及油耗](docs/figures/06-clusters.png)

固定實耗回放的時序 M3 測試 MAE 為 0.955 L。未見車輛的正常油耗區間覆蓋只有 56.80%，低於名目 90%。不開放自由預測，異常偵測只供人工排序。[模型卡](stages/06/evidence/fleet/dashboard_data/MODEL_CARDS.md)

![測試誤差與預測區間](docs/figures/06-replay.png)

## 減碳與成本決策

REP P1 參考價下，含電動化的 S6 與不含電動化的 S7 平均減碳 368.324 與 375.273 tCO₂e。S7 平均多省 26.905 萬元能源費。有利價格下則由 S6 多省 6.359 萬元。先核對整併時窗和充電費率，資本與維運資料不足以推算 ROI。KERRY 僅做購電 S4 假設，5% 節電對應 P1 1,332.140 tCO₂e。

![減量區間與價格敏感度](docs/figures/07-risk.png)

## CarbonLens 

![本機桌面總覽](docs/figures/overview.png)

![Dashboard](https://www.figma.com/make/UmTb7rxMqF31uiUWt1jIOf/%E7%89%A9%E6%B5%81%E7%94%A2%E6%A5%AD%E7%A2%B3%E7%9B%A4%E6%9F%A5%E8%88%87%E4%BD%8E%E7%A2%B3%E8%BD%89%E5%9E%8B%E6%B1%BA%E7%AD%96%E5%88%86%E6%9E%90_%E5%90%B3%E6%B2%9B%E9%9C%91?t=ZloGErLtSCP5t5WB-1)


## 資料工程與重現

Python 3.12.16、DuckDB、PyArrow 讀取 CSV／Parquet。年度母體及樣本分目錄，透過 [版本索引](data/versions.json) 和 SHA-256 定位。React、TypeScript、Vite 讀取 107 張表與獨立風險包。查詢 API 僅綁定 loopback。依[環境指南](REPRODUCIBILITY_REPORT.md)完成安裝，再由根目錄執行。

```sh
.venv/bin/python src/catalog.py
.venv/bin/python src/results.py annual --profile P1
.venv/bin/python src/prepare.py
(cd dashboard && node node_modules/vite/bin/vite.js build)
.venv/bin/python src/serve.py 8068
```

## 限制與文件

Gate A–D 保留 CONDITIONAL。本次 Gate E 為 CONDITIONAL。排放已知小計維持 PARTIAL。後續優先補法人場址與控制清冊、逐票分配契約、獨立未見車驗證和能源費證據。本研究沒有第三方查驗或標準認證。限授權私人研究，不得重新散布第三方材料。

- [來源台帳](outputs/01/methods/SOURCE_REGISTRY.csv) · [資料集](DATASET_REGISTRY.csv) · [缺口](DATA_GAP_REGISTER.csv) · [成果清冊](ARTIFACT_REGISTER.csv)
- [前測](MIGRATION_PREFLIGHT_REPORT.md) · [遷移對照](MIGRATION_MAPPING.csv) · [來源追溯](SOURCE_PROVENANCE.csv) · [相容性](DASHBOARD_COMPATIBILITY_REPORT.md) · [重現驗證](REPRODUCIBILITY_REPORT.md)
- [研究文件目錄](docs/INDEX.md) · [授權與來源聲明](NOTICE.md)
