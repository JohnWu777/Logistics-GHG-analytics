# DASHBOARD VERSION DIFF ｜ T05-2025-v1 · 2026-12-13

Mac 下載區 3 份 Make 備份，依修改時間取最新 (2)。來源 Git de59dfdd1b4db6eac6c7fe4fec9241fad9d05e65。備份、原始樹及工作樹分離。無雲端專案版本一致性證據。React 19、Vite、Tailwind、d3-sankey。沿用 240px 側欄、原主區最小寬、字型、色票、卡片、順序與原 CSS。Chrome 測 1440px，未驗所有窄螢幕。逐頁矩陣見 DASHBOARD_DATA_MAPPING.csv。
原版為硬編碼示例與多份不同版 JSON。組織改讀 ISO14064_1，Scope 2 未核 KERRY 留空。Track B 的 B1/B2/B3 歷史橋接見 task04/task03/legacy_totals.csv。舊槽位改讀各自正式表，不複製歷史排放值。TTW、WTT 是能源階段，WTW 不含全鏈場站。服務只用年度 PCR，工程分母不等於標準距離。參見 task04/task03/framework_reconciliation.csv。
共用 case_id，2025。vehicle_id → trip_id → segment_id，shipment_id 對 chain_id，TCE 以 sequence_no 排序。資源以 facility_id、period、用途及 activity_key 定位。每一來源與氣體分列，CO₂e 內含值不重換，AR5 與 AR6 通過氣體質量可比子集分開。T33–36 僅供應端，T05 擴充站月包材、棧板、油品、清運、電力與水。保留 K=3，碳側寫更新。normal-v1、IF 與 MAD 不作服務。S0 換新版清冊，S2 重算 N22，S3 與 S6 電力上游未齊，S7 細分資源。成本、敏感度與抽樣只讀 Python 匯出。
