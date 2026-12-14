# Stage 08 ｜ 驗證、儀表板與發布

**Validation, Dashboard & Research Publication**

能否從乾淨目錄依新索引重建讀取環境，並在本機追到來源？

## 輸入與來源

[驗收](../../MIGRATION_VALIDATION_REPORT.md) · [相容性](../../DASHBOARD_COMPATIBILITY_REPORT.md) · [重現](../../REPRODUCIBILITY_REPORT.md) · [瀏覽器證據](../../audit/validation/BROWSER_TESTS.json)

## 方法與正式成果

由封存清冊核對年度主鍵、模型 SHA-256、雙案例及三口徑。新入口驗證 107 張 JSON 和獨立風險包，保留九項導覽、全域案例與口徑選擇器。先查年度小計，再選服務頁驗證 Road TOC、HOC 和逐票值。最後切換 KERRY，確認拒算及隱藏明細。

交付包含 [圖表索引](../../FIGURE_REGISTER.csv)、[研究索引](../../RESEARCH_RESULT_INDEX.csv)、[資料套件](../../dashboard/package/V2-Data-Package.zip) 和 [接入指南](../../dashboard/CONNECT.md)。

![驗證、儀表板與發布 · overview](../../docs/figures/overview.png)

![驗證、儀表板與發布 · risk](../../docs/figures/risk.png)

## 重現與驗收

先依[環境指南](../../REPRODUCIBILITY_REPORT.md)安裝相依套件，在專案根目錄執行。

```sh
.venv/bin/python src/results.py annual
sh tests/run.sh
```

本次獨立執行 91 項資料檢查、487 項桌面瀏覽器斷言。Gate E CONDITIONAL，Figma Make 雲端 BLOCKED。未證實所有雲端舊控制等價。

[返回研究主頁](../../README.md) · [資料缺口](../../DATA_GAP_REGISTER.csv) · [原始指紋](../../SOURCE_PROVENANCE.csv)
