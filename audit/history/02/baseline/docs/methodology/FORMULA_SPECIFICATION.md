# 公式介面與重用

[Formula Registry](../../data/reference/stage02/formula_registry.csv)記錄 Q01–Q17 之欄位、量綱、轉換、邊界與手算案。計算者先固定 case_id、時間、場址、氣體、係數及情境，再呼叫 [Python 純函式](../../src/stage02_methods.py)。kgCO2e 與 tCO2e 相差 1000；kcal/L 不可直接乘 kg/TJ。電力與上游 CO2e 因子直接乘活動量，另給 GWP 時函式拒算。

測試案只使用 TEST 及人工輸入。例如 100 kWh × 0.466 = 46.6 kgCO2e；1 TJ 柴油道路之原氣體分別為 74,100、3.9、3.9 kg。重用 [獨立手算回歸](../../tests/test_stage02_methodology.py) 時應保留輸入、預期、實際、允差。Stage 04／05／07 延伸不同設備、能源或流程必須先更新係數與單位，通過同一組回歸再記帳。
