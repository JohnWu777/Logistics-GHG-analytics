# Stage 06 ｜ 車隊分析與機器學習

**Fleet Analytics & Machine Learning**

排放規模與效率落在哪些群組？模型遇到未見車輛時還可靠嗎？

## 輸入與來源

[特徵契約](../../outputs/06/fleet/dashboard_data/MODEL_INPUT_CONTRACT.json) · [模型卡](evidence/fleet/dashboard_data/MODEL_CARDS.md) · [選模鎖](../../outputs/06/fleet/private/selection.json) · [相關矩陣](../../audit/validation/derived/correlation.csv) · [模型清冊](../../outputs/06/fleet/dashboard_data/model_registry.csv)

## 方法與正式成果

對 120 輛營運自營車的趟距、載重率、空駛率、百公里油耗、停靠及營運日標準化。PC1／PC2 解釋 73.37%／14.34%。K-means 三群 55／46／19 輛，輪廓 0.74671。第二群占自營道路量 67.07%，第三群載重利用率 19.20%，應查容積與時窗。群別與車型耦合。

沿用 2025-e931b852fdcabb46d332 的固定實耗物件與原特徵，切分後按驗證 MAE 選模。時序 M3 測試 0.955 L，未見車 M0 為 1.823 L。合資格正常母體 N1 為 1.407／1.523 L。N1 訓練 38,131／39,181 筆。計畫公里與車型對 M3 影響大，置換重要性未提供因果證據。

實耗時序區間覆蓋 91.89%。正常時序 90.53%，未見車 56.80%，其中 34 趟重車均未覆蓋。9,201 趟測試含 133 筆注入異常，Isolation Forest 與殘差 MAD 精確率僅 17.88% 與 20.59%。

![車隊分析與機器學習 · 06-clusters](../../docs/figures/06-clusters.png)

![車隊分析與機器學習 · 06-replay](../../docs/figures/06-replay.png)

![車隊分析與機器學習 · 06-audit](../../docs/figures/06-audit.png)

## 重現與驗收

先依[環境指南](../../REPRODUCIBILITY_REPORT.md)安裝相依套件，在專案根目錄執行。

```sh
.venv/bin/python src/results.py models
sh tests/replay.sh
```

重播 14 個物件、28 組指標及正常模型係數。固定重播 PASS，研究 CONDITIONAL。未見車正常區間 BLOCKED。僅限合成資料回顧及人工稽核排序，不對外提供自由預測。

[返回研究主頁](../../README.md) · [資料缺口](../../DATA_GAP_REGISTER.csv) · [原始指紋](../../SOURCE_PROVENANCE.csv)
