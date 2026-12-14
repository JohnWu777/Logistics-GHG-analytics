# Task 02A · 2025-v1｜2026-12-12

沿用 Task 01 f0d9822fc8759da1e7398337b4d701b25e3caf3a 的研究方法。基礎清冊根目錄文件按該提交讀取，方法實體檔按工作目錄核驗。來源定位見 SOURCE_REGISTRY.csv。資料皆限原使用權與案例範圍。

| 層 | 核對證據 | 結果 |
|---|---|---|
| Stage 03 | CURRENT 指定 99df54a1…，364 檔雜湊與長度，26 表、251 原欄位 | 含空結果表，合計 2,442,913 列，跨表有關聯列。參數種子 260802 未重抽 |
| Stage 04 | 2025-d5dfa11c0905e0714bb6，44 檔及上游 ID | 僅接 BASELINE，相同鍵按氣體重驗。MASS_BALANCE 只供比較 |
| Stage 06 | 2025-e931b852fdcabb46d332，32 檔 | 17 個資料檔、切分表與 14 個 joblib 一致。未載入或擬合模型 |

INHERITED_TABLES、FIELD_CROSSWALK、DEPENDENCY_FINGERPRINTS 分別列母表、原欄型別及指紋。新增欄見 DATA_DICTIONARY。舊的 public_activity_annual 含歷年及其他公司，僅以 K25、年度及 observation_id 白名單提取，另接 Task 01 的排水代理。官方值只保留比較用途。

REP 全年 160 車、6 站、64,637 趟、607,522 票、134,260 段。617,833 個在車關係允許一票多段。512 筆未派需求不進已服務分母。原車、路線、活動、油耗、資料契約與 CURRENT 均維持原版。新增鍵只放在本版。

## 模型適用

以 56,874 趟自營柴油逐筆比對 dispatch_plan 與 forecast 的路線、里程、貨重、停點、空返、站、車型、車齡和實耗 L。時序及未見車組切分交叉筆數見 MODEL_IMPACT。異常真值與舊特徵檔指紋見依賴表。PCA／K-means 原輸入候選為平均趟距、載重率、空車率、百公里耗油、平均停點及活躍日，依 src/analytics/pca_clustering.py。原自營模型、異常偵測與 P05／P50／P95 僅可沿用原範圍。群組排放側寫、碳 KPI 需另版，禁止把承攬量放入訓練或將時序績效推至未知車輛或 KERRY。
