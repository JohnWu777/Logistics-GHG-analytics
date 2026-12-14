# README · T05.1-2025-v1

2026-12-13　｜　2025 台灣研究　｜　基礎 50e53968a688　｜　CONDITIONAL

入口依次為 EXECUTIVE_SUMMARY、FACTOR_SELECTION_REPORT、REVISED_ACCOUNTING_REPORT、RESOURCE_CIRCULARITY_REPORT、DECARBONIZATION_SCENARIO_REPORT、SENSITIVITY_UNCERTAINTY_REPORT、COST_BENEFIT_REPORT 及 TASK05_1_VALIDATION_REPORT。

本機讀取原 T03 清冊排除 grid，再聯集 private/P1_delta 或 P2_delta。business key 為 case_id、activity_key、factor_id、gas、profile，年度固定 2025。delta.quantity 乘正規化係數，include_chain 和 include_cfp 決定服務適用。共同活動只連結一次。T03 的原始 org、chain_inventory、lifecycle 按軌讀取，舊版 Scope3 未指定者另映射，見 accounts.py。側表固定 seed 261251，全部由鍵與技術規則確定，沒有隨機造值。P1/P2_tce 保留 chain_id、sequence_no、activity_key；shipments 按 shipment_id 連原主檔。公開 CSV 為摘要。NULL 表缺值，HOLD 禁入，零只限有證據或同界零變化。各軌已知值不可相加。
從 repository 根執行 `.venv312/bin/python -m http.server 8051 --bind 127.0.0.1 --directory releases/task051/2025-v1/private/working/dist`。重現採 `bash src/task051/replay.sh`，需本機受限原件與歷史工作副本，另建新暫存目錄。

本版為電力與缺口增量修訂。依據 SOURCE_REGISTRY、PARENT_AUDIT 與同版清冊；不作查驗或標示聲明。
