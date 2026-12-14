# CarbonLens · Task 05.5

2026-12-14 · 台灣 2025 · T05.5-2025-v1 · 私人研究

[整合驗收](DASHBOARD_COVERAGE_REPORT.md) · [方法映射](FRAMEWORK_RELATIONSHIP_VALIDATION.md) · [補充分析](DERIVED_ANALYSIS_VALIDATION_REPORT.md) · [限制](DASHBOARD_DATA_GAP_REGISTER.csv)

![封存資料驅動的總覽](overview.png)

## 本機使用

在指定 Mac 的專案根目錄，以現有鎖定環境執行。這部 Mac 的 dashboard/node_modules 已使用相同 lockfile 的既有相依副本。新的 checkout 須先依 [T05.4 指南](../task054/DATA_ACCESS_GUIDE.md) 確認原路徑已還原。若沒有相依套件，在 dashboard 依 pnpm-lock.yaml 以 pnpm install --frozen-lockfile 準備。

```sh
D=releases/task055
PY=.venv312/bin/python
"$PY" -m pip check
"$PY" -B "$D/prepare.py"
(cd "$D/dashboard" && node_modules/.bin/tsc --noEmit && node_modules/.bin/vite build)
"$PY" -B "$D/serve.py" 8055
```

瀏覽 [本機副本](http://127.0.0.1:8055/)。僅綁定 IPv4 loopback。靜態檔以外，查詢限 REP 原運單編號或 T04 異常排序。企業資料不開放明細查詢。以 20250101-H01-000-1-S001 測試單票。不可公開部署 private 或將整份研究母體上傳至前端。

在另一個終端機從專案根目錄執行驗證。browser.cjs 使用現有 Codex runtime 的 Playwright 與本機 Chrome。

```sh
node releases/task055/browser.cjs 8055
.venv312/bin/python -B releases/task055/mapping.py
.venv312/bin/python -B releases/task055/live_check.py
```

舊介面掃描選填 mapping.py 的第一個參數，指向從本機原始 Make 匯出檔讀取的程式根目錄，包含 src 與 public。未提供時沿用封存掃描清冊。V2.make SHA-256 為 8bda2eccaecac6fff49646c3556091fa82de1707716ea910f257f0b71a222eba。原始檔、聊天紀錄、內部 Git 包與未使用的影像不納入 Git。自動測試會重寫本版證據，重現建議使用另份 checkout。

[運輸鏈](service.png) · [路網](network.png) · [風險](risk.png) · [節電率與電價](heat.png)
