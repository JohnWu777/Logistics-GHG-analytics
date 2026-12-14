# Dashboard 與 Figma Make 交接

T05.3-2025-v1 · 2026-12-13 · 2025 台灣 · 基礎 08d1e18c07c0 · CONDITIONAL

核對上層 RELEASE.json 的 ZIP 雜湊後解壓，逐檔比對 PACKAGE_INDEX。從 T05.2 另建本機或已授權副本，依 local_make 內相對路徑更新 src 與 public，把 adapter 全部置入 src/adapter。保留既有鎖檔、React、Tailwind 與 Vite。雲端尚未同步。

dataVersion.json 包含內容雜湊，發布為 T05.3，情境契約仍是 T05.2。risk.json 按 profile、scenario、price_case 選唯一資料列。cells 由正式摘要與分布產出。散點為 72×52 二維頻數格心與筆數，非原始抽樣。heat.cost 按電價列、節電率欄，對應 heat.carbon。每噸比值在相同電價及發電口徑下不隨正節電率改變，零時留空。頁 06 僅變更渲染及篩選，頁 08 依案例顯示來源、收斂及拒算規則。
