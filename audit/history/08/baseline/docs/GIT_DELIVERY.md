# 在 Mac 還原 Stage 01

2026-12-08 以 GitHub 連線查詢 JohnWu777/domestic-logistics-carbon-analytics 回覆404，名稱搜尋無可見命中，分支無法列出。可能尚未建立，亦可能是私人或未授權的儲存庫。沒有建立、推送或變更遠端可見性。海運的 JohnWu777/carbon-logistics-analytics 為另一個儲存庫。

解壓 ZIP 後有專案資料夾與旁邊的 stage01-history.bundle。只讀資料可直接開啟專案。要在 VS Code 接續有 Git 歷史的版本，在**含 bundle 的外層目錄**執行以下指令。clone 會建立名為 domestic-logistics-work 的新目錄。

~~~sh
git clone -b stage-01-data-acceptance ./stage01-history.bundle domestic-logistics-work
cd domestic-logistics-work
git status --short --branch
git log -1 --oneline
git tag --points-at HEAD
python3 tests/validate_stage01.py
~~~

clone 的 origin 是本機 bundle。若已有寫入權限，可把專屬儲存庫另命名為 github，先查分支，再推至新的匯入分支。如尚未建立，可先在 GitHub 建立同名私人空庫。以下為選擇上傳時的指令。

~~~sh
git remote add github https://github.com/JohnWu777/domestic-logistics-carbon-analytics.git
git ls-remote --heads github
git push github HEAD:refs/heads/import-stage01-v1
~~~

若遠端有同名分支，先核對歷史，選用未使用的匯入分支名。僅做本機資料驗證時，不需要 GitHub 權限。
