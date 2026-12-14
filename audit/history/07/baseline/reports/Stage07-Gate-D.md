# Gate D 驗收結果

**CONDITIONAL · 2026-12-10 · 固定研究年度 2025**

| 子階段 | 判定 | 實際結果與限制 |
| --- | --- | --- |
| 07A 環境及基準 | PASS | MacBook Air M1 8 GiB、ARM64、macOS 14.6.1、Python 3.12.16，固定 03–06 版本。 |
| 07B S0–S6 | CONDITIONAL | S0、需求、上游與雙軌守恆已驗證；S2 營運可行性、S3 工程條件與 KERRY 粒度待補。 |
| 07C S7 | CONDITIONAL | 物料情境守恆，F30–F32 維持 HOLD，擴充碳基準保留缺值。 |
| 07D 敏感度與不確定性 | CONDITIONAL | 逐因子及探索設計抽樣已驗；真實量測分布與模型適用範圍維持研究限制。 |
| 07E 成本與決策 | CONDITIONAL | 能源成本敏感度與優先序，實際 CAPEX／OPEX、淨效益與 MACC 待補。 |
| 07F 公式與追溯 | PASS | 18 筆方法、24 項公式、6 類共用計算器。ISO 完整逐條符合性不在現行證據範圍。 |
| 07G 八頁應用 | CONDITIONAL | 本機八頁、下載、即時重算及模型拒算已驗；月度情境分解與企業細粒度資料未發布。 |
| 07H 2D 事件重播 | CONDITIONAL | 播放／暫停／重播／定位與軌別終值通過。組織趟級終值、場站表單與模擬節點保留粒度限制。 |
| 07I 整合測試 | CONDITIONAL | 核算、模型及實機互動通過；效能測試以代表性單機操作記錄，未作長時間多使用者壓力驗證。 |
| 07J 交付 | CONDITIONAL | 目標為已核對的私人分支。GitHub 方案對有效規則及分支保護 API 回傳 403，發布以非強制推送及遠端雜湊核對為準。 |

Gate A、B、C 維持 CONDITIONAL；Stage 06 技術驗收沿用 PASS。Stage 08／Gate E 未執行。

[驗證報告](Stage07-Validation-Report.md) · [階段台帳](../outputs/stage07/review/substage_status.csv)
