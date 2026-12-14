import { useState } from "react";
import r from "./risk.json";
import v from "./dataVersion.json";

import { at, validate } from "./riskAdapter";
import type { Hist } from "./riskAdapter";
validate(r, v);
const card =
  "mb-4 rounded-xl border border-[#DDE5EA] bg-white p-5 text-xs leading-6 text-[#52647A]";
const head = "text-[15px] font-bold text-[#172B4D]";
const control =
  "rounded-lg border border-[#DDE3E8] bg-white px-3 py-1.5 text-[11px] text-[#172B4D]";
const ink = "#287BAF",
  green = "#13866E";
const n = (x: number | null, digits = 2) =>
  x == null
    ? "—"
    : x.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
function Scatter({ points, delta = false }: { points: number[][]; delta?: boolean }) {
  const xs = points.map((a) => a[0]),
    ys = points.map((a) => a[1] / 10000);
  const a = Math.min(...xs, -Math.max(...xs.map(Math.abs)) * 0.15),
    b = Math.max(...xs, Math.abs(a) * 0.15);
  const c = Math.min(...ys, -Math.max(...ys.map(Math.abs)) * 0.15),
    e = Math.max(...ys, Math.abs(c) * 0.15);
  const x = (u: number) => 45 + ((u - a) * 395) / (b - a),
    y = (u: number) => 196 - ((u - c) * 170) / (e - c);
  return (
    <svg
      viewBox="0 0 460 230"
      role="img"
      aria-label={delta ? "配對差異圖" : "四象限散布圖"}
      className="w-full text-[10px]"
      fill="#63758A"
    >
      <rect x={x(0)} width={440 - x(0)} y="26" height={y(0) - 26} fill="#EFF9F5" />
      <rect x="45" y={y(0)} height={196 - y(0)} width={x(0) - 45} fill="#FFF2ED" />
      <path d={"M45 " + y(0) + "H440 M" + x(0) + " 26V196"} stroke="#94A6B5" />
      <text x="45" y="15">
        能源費節省（萬元）
      </text>
      <text x="40" y="30" textAnchor="end">
        {n(e, 0)}
      </text>
      <text x="40" y="196" textAnchor="end">
        {n(c, 0)}
      </text>
      <text x="45" y="211">
        {n(a, 0)}
      </text>
      <text x={x(0)} y="211">
        0
      </text>
      <text x="441" y="211" textAnchor="end">
        {n(b, 0)}
      </text>
      <text x="240" y="224" textAnchor="middle">
        年度減量（tCO₂e）
      </text>
      {["Q1", "Q2", "Q3", "Q4"].map((t, i) => (
        <text key={t} x={[418, 50, 50, 418][i]} y={[39, 39, 191, 191][i]}>
          {t}
        </text>
      ))}
      {points.map(([u, w, count], i) => (
        <circle
          key={i}
          cx={x(u)}
          cy={y(w / 10000)}
          r={Math.min(4, 1.1 + Math.sqrt(count) * 0.36)}
          fill={u > 0 && w > 0 ? green : u < 0 && w < 0 ? "#D2694E" : ink}
          opacity=".65"
        >
          <title>
            {n(u)} t · NT$ {n(w, 0)} · {count} 次（格心）
          </title>
        </circle>
      ))}
    </svg>
  );
}
function Bars({ h, color, unit, scale }: { h: Hist; color: string; unit: string; scale: number }) {
  const max = Math.max(...h.counts);
  return (
    <div>
      <svg className="w-full" viewBox="0 0 360 70" role="img" aria-label={unit + "分布"}>
        {h.counts.map((count, i) => (
          <rect
            key={i}
            x={10 * i}
            y={69 - (count / max) * 67}
            height={(count / max) * 67}
            width="9"
            fill={color}
          >
            <title>
              {n(h.edges[i] / scale)}–{n(h.edges[i + 1] / scale)} {unit} · {count} 次
            </title>
          </rect>
        ))}
      </svg>
      <div className="flex justify-between text-[10px]">
        <span>{n(h.edges[0] / scale)}</span>
        <span>{unit}　·　次數</span>
        <span>{n(h.edges[h.edges.length - 1] / scale)}</span>
      </div>
    </div>
  );
}
function Interval({
  a,
  b,
  c,
  max,
  color,
}: {
  a: number;
  b: number;
  c: number;
  max: number;
  color: string;
}) {
  return (
    <div>
      <div className="relative my-2 h-1.5 rounded bg-[#E9EEF3]">
        <div
          className="absolute h-full rounded"
          style={{
            left: (a / max) * 100 + "%",
            width: ((c - a) / max) * 100 + "%",
            background: color,
          }}
        />
        <span
          className="absolute -top-1 h-3.5 w-1 rounded bg-[#172B4D]"
          style={{ left: (b / max) * 100 + "%" }}
        />
      </div>
      <div>
        {n(a)}　/　{n(b)}　/　{n(c)}
      </div>
    </div>
  );
}
function tiles(items: string[][]) {
  return (
    <div className="my-3 grid grid-cols-4 gap-3">
      {items.map(([a, b]) => (
        <div key={a} className="rounded-lg bg-[#F4F8FB] px-4 py-3">
          <div>{a}</div>
          <strong className="text-lg tabular-nums text-[#173753]">{b}</strong>
        </div>
      ))}
    </div>
  );
}
export function Joint({ fw, profile }: { fw: string; profile: string }) {
  const [s, S] = useState(sessionStorage.getItem("riskStrategy") === "S7" ? "S7" : "S6");
  const [pc, price] = useState(
    r.prices.find((t) => t.price_case === sessionStorage.getItem("riskPrice"))?.price_case ||
      "reference",
  );
  const x = at(r.cells, profile, s, pc),
    p = at(r.paired, profile, "S6-S7", pc);
  const t = r.prices.find((z) => z.price_case === pc)!;
  const priority = r.priorities.filter(
    (z) => z.profile === profile && (!z.price_case || z.price_case === pc),
  );
  return (
    <div className={card} data-testid="joint">
      <div className="flex items-center gap-3">
        <h3 className={head}>碳排與能源費聯合風險</h3>
        <span>
          {fw} · {profile} · 5,000 次
        </span>
        <select
          aria-label="風險策略"
          className={control + " ml-auto"}
          value={s}
          onChange={(a) => {
            S(a.target.value);
            sessionStorage.setItem("riskStrategy", a.target.value);
          }}
        >
          <option value="S6">S6 含電動化</option>
          <option value="S7">S7 不含電動化</option>
        </select>
        <select
          aria-label="價格口徑"
          className={control}
          value={pc}
          onChange={(a) => {
            price(a.target.value);
            sessionStorage.setItem("riskPrice", a.target.value);
          }}
        >
          {r.prices.map((z, i) => (
            <option key={i} value={z.price_case}>
              {["不利", "參考中點", "有利"][i]}
            </option>
          ))}
        </select>
      </div>
      <p>
        柴油 25.4 元/L　場站 {t.station_TWD_kWh} 元/kWh　充電 {t.charging_TWD_kWh}{" "}
        元/kWh　·　全範圍抽樣，獨立於措施程度選單。模擬比例不代表企業機率。三軌共用減量，不加總。
      </p>
      {tiles([
        ["平均減量 · tCO₂e", n(x.carbon_mean)],
        ["平均節省 · 萬元", n(x.energy_mean / 10000)],
        ["Q1 同時改善", n(x.Q1_pct) + "%"],
        ["≥300 t 且 ≥200 萬元", n(x.target_pct) + "%"],
      ])}
      <div className="grid grid-cols-2 gap-6">
        <div>
          <b>相對 S0　·　四象限</b>
          <Scatter points={x.scatter} />
          <div>
            Q1 {x.Q1_pct}%　Q2 {x.Q2_pct}%　Q3 {x.Q3_pct}%　Q4 {x.Q4_pct}%　邊界 {x.boundary_pct}%
          </div>
          Pearson {n(x.pearson, 4)}　·　Spearman {n(x.spearman, 4)}
        </div>
        <div>
          <b>電動化的額外影響　·　S6 − S7</b>
          <Scatter points={p.scatter} delta />
          <div>
            S6 雙優 {n(p.S6_better_pct)}%　S7 雙優 {n(p.S7_better_pct)}%　取捨 {n(p.tradeoff_pct)}
            %　邊界 {p.boundary_pct}%
          </div>
          中位差 {n(p.carbon_p50)} t　·　{n(p.energy_p50 / 10000)} 萬元
        </div>
      </div>
      <p className="mb-4 text-[11px]">
        每點代表一格，大小反映次數。Q1 減碳省費，Q2 增碳省費，Q3 增碳增費，Q4 減碳增費。配對圖以 S7
        為基準。
      </p>
      <div className="grid grid-cols-2 gap-6">
        <div>
          <b>減碳量分布　·　P05 / P50 / P95</b>
          <Bars h={x.carbon} color={ink} unit="tCO₂e" scale={1} />
          <Interval a={x.carbon_p05} b={x.carbon_p50} c={x.carbon_p95} max={700} color={ink} />
        </div>
        <div>
          <b>能源費節省分布　·　P05 / P50 / P95</b>
          <Bars h={x.energy} color={green} unit="萬元" scale={10000} />
          <Interval
            a={x.energy_p05 / 10000}
            b={x.energy_p50 / 10000}
            c={x.energy_p95 / 10000}
            max={550}
            color={green}
          />
        </div>
      </div>
      <h4 className="mt-5 font-bold">組織中案排序與風險比較　·　僅兩項組合策略有抽樣</h4>
      <table className="w-full text-left text-[11px] tabular-nums">
        <thead>
          <tr>
            {[
              "原序",
              "策略",
              "中案 t",
              "減量 SD",
              "節省 SD 萬",
              "雙達標",
              "平均值 Pareto",
              "待查",
            ].map((t) => (
              <th key={t}>{t}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {priority.map((z) => (
            <tr key={z.scenario} className="border-t border-[#E4E9EF]">
              <td>{z.within_case_screen_rank ?? "—"}</td>
              <td>{z.scenario}</td>
              <td>{n(z.fixed_middle_t)}</td>
              <td>{n(z.carbon_sd)}</td>
              <td>{z.energy_sd == null ? "—" : n(z.energy_sd / 10000)}</td>
              <td>{z.target_pct == null ? "—" : n(z.target_pct) + "%"}</td>
              <td>
                {z.pareto_means === "DOMINANT"
                  ? "兩項領先"
                  : z.pareto_means === "DOMINATED"
                    ? "兩項落後"
                    : z.pareto_means
                      ? "取捨"
                      : "—"}
              </td>
              <td>{z.technical_gap}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export function Heat({
  idx,
  change,
  profile,
}: {
  profile: string;
  idx: number;
  change: (i: number) => void;
}) {
  const [j, J] = useState(
    r.heat[0].tariffs.findIndex((_, i) => String(i) === sessionStorage.getItem("riskTariff")) < 0
      ? 8
      : Number(sessionStorage.getItem("riskTariff")),
  );
  const tariff = (i: number) => {
    J(i);
    sessionStorage.setItem("riskTariff", String(i));
  };
  const g = r.heat.find((z) => z.profile === profile)!;
  const max = g.cost[16][100];
  return (
    <div className={card} data-testid="heat">
      <div className="flex items-center justify-between">
        <h3 className={head}>年度節電與電價敏感度　·　{profile}</h3>
        <select
          aria-label="假設電價"
          className={control}
          value={j}
          onChange={(a) => tariff(Number(a.target.value))}
        >
          {g.tariffs.map((a, i) => (
            <option key={i} value={i}>
              {n(a)} 元/kWh
            </option>
          ))}
        </select>
      </div>
      {tiles([
        ["節電率", n(idx / 10, 1) + "%"],
        ["年度減量 · tCO₂e", n(g.carbon[idx], 3)],
        ["變動費節省 · 萬元", n(g.cost[j][idx] / 10000)],
        ["每噸節省 · 元", idx ? n(g.per_t[j].TWD_per_positive_t) : "—"],
      ])}
      <div className="grid grid-cols-2 gap-6">
        <div>
          <b>電價 × 節電率　·　點選色格調整</b>
          <svg
            viewBox="0 0 455 210"
            className="w-full text-[10px]"
            role="img"
            aria-label="節電電價熱力圖"
          >
            {g.cost.map((a, y) => (
              <g key={y}>
                {a.map((b, i) => (
                  <rect
                    key={i}
                    x={40 + i * 4}
                    y={10 + (16 - y) * 10}
                    width="4.1"
                    height="10.1"
                    style={{ cursor: "crosshair" }}
                    fill={"hsl(172 54% " + (96 - (b / max) * 69) + "%)"}
                    onClick={() => {
                      change(i);
                      tariff(y);
                    }}
                  >
                    <title>
                      {i / 10}% × {g.tariffs[y]} 元 · {n(b / 10000)} 萬
                    </title>
                  </rect>
                ))}
                {y % 4 === 0 && (
                  <text x="7" y={18 + (16 - y) * 10}>
                    {n(g.tariffs[y])}
                  </text>
                )}
              </g>
            ))}
            <circle cx={42 + idx * 4} cy={15 + (16 - j) * 10} r="4" fill="#172B4D" stroke="white" />
            <text x="40" y="197">
              0%
            </text>
            <text x="230" y="197">
              5%
            </text>
            <text x="420" y="197">
              10%
            </text>
          </svg>
          淺 → 深　變動費節省 0–{n(max / 10000)} 萬元
        </div>
        <div>
          <b>年度減量與節省關係　·　{n(g.tariffs[j])} 元/kWh</b>
          <svg
            viewBox="0 0 455 210"
            className="w-full text-[10px]"
            role="img"
            aria-label="年度節電減量關係"
          >
            <path d="M44 10V180H436" stroke="#CAD6E0" fill="none" />
            <text x="5" y="19">
              {n(max / 10000, 0)}
            </text>
            <polyline
              points={g.carbon
                .map(
                  (v, i) =>
                    44 + (390 * v) / g.carbon[100] + "," + (180 - (g.cost[j][i] / max) * 168),
                )
                .join(" ")}
              stroke={ink}
              strokeWidth="3"
              fill="none"
            />
            <circle
              cx={44 + (390 * g.carbon[idx]) / g.carbon[100]}
              cy={180 - (g.cost[j][idx] / max) * 168}
              r="5"
              fill={green}
            />
            <text x="43" y="197">
              0
            </text>
            <text x="374" y="197">
              {n(g.carbon[100])} t
            </text>
          </svg>
          縱軸為萬元，橫軸為 tCO₂e。確定性試算，不推估發生機率。
        </div>
      </div>
      <h4 className="mt-4 font-bold">資料蒐集優先順序</h4>
      {r.opportunities.map((x) => (
        <div key={x.priority}>
          {x.priority}　{x.scope}　·　{x.need}　·　{x.decision}
        </div>
      ))}
    </div>
  );
}
export function Audit({ rep }: { rep: boolean }) {
  return (
    <div className={card} data-testid="risk-audit">
      <h3 className={head}>碳排與成本資料查核　·　2025.1</h3>
      {rep ? (
        <>
          <p>
            Seed {r.design.seed}　·　原始 {r.design.n} 次。共同 u ∼ U(0,1) 同步控制 S1 10%、S3
            20%（僅 S6）、S4 15%、S5 25%。電耗獨立 U(0.4,1.5)，S2 固定 0.04/0.02。
          </p>
          <p>
            沿用 {r.bridge.pairs} 組整併。油量＝(整併 L − 適用 L × 替代率) × (1 − 0.1u)。節油 ×{" "}
            {n(r.bridge.wtw, 6)} ＋ 淨節電 × (發電＋0.1108) ＋ 冷媒減量 × 1300，合計 kg 再除千。
          </p>
          <p>
            減量與節省須同時達到 300 t 及 200 萬元才列為雙達標。研究門檻並非企業承諾。邊界容差為
            10⁻⁸ t 與 0.01 元。
          </p>
          <p>同 draw_id 一對一，先對應活動再比 S6 − S7。全樣對前半最大差與門檻如下。</p>
          {r.convergence.map((a) => (
            <div key={a.limit}>
              {a.limit === 2 ? "比例百分點" : a.limit < 10 ? "碳量 t" : "能源費 元"}　
              {n(a.worst, 3)} / {a.limit}　{a.passed ? "PASS" : "FAIL"}
            </div>
          ))}
          <div className="break-all">基準 draws.parquet　SHA-256 {r.draws_sha256}</div>
          <p>
            節油 × 25.4 ＋ 站電節省 × 單價 − 充電 × 單價。充電 2.67–12.47 元。時窗與設備可行性未核。
          </p>
        </>
      ) : (
        <p>
          K25 p.40 公司淨購電 × 假設節電率 × 電價。101 × 17
          個設定，缺分表與契約，不推估設備或投資優先度。
        </p>
      )}
      <p>
        台電場站 1.75–7.03 元/kWh。參考取中點，非平均或分位數。缺完整
        OPEX、CAPEX、壽命、殘值與折現率，MACC、NPV、ROI、回收期拒算。
      </p>
      <a className="underline" href={r.prices[0].station_source}>
        場站電價
      </a>
      {rep && (
        <>
          　
          <a className="underline" href={r.prices[0].charging_source}>
            充電價格
          </a>
          　
          <a
            className="underline"
            href="https://vipmbr.cpc.com.tw/mbwebs/showhistoryprice_oil.aspx"
          >
            柴油歷史牌價
          </a>
        </>
      )}
    </div>
  );
}
