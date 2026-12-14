# 本機驗收與發布範圍

2026-12-13 · T05.2-2025-v1 · 2025 台灣 · c6fdedd75b93 · CONDITIONAL

|項目|判定|實測與限制|
|---|---|---|
|05.2A|CONDITIONAL|年度購電可試算。非實績，契約與設備未核。|
|05.2B|PASS|九主案、十七子案及獨立整合試驗可逆，禁止二次映射。|
|05.2C|PASS|僅判定數值一致性。14 表逐欄 1,313 列比對通過，原研究限制維持。|
|05.2D|CONDITIONAL|本機建置與瀏覽器通過，雲端 Make 未同步。|
|05.2E|PASS|以 RELEASE.json、PACKAGE_INDEX 與發布清冊通過讀回為生效條件。|
|05.2F|另見交付回覆|封存後核對遠端分支、檔案物件與 Draft PR，避免把尚未建立的提交寫進本身。|

MacBook Air M1、arm64、8GB，Python 3.12.16。原始專案 HEAD 4a20117f5abc，狀態與保護範圍檔案中繼資料前後相同。T05.1 的 169 筆雜湊及 ZIP 核對通過，滾動文件按基礎提交讀取。版本化輸出與 .make 分離。

實際指令在專案根目錄執行（Node 採既有獨立 arm64 v24.22.3，路徑見 replay.sh）。

```sh
.venv312/bin/python -m pip check
.venv312/bin/python src/task02/protect.py before
.venv312/bin/python src/task052/build.py
.venv312/bin/python src/task052/frontend.py
.venv312/bin/python -B -m pytest -q -p no:cacheprovider tests/test_task052.py --junitxml=releases/task052/2025-v1/private/test.xml
(cd releases/task052/2025-v1/private/working && node --experimental-strip-types src/adapter/test.mjs && node_modules/.bin/tsc --noEmit && pnpm run build)
(cd releases/task052/2025-v1/private && node ../../../../src/task052/browser.cjs)
bash src/task052/replay.sh
.venv312/bin/python src/task02/protect.py after
```

最終 pytest 67、Node 29、Chrome 159.0.8154.58 共 90 項均通過，失敗 0。首輪 65 / 29 / 88，增加參數、年度對帳與切換篩選檢查後再驗。TypeScript 與 Vite 8.1.7 通過。雙口徑資料內嵌造成 JS 約 1,408 kB，超過 500 kB 提醒。獨立暫存重現的 CSV、圖與 Adapter 位元一致。詳見 TEST_RESULTS、private 下畫面、日誌及 XML。

原 Gate A、B、C、D 沿用 CONDITIONAL。授權條文與 PCR 現況、企業細粒度使用、電價、代理係數、時窗與循環可行性未補足。僅可用於研究試算與本機介面，禁止第三方查驗、實績、完整盤查、投資回報或企業足跡宣稱。Task 06 未啟動。
