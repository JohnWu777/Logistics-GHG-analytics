# 核算、守恆與獨立重播

本機使用 Python 3.12.16、單執行緒 DuckDB 及 512MB 查詢記憶體限制。測試執行摘要為 74 passed。每月逐段確認在車清單、容量與燃料分攤，逐趟核對三方法，逐站月核對分配，逐票合計獨立對帳。年度以原組織清冊逐案例與 B1／B2／B3 分開核對。測試預期、實際、時間、峰值及退出碼見 stage05_execution_state.json、validation、input_inheritance_validation.csv。檔案指紋及重播差異見 historical_snapshot_integrity.json 與 replay_validation.csv。

版本 `2025-c4241a1e1a20a333b9a8`。研究年度 2025，單位以表頭為準。
