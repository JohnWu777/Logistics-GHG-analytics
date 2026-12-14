# DATA_QUALITY_REPORT ｜ T04-2025-v1 · 2026-12-13

對照 DEPENDENCIES.csv、MODEL_DEPENDENCY_FINGERPRINTS.csv、QUALITY_BY_SPLIT.csv 及 private/cohort.parquet。
Task 03 共 165 項，Stage 06 共 173 項，另核 17 個分析原始碼與 Task 02 legs。根層滾動文件在指定基底提交核對。車籍 160（自營 124、委外 36），6 站，64,637 趟，134,260 段，607,522 票均唯一連結。自營 120 輛營運，委外 35 輛營運。保留 7,763 趟委外於營運統計，排除於 ML。
模型母體 56,874 趟。重新生成兩種切分，核對 trip_id、日期、車輛及封存歸屬。標籤對照道路用油、區段、稽核及真值分解。計畫里程與實際相同，來源為 dispatch_plan，模擬路徑固定，分數不可視為可外推至實路。physical、inconsistent 皆 0，無缺欄。依 src/stage03/synthetic.py 的裝卸邏輯，計畫貨量是整趟訂單總量，14,859 趟（26.13%）比值大於 1，查每段載重、容積、空載、里程與末段空返均無違規，未截斷。
832 筆注入（1.463%）保留在實耗，正常研究以合成控制另排除，剩 56,042。時序訓練排除 555/38,686（1.435%），平均 22.226 → 22.180 L。車組排除 585/39,766（1.471%），22.377 → 22.312 L。未改標籤或底層資料。合格僅代表通過已列的測項。未取得歷史 ML 補充專報，一般前測見 outputs/environment/stage07-preflight-20261210/Stage07-Preflight-Report.md。依本次檢查與拒算測試限縮用途。
