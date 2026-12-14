import { useState, type ReactNode } from "react";
type IconName =
  | "overview"
  | "method"
  | "inventory"
  | "footprint"
  | "fleet"
  | "simulator"
  | "twin"
  | "audit"
  | "chevron"
  | "download"
  | "calendar"
  | "info"
  | "arrow"
  | "spark"
  | "bell"
  | "building"
  | "fuel"
  | "truck"
  | "box";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    overview: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    method: (
      <>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
        <path d="M8 7h8M8 11h6" />
      </>
    ),
    inventory: (
      <>
        <path d="M4 4h16v16H4z" />
        <path d="M8 9h8M8 13h8M8 17h5" />
      </>
    ),
    footprint: (
      <>
        <path d="M12 22c3-2 6-5 6-9a6 6 0 0 0-12 0c0 4 3 7 6 9Z" />
        <circle cx="12" cy="12" r="2" />
        <path d="M8 4 6 2M16 4l2-2" />
      </>
    ),
    fleet: (
      <>
        <path d="M3 17h18M5 17V8h10l4 4v5" />
        <path d="M15 8v4h4" />
        <circle cx="8" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
      </>
    ),
    simulator: (
      <>
        <path d="M4 6h16M7 12h10M10 18h4" />
        <circle cx="9" cy="6" r="2" />
        <circle cx="15" cy="12" r="2" />
        <circle cx="12" cy="18" r="2" />
      </>
    ),
    twin: (
      <>
        <circle cx="7" cy="7" r="3" />
        <circle cx="17" cy="17" r="3" />
        <path d="M9 9l6 6M17 7h-5M7 17h5" />
      </>
    ),
    audit: (
      <>
        <path d="M9 3h6l1 2h3v16H5V5h3l1-2Z" />
        <path d="m9 13 2 2 4-5" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
    download: (
      <>
        <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
        <path d="M5 20h14" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 8h.01" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </>
    ),
    spark: (
      <>
        <path d="m12 3 1.3 4.7L18 9l-4.7 1.3L12 15l-1.3-4.7L6 9l4.7-1.3L12 3Z" />
        <path d="m18 15 .7 2.3L21 18l-2.3.7L18 21l-.7-2.3L15 18l2.3-.7L18 15Z" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    building: (
      <>
        <path d="M4 21V5l8-3 8 3v16M9 21v-4h6v4" />
        <path d="M8 7h1M15 7h1M8 11h1M15 11h1" />
      </>
    ),
    fuel: (
      <>
        <path d="M5 21V4h10v17M3 21h14M8 8h4" />
        <path d="M15 7h2l2 3v7a2 2 0 0 0 2 2V9l-2-2" />
      </>
    ),
    truck: (
      <>
        <path d="M3 7h11v10H3zM14 11h4l3 3v3h-7z" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </>
    ),
    box: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 8 9 5 9-5v9l-9 5-9-5V8Z" />
        <path d="M12 13v9" />
      </>
    ),
  };
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

const navItems: { id: string; label: string; en: string; icon: IconName; code?: string }[] = [
  { id: "overview", label: "總覽儀表板", en: "Executive Overview", icon: "overview" },
  { id: "method", label: "專案與方法", en: "Project & Methodology", icon: "method" },
  { id: "inventory", label: "溫室氣體盤查", en: "GHG Inventory", icon: "inventory" },
  { id: "footprint", label: "服務碳足跡", en: "Service Carbon Footprint", icon: "footprint" },
  {
    id: "footprint-reference",
    label: "官方碳足跡參考",
    en: "Kerry Methodology & Evidence",
    icon: "method",
    code: "04-2",
  },
  { id: "fleet", label: "車隊分析與 ML", en: "Fleet Analytics & ML", icon: "fleet" },
  { id: "simulator", label: "減碳情境模擬", en: "Decarbonization Simulator", icon: "simulator" },
  { id: "twin", label: "碳數位孿生", en: "Carbon Digital Twin", icon: "twin" },
  { id: "audit", label: "資料品質與稽核", en: "Data Quality & Audit", icon: "audit" },
];

function Sidebar({ active, onNavigate }: { active: string; onNavigate: (id: string) => void }) {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-[240px] flex-col border-r border-[#DFE4EA] bg-white">
      <div className="flex h-[76px] items-center gap-3 border-b border-[#E8EBEF] px-5">
        <div className="grid h-9 w-9 place-items-center rounded-[10px] bg-[#172B4D] text-white">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path
              d="M4 15.5 8.2 11l3 2.8L17.8 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path d="M5 5v12h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </div>
        <div>
          <div className="text-[15px] font-bold tracking-[-0.01em] text-[#172B4D]">CarbonLens</div>
          <div className="mt-0.5 text-[10px] font-medium tracking-[0.08em] text-[#75849A]">
            LOGISTICS ANALYTICS
          </div>
        </div>
      </div>
      <div className="px-4 pt-5 text-[10px] font-semibold tracking-[0.12em] text-[#91A0B2]">
        WORKSPACE
      </div>
      <nav className="mt-2 overflow-y-auto flex-1 space-y-1 px-3">
        {navItems.map((item, index) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition ${active === item.id ? "bg-[#EAF3F8] text-[#1F6F9F]" : "text-[#5E6C84] hover:bg-[#F5F7FA] hover:text-[#172B4D]"}`}
          >
            <Icon name={item.icon} size={18} />
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-semibold">
                <span className="mr-1.5 text-[10px] opacity-60">
                  {item.code ?? String(index + (index > 4 ? 0 : 1)).padStart(2, "0")}
                </span>
                {item.label}
              </span>
            </span>
            {active === item.id && <span className="h-1.5 w-1.5 rounded-full bg-[#287BAF]" />}
          </button>
        ))}
      </nav>
      <div className="m-4 rounded-[10px] border border-[#E3E7EC] bg-[#F8FAFB] p-3">
        <div className="flex items-center gap-2 text-[11px] font-semibold text-[#52647A]">
          <span className="h-2 w-2 rounded-full bg-[#2BA77C]" />
          研究資料庫 · 2025
        </div>
        <div className="mt-2 flex items-center justify-between text-[10px] text-[#8A97A8]">
          <span>Gate A–D · CONDITIONAL</span>
          <span>2025.1</span>
        </div>
      </div>
    </aside>
  );
}

function CaseSelector({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <label className="flex items-center gap-2 rounded-lg border border-[#DCE2E8] bg-white px-3 py-2 text-xs text-[#5E6C84]">
      <span className="grid h-6 w-6 place-items-center rounded-md bg-[#EEF3F7] text-[#52647A]">
        <Icon name="building" size={14} />
      </span>
      <span className="hidden xl:inline">分析案例</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="cursor-pointer bg-transparent font-semibold text-[#172B4D] outline-none"
      >
        <option value="REP">REP-TW-25 · 代表性模擬企業</option>
        <option value="KERRY">KERRY-TW-25 · 公開資料重建</option>
      </select>
    </label>
  );
}

function Header({
  caseId,
  onCaseChange,
  profile,
  onProfileChange,
  framework,
  onFrameworkChange,
}: {
  caseId: string;
  onCaseChange: (value: string) => void;
  profile: string;
  onProfileChange: (value: string) => void;
  framework: string;
  onFrameworkChange: (value: string) => void;
}) {
  return (
    <header className="fixed left-[240px] right-0 top-0 z-20 flex h-[76px] items-center justify-between border-b border-[#DFE4EA] bg-white px-7">
      <div>
        <div className="text-[11px] font-medium text-[#7B899B]">2025 國內物流碳管理專案</div>
        <div className="mt-1 text-[13px] font-semibold text-[#172B4D]">
          Logistics Carbon Analytics
        </div>
      </div>
      <div className="flex items-center gap-2.5">
        <select
          aria-label="Emission Factor Profile"
          value={profile}
          onChange={(e) => onProfileChange(e.target.value)}
          className="rounded-lg border border-[#DCE2E8] bg-white px-2 py-2.5 text-[10px] font-semibold text-[#52647A]"
        >
          <option value="P0">P0 · 歷史基準</option>
          <option value="P1">P1 · 0.474 研究</option>
          <option value="P2">P2 · 0.466 敏感度</option>
        </select>
        <select
          aria-label="Accounting Framework"
          value={framework}
          onChange={(e) => onFrameworkChange(e.target.value)}
          className="rounded-lg border border-[#DCE2E8] bg-white px-2 py-2.5 text-[10px] font-semibold text-[#52647A]"
        >
          <option>ISO 14064-1</option>
          <option>ISO 14083</option>
          <option>ISO 14067</option>
        </select>
        <CaseSelector value={caseId} onChange={onCaseChange} />
        <button
          onClick={() => alert("研究與 Gate A–D 仍為 CONDITIONAL。資料封存驗收 PASS。")}
          aria-label="通知"
          className="relative grid h-10 w-10 place-items-center rounded-lg border border-[#DCE2E8] text-[#5E6C84] hover:bg-[#F5F7FA]"
        >
          <Icon name="bell" size={17} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#C95D59] ring-2 ring-white" />
        </button>
        <div className="ml-1 flex items-center gap-2 border-l border-[#E1E5EA] pl-3">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-[#E7EDF3] text-xs font-bold text-[#52647A]">
            YL
          </div>
          <div className="hidden text-xs xl:block">
            <div className="font-semibold text-[#172B4D]">永續分析師</div>
            <div className="text-[10px] text-[#91A0B2]">Consultant workspace</div>
          </div>
        </div>
      </div>
    </header>
  );
}

function StatusBadge({
  children,
  tone = "demo",
}: {
  children: ReactNode;
  tone?: "demo" | "success" | "warning";
}) {
  const tones = {
    demo: "bg-[#F0ECF8] text-[#795DB3]",
    success: "bg-[#E8F6F1] text-[#238865]",
    warning: "bg-[#FFF4E1] text-[#9C6B13]",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold tracking-[0.04em] ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

function KpiCard({
  label,
  value,
  unit,
  change,
  icon,
  color,
  note,
  unavailable,
}: {
  label: string;
  value: string;
  unit: string;
  change: string;
  icon: IconName;
  color: string;
  note: string;
  unavailable?: boolean;
}) {
  return (
    <article className="rounded-[10px] border border-[#E1E5EA] bg-white p-4">
      <div className="flex items-start justify-between">
        <div
          className="grid h-9 w-9 place-items-center rounded-lg"
          style={{ backgroundColor: `${color}14`, color }}
        >
          <Icon name={icon} size={18} />
        </div>
        <span
          className={`rounded px-2 py-1 text-[10px] font-semibold ${unavailable ? "bg-[#F1F3F5] text-[#7F8B99]" : change.startsWith("−") ? "bg-[#E8F6F1] text-[#238865]" : "bg-[#F2F4F7] text-[#5E6C84]"}`}
        >
          {unavailable ? "未核算" : change}
        </span>
      </div>
      <div className="mt-3 text-[12px] font-medium text-[#6B778C]">{label}</div>
      <div className="mt-1 flex items-end gap-1.5">
        <span
          className={`text-[24px] font-bold tracking-[-0.03em] ${unavailable ? "text-[#A6AFBB]" : "text-[#172B4D]"}`}
        >
          {value}
        </span>
        <span className="mb-1 text-[11px] text-[#7B899B]">{unit}</span>
      </div>
      <div className="mt-2 border-t border-[#EEF0F3] pt-2 text-[10px] text-[#8995A5]">{note}</div>
    </article>
  );
}

function Card({
  title,
  subtitle,
  children,
  className = "",
  action,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  action?: ReactNode;
}) {
  return (
    <section className={`rounded-[10px] border border-[#E1E5EA] bg-white ${className}`}>
      <div className="flex items-start justify-between px-5 pb-3 pt-4">
        <div>
          <h2 className="text-[14px] font-bold text-[#172B4D]">{title}</h2>
          {subtitle && <p className="mt-1 text-[10px] text-[#8995A5]">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

import { useEffect, useMemo } from "react";
import {
  loadData,
  meta,
  where,
  one,
  sum,
  ratio,
  n,
  ton,
  pct,
  fmt,
  org,
  chain,
  cfp,
  ref,
  fwNames,
  download,
  selectData,
  type Row,
  type Rows,
} from "./adapter";
import tabs from "./tabs.json";
import Reference from "./KerryOfficialReferencePage";
import Sankey from "./components/InteractiveSankey";
import { lazy, Suspense } from "react";
const Heat = lazy(() => import("./Risk").then((x) => ({ default: x.Heat })));
const Joint = lazy(() => import("./Risk").then((x) => ({ default: x.Joint })));
const blue = "#287BAF",
  teal = "#299D89",
  yellow = "#C49A46",
  violet = "#795DB3",
  red = "#C95D59";
const palette = [blue, teal, yellow, violet, red];
const missing =
  "NOT_CALCULATED · 缺逐車逐趟、託運重量及距離、自營與委外歸屬、服務契約、場站分表及作業分配，無法確認功能單位和參考流。年度油電、營收與 S4 節電假設均不可替代。";
const report = (path: string, label: string) => (
  <a className="report" target="_blank" rel="noreferrer" href={ref + path}>
    {label} ↗
  </a>
);
function Box({
  title,
  caption,
  children,
}: {
  title: string;
  caption?: string;
  children: ReactNode;
}) {
  return (
    <section className="box">
      <div className="mb-4">
        <h2>{title}</h2>
        {caption && <div className="sub">{caption}</div>}
      </div>
      {children}
    </section>
  );
}
function Metric({
  label,
  value,
  unit,
  note,
  color = blue,
}: {
  label: string;
  value: string;
  unit: string;
  note: string;
  color?: string;
}) {
  return (
    <article className="box">
      <div className="flex items-center gap-2 font-semibold text-[#52647A]">
        <i className="h-2 w-2 rounded-sm" style={{ background: color }} />
        {label}
      </div>
      <div className="mt-2">
        <strong className="metric">{value}</strong> <span className="sub">{unit}</span>
      </div>
      <div className="sub mt-2 border-t border-[#edf0f4] pt-2">{note}</div>
    </article>
  );
}
function Bars({
  rows,
  label,
  x,
  color = blue,
  d = 2,
}: {
  rows: Rows;
  label: string;
  x: string;
  color?: string;
  d?: number;
}) {
  const data = rows.filter((r) => Number.isFinite(r[x]));
  const max = Math.max(...data.map((r) => Math.abs(r[x])), 1e-10);
  return data.length ? (
    <div className="space-y-2.5">
      {data.map((r, i) => (
        <div
          key={i}
          className="grid grid-cols-[minmax(115px,30%)_1fr_100px] items-center gap-2 text-[11px]"
          title={r[label] + " · " + fmt(r[x])}
        >
          <span className="truncate">{r[label]}</span>
          <div className="rounded-sm bg-[#f1f4f7]">
            <div
              className="bar"
              style={{
                width: (Math.abs(r[x]) * 100) / max + "%",
                background: r[x] < 0 ? red : color,
              }}
            />
          </div>
          <b className="text-right">{n(r[x], d)}</b>
        </div>
      ))}
    </div>
  ) : (
    <p className="sub">本口徑無有效觀測。</p>
  );
}
function Grid({ rows }: { rows: Rows }) {
  if (!rows.length) return <p className="sub">沒有符合篩選條件的紀錄。</p>;
  const keys = Object.keys(rows[0]);
  return (
    <div className="max-h-96 overflow-auto">
      <table className="griddata">
        <thead>
          <tr>
            {keys.map((k) => (
              <th key={k}>{k}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {keys.map((k) => (
                <td key={k} className={typeof r[k] === "number" ? "text-right" : ""}>
                  {fmt(r[k])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function Dataset({ id, rows, ctx }: { id: string; rows: Rows; ctx: Row }) {
  const [q, Q] = useState(""),
    [page, Page] = useState(0),
    [filters, F] = useState<Row>({});
  const spec = meta[id];
  const fields = [
    "accounting_framework",
    "period",
    "facility_id",
    "vehicle_type",
    "route",
    "control",
    "scheme",
    "purpose",
    "model_id",
    "dimension",
    "scenario",
    "level",
    "kind",
    "method",
    "price_case",
    "framework",
    "category_id",
    "scope",
  ];
  const result = rows.filter(
    (r) =>
      Object.entries(filters).every(([k, v]) => !v || String(r[k]) === v) &&
      (!q || Object.values(r).join(" ").toLowerCase().includes(q.toLowerCase())),
  );
  return (
    <section className="box" data-table={id}>
      <div className="panel">
        <div>
          <h2>
            {spec.title} <span className="sub ml-2">{spec.unit}</span>
          </h2>
          <p className="sub">{spec.note}</p>
        </div>
        <button
          className="control"
          onClick={() => download(id, result, { ...ctx, filters, search: q })}
        >
          下載 JSON ↓
        </button>
      </div>
      <div className="my-3 flex flex-wrap gap-2">
        <input
          className="control w-36"
          placeholder="搜尋此表"
          aria-label={id + "搜尋"}
          value={q}
          onChange={(e) => {
            Q(e.target.value);
            Page(0);
          }}
        />
        {fields.map((k) => {
          if (!(k in rows[0])) return null;
          const values = [...new Set(rows.map((r) => r[k]).filter((v) => v != null))].sort();
          return (
            values.length > 1 && (
              <select
                className="control max-w-48"
                key={k}
                aria-label={id + " " + k}
                value={filters[k] || ""}
                onChange={(e) => {
                  F({ ...filters, [k]: e.target.value });
                  Page(0);
                }}
              >
                <option value="">{k} · 全部</option>
                {values.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            )
          );
        })}
      </div>
      <Grid rows={result.slice(page * 10, page * 10 + 10)} />
      <div className="panel mt-3 sub">
        <div className="max-w-[75%]">
          {result.length} 筆 · {spec.rule}　
          {spec.sources.map((f) => (
            <span key={f}>{report(f, f.split("/").pop()!)} </span>
          ))}
        </div>
        {result.length > 10 && (
          <div>
            <button className="control" disabled={page === 0} onClick={() => Page(page - 1)}>
              上一頁
            </button>
            　{page + 1} / {Math.ceil(result.length / 10)}　
            <button
              className="control"
              disabled={(page + 1) * 10 >= result.length}
              onClick={() => Page(page + 1)}
            >
              下一頁
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
function Relation() {
  return (
    <Box
      title="架構關聯 · Accounting Framework Relationship"
      caption="組織按營運控制盤查。以下兩種服務檢視跨越控制邊界，結果不可互加。"
    >
      <div className="grid grid-cols-[1fr_12%_1fr_17%_1fr] items-center text-center font-semibold">
        <div className="space-y-2">
          {["Road TOC · 道路", "其他適用 TOC", "HOC · 場站"].map((x) => (
            <div key={x} className="rounded-md bg-[#eaf3f8] p-2 text-[#246b95]">
              {x}
            </div>
          ))}
        </div>
        <div className="sub border-b-2 border-[#287baf]">組成 →</div>
        <div className="rounded-lg bg-[#e6f5f0] p-4 text-[#16705e]">
          ISO 14083 · 運輸鏈
          <br />
          能源使用、供應與逸散
        </div>
        <div className="sub border-b-2 border-dashed border-[#795db3]">僅經相容性審查 →</div>
        <div className="rounded-lg bg-[#f1eef9] p-4 text-[#7356a1]">
          ISO 14067 · Partial CFP
          <br />
          原料取得、服務、末端
        </div>
      </div>
      <p className="sub mt-4">
        Road TOC 屬於 ISO
        14083。跨標準重用前逐一核對服務、功能單位、參考流、數據品質、係數、GWP、分配及生命週期。Taiwan
        PCR 22-009 v3.0 僅供歷史研究，現行資格未核實。
      </p>
    </Box>
  );
}
const matrix = [
  ["車輛直接燃燒", "IIII"],
  ["車載冷媒逸散", "CCCC"],
  ["空車回程", "IIII"],
  ["委外道路運輸", "IIII"],
  ["道路能源上游", "IIII"],
  ["場站能源消耗", "EIII"],
  ["場站能源供應", "EIII"],
  ["場站冷媒逸散", "EIII"],
  ["物流方包裝耗材", "EEII"],
  ["棧板資本財製造", "EEEC"],
  ["棧板日常使用", "EECC"],
  ["棧板例行維修", "EECC"],
  ["棧板退役", "EECC"],
  ["棧板清運", "EECC"],
  ["棧板末端處理", "EECC"],
  ["車輛例行保養耗材", "EEII"],
  ["焚化、掩埋與運輸", "EEIC"],
  ["回收處理與避免排放扣抵", "EEEE"],
  ["適用廢水處理", "EEII"],
  ["商品本身生命週期", "EEEE"],
];
function Boundary() {
  return (
    <Box
      title="系統邊界 · Boundary Alignment Matrix"
      caption="I 涵蓋、C 須逐項核對、E 本研究排除。此處描述方法涵蓋，實際核算狀態另列於年度表與缺口清冊。"
    >
      <table className="griddata">
        <thead>
          <tr>
            {[
              "項目",
              "Road TOC — ISO 14083",
              "ISO 14083 — Transport Chain",
              "ISO 14067 — Service CFP",
              "Taiwan PCR — Historical",
            ].map((k) => (
              <th key={k}>{k}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {matrix.map(([k, s]) => (
            <tr key={k}>
              <td>{k}</td>
              {s.split("").map((v, i) => (
                <td
                  key={i}
                  style={{ color: v === "C" ? "#966411" : v === "I" ? "#18765f" : "#747f91" }}
                >
                  {v === "C" ? "Conditional" : v === "I" ? "Included" : "Excluded"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 sub">
        只反映研究採用範圍。站表扣除車充，空車不增噸公里。冷媒另列非能源。物流方包材與託運方自備分開。棧板製造篩選不加回基線。
        {report("stages/02/evidence/methods/PCR_APPLICABILITY_REPORT.md", "PCR 原件核對")}
      </div>
    </Box>
  );
}
type Data = Record<string, Rows>;
function Lookup({ mode, profile }: { mode: string; profile: string }) {
  const [rows, set] = useState<Rows>([]),
    [status, msg] = useState("");
  return (
    <Box
      title={mode === "ticket" ? "查詢單票分配" : "查詢測試集異常排序"}
      caption={
        mode === "ticket"
          ? "REP · 依完整 shipment_id 查詢。本機明細以 kgCO₂e 顯示，分開列出兩軌。"
          : "Stage 06 · 依原測試集與分數排序，篩選值精確比對。"
      }
    >
      <form
        className="flex flex-wrap gap-2 mb-3"
        onSubmit={async (e) => {
          e.preventDefault();
          const q = new URLSearchParams({ mode, profile, case: "REP" });
          new FormData(e.currentTarget).forEach((v, k) => q.set(k, String(v)));
          msg("查詢中…");
          set([]);
          try {
            const res = await fetch("/lookup?" + q);
            if (!res.ok) throw Error();
            const x = await res.json();
            if (!Array.isArray(x)) throw Error();
            set(x);
            msg(x.length ? "" : "查無符合資料");
          } catch {
            msg("BLOCKED · 請確認輸入格式與本機 serve.py 明細服務。");
          }
        }}
      >
        {mode === "ticket" ? (
          <input
            className="control w-64"
            name="shipment_id"
            aria-label="運單編號"
            required
            pattern="[0-9a-zA-Z_\-]+"
            placeholder="shipment_id"
          />
        ) : (
          <>
            <select className="control" name="method">
              <option>isolation_forest</option>
              <option>residual_mad</option>
            </select>
            {["vehicle_id", "vehicle_type", "route", "record_date"].map((k) => (
              <input
                key={k}
                name={k}
                className="control w-32"
                type={k === "record_date" ? "date" : "text"}
                placeholder={k}
              />
            ))}
            <select name="flag" className="control">
              <option value="">全部旗標</option>
              <option>true</option>
              <option>false</option>
            </select>
            <select name="sort" className="control">
              <option>score</option>
              <option>date</option>
              <option>residual</option>
            </select>
            <select className="control" name="limit" defaultValue="25">
              {[10, 25, 50, 100].map((i) => (
                <option key={i}>{i}</option>
              ))}
            </select>
          </>
        )}
        <button className="control">查詢明細</button>
      </form>
      {status}
      {rows.length > 0 && <Grid rows={rows} />}
    </Box>
  );
}
function Gases({ rows }: { rows: Rows }) {
  const [gas, G] = useState(rows[0].gas),
    [mass, M] = useState(""),
    [v, V] = useState("AR6");
  const x = one(rows, { gas });
  const factor = v === "AR6" ? x.ar6_gwp : Math.round((x.baseline_kg / x.gas_kg) * 1e6) / 1e6;
  return (
    <Box
      title="氣體換算 · 展示試算"
      caption="Q02 · 僅原氣體 kg × GWP100。AR5 由已表徵質量比核對，拒絕內含 CO₂e 的係數。結果不寫回清冊。"
    >
      <div className="flex items-center gap-4">
        <select className="control" value={gas} onChange={(e) => G(e.target.value)}>
          {rows.map((x) => (
            <option key={x.gas}>{x.gas}</option>
          ))}
        </select>
        <select className="control" value={v} onChange={(e) => V(e.target.value)}>
          <option>AR5</option>
          <option>AR6</option>
        </select>
        <input
          type="number"
          min="0"
          className="control"
          aria-label="氣體質量"
          placeholder="kg gas"
          value={mass}
          onChange={(e) => M(e.target.value)}
        />{" "}
        × {fmt(factor)} ={" "}
        <b className="text-lg">
          {mass.trim() && Number(mass) >= 0 ? n(Number(mass) * factor) : "—"} kgCO₂e
        </b>
      </div>
    </Box>
  );
}
function OrgFlow({ db, id, p }: { db: Data; id: "KERRY-TW-25" | "REP-TW-25"; p: string }) {
  const amounts = Object.fromEntries(db.scope.map((r) => [r.scope, r.known_t]));
  const total = sum(db.scope, "known_t")!;
  const nodes = [{ id: "total", label: "已知小計", layer: 2 }];
  const links = db.scope.map((r) => {
    nodes.push({ id: "scope:" + r.scope, label: "Scope " + r.scope, layer: 1 });
    return {
      source: "scope:" + r.scope,
      target: "total",
      value: r.known_t,
      scope: r.scope,
      emission_source: null as string | null,
      share_of_case_pct: (r.known_t * 100) / total,
      share_of_scope_pct: 100,
    };
  });
  db.gas
    .filter((r) => r.kg > 0)
    .forEach((r, i) => {
      const label =
        r.gas + " · C" + r.iso_category + (r.scope3_category ? " / " + r.scope3_category : "");
      nodes.push({ id: "gas" + i, label, layer: 0 });
      links.push({
        source: "gas" + i,
        target: "scope:" + r.scope,
        value: r.kg / 1000,
        scope: r.scope,
        emission_source: label,
        share_of_case_pct: r.kg / (10 * total),
        share_of_scope_pct: r.kg / (10 * amounts[r.scope]),
      });
    });
  return (
    <Box
      title="排放流向 · 氣體與類別 → Scope → 年度小計"
      caption="tCO₂e · 移入查看占比，點選固定。CO₂e 指已表徵的排放池。"
    >
      <Sankey
        caseId={id}
        caseData={{
          nodes,
          links,
          scope_totals_tco2e: amounts,
          gate: "CONDITIONAL",
          total_tco2e: total,
          data_nature: p,
          zero_pools: [],
        }}
      />
    </Box>
  );
}
function Profile({ db, fw }: { db: Data; fw: string }) {
  const total = one(db.total, { accounting_framework: fw });
  const hot = where(db.hot, { accounting_framework: fw })
    .filter((x) => x.kg > 0)
    .sort((a, b) => b.kg - a.kg);
  const parts =
    fw === org
      ? db.scope.map((r) => ({ label: "Scope " + r.scope, t: r.known_t }))
      : fw === cfp
        ? db.life.map((r) => ({ label: r.lifecycle_stage, t: r.kg / 1000 }))
        : ["TOC", "HOC"].map((k) => ({
            label: k,
            t: ton(sum(where(db.cat, { kind: k }), "kgco2e"))!,
          }));
  let offset = 0;
  if (total.known_t == null) return <p className="banner">{missing}</p>;
  return (
    <div className="grid grid-cols-[5fr_7fr] gap-4">
      <Box title={fwNames[fw] + " · 已知排放構成"} caption="2025 年 · tCO₂e">
        <div className="flex items-center justify-around gap-3 py-4">
          <svg className="w-[45%] max-w-48" viewBox="0 0 160 160">
            {parts.map(({ label, t }, i) => {
              const w = (t / total.known_t) * 100,
                off = offset;
              offset += w;
              return (
                <circle
                  key={label}
                  cx="80"
                  cy="80"
                  r="66"
                  pathLength="100"
                  stroke={palette[i]}
                  fill="none"
                  strokeWidth="17"
                  strokeDasharray={w + " " + (100 - w)}
                  strokeDashoffset={-off}
                  transform="rotate(-90 80 80)"
                >
                  <title>{label + " " + n(t)}</title>
                </circle>
              );
            })}
            <text x="80" y="80" textAnchor="middle" fontWeight="bold" fontSize="15" fill="#172b4d">
              {n(total.known_t, 2)}
            </text>
            <text x="80" y="99" textAnchor="middle" fontSize="10" fill="#64758b">
              tCO₂e
            </text>
          </svg>
          <div>
            {parts.map((x, i) => (
              <div className="py-2" key={x.label}>
                <span style={{ color: palette[i] }}>● </span>
                {x.label}
                <div className="font-bold">
                  {n(x.t)}　{pct(x.t / total.known_t)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Box>
      <Box title="主要排放源 · Pareto" caption="前六項 · tCO₂e，依已知排放排序">
        <Bars
          rows={hot.slice(0, 6).map((x) => ({ ...x, t: x.kg / 1000 }))}
          label="emission_source"
          x="t"
        />
        <p className="sub mt-3">
          前六項以內累計占比　{pct(hot[Math.min(5, hot.length - 1)].cumulative)}
        </p>
      </Box>
    </div>
  );
}
function Trend({ rows }: { rows: Rows }) {
  const sorted = [...rows].sort((a, b) => a.month.localeCompare(b.month));
  const high = Math.max(...rows.map((x) => x.known_t)) * 1.1;
  return (
    <Box title="組織月度趨勢 · Monthly inventory" caption="ISO 14064-1 · tCO₂e">
      <svg viewBox="0 0 1000 165" className="w-full" role="img" aria-label="組織月度排放">
        {[0, 0.5, 1].map((k) => (
          <g key={k}>
            <text x={0} y={139 - k * 106} fill="#697990">
              {n(k * high, 0)}
            </text>
            <path d={"M40 " + (135 - k * 106) + " h950"} stroke="#e8edf2" />
          </g>
        ))}
        <polyline
          points={sorted
            .map((r, i) => 65 + i * 81 + "," + (135 - (r.known_t / high) * 106))
            .join(" ")}
          fill="none"
          stroke={blue}
          strokeWidth="2"
        />
        {sorted.map((r, i) => (
          <g key={i} fill={blue}>
            <circle cx={65 + i * 81} cy={135 - (r.known_t / high) * 106} r="4">
              <title>{n(r.known_t)}</title>
            </circle>
            <text x={65 + i * 81} y={124 - (r.known_t / high) * 106} textAnchor="middle">
              {n(r.known_t, 1)}
            </text>
            <text x={65 + i * 81} y={157} textAnchor="middle" fill="#697990">
              {i + 1} 月
            </text>
          </g>
        ))}
      </svg>
    </Box>
  );
}
function Service({ db, p }: { db: Data; p: string }) {
  const cat = (k: string) => where(db.cat, { kind: k });
  const service = [
    ...["TOC", "HOC"].map((k) => ({
      k,
      kg: sum(cat(k), "kgco2e")!,
      den: sum(cat(k), "quantity")!,
    })),
    ...[chain, cfp].map((k) => {
      const r = one(db.total, { accounting_framework: k });
      return { k, kg: r.known_kg, den: r.denominator_tkm };
    }),
  ];
  return (
    <>
      <div className="stats">
        {service.map(({ k, kg, den }, i) => (
          <div className="box" key={k}>
            <h3 style={{ color: palette[i] }}>
              {["Road TOC", "HOC 場站", "ISO 14083 運輸鏈", "ISO 14067 部分 CFP"][i]}
            </h3>
            <span className="metric">{n(ton(kg))}</span> tCO₂e
            <div className="mt-2 border-t border-slate-100 pt-2">
              <b>{n(ratio(kg, den), 6)}</b> kgCO₂e/{i === 1 ? "t" : "tkm"}
            </div>
            <div className="sub">
              {["道路實載", "出站處理", "實載工程里程", "歷史 PCR 零擔"][i]} · {n(den)}{" "}
              {i === 1 ? "t" : "tkm"}
              <br />
              REP-TW-25 · 2025 · {p} · PARTIAL
            </div>
          </div>
        ))}
      </div>
      <p className="sub">
        分子為各欄小計轉 kgCO₂e。N18–N23 · {report(meta.cat.sources[0], "TOC／HOC")}　
        {report(meta.total.sources[0], "運輸鏈與服務")}　SFD、DAF 未驗證，工程里程強度與 PCR
        功能單位不得排名。
      </p>
    </>
  );
}
function Freight() {
  return (
    <Box
      title="運輸活動與功能單位 · Freight Activity Methodology"
      caption="歷史 PCR 22-009 v3.0 · 1 t 貨物運送 1 km。參考流含適用運輸、能源、節點與材料份額。"
    >
      <Grid
        rows={[
          {
            服務: "整車 N21",
            方法: "Σ 客戶託運距離 × 對應累計重量",
            限制: "無整車契約分母，不產生強度",
          },
          {
            服務: "跨區零擔 N22",
            方法: "該群年度貨重 × 相應車輛每趟平均行駛距離",
            限制: "無獨立跨區契約與母體，拒絕細分",
          },
          {
            服務: "同區零擔 N22",
            方法: "同區分組，依同年度貨重和對應趟次里程計算",
            限制: "無獨立同區分母，不按站名拆分",
          },
        ]}
      />
      <p className="sub mt-2">
        空車回程併入作業池，不增加實載 tkm。共載按元素活動量分配。不得由多票推定契約。
        {report("stages/02/evidence/methods/FUNCTIONAL_UNIT_SPECIFICATION.md", "功能單位規格")}
      </p>
    </Box>
  );
}
function ML({ db, tab }: { db: Data; tab: string }) {
  const [measure, set] = useState("ROC"),
    [scheme, S] = useState("temporal");
  const sel = (
    <select className="control mb-4" value={scheme} onChange={(e) => S(e.target.value)}>
      <option>temporal</option>
      <option>grouped_vehicle</option>
    </select>
  );
  if (tab === "segment") {
    const extent = (k: string) => Math.max(...db.points.map((x) => Math.abs(x[k])));
    const a = extent("pc1"),
      b = extent("pc2");
    return (
      <div className="grid grid-cols-2 gap-4">
        <Box title="車輛投影 · PC1 × PC2" caption="顏色代表 K-means 群組，懸停可查車號">
          <svg viewBox="0 0 420 240">
            <path d="M10 120H410M210 10V230" stroke="#dae2eb" />
            {db.points.map((x) => (
              <circle
                key={x.vehicle_id}
                cx={210 + (x.pc1 / a) * 187}
                cy={120 - (x.pc2 / b) * 108}
                r={4}
                fill={palette[x.cluster % 5]}
                opacity=".75"
              >
                <title>{x.vehicle_id + " · 群 " + x.cluster}</title>
              </circle>
            ))}
          </svg>
        </Box>
        <Box title="主成分解釋率" caption="占比 · %">
          <Bars
            rows={db.pca.map((x) => ({ name: "PC" + x.component, v: x.share * 100 }))}
            label="name"
            x="v"
            color={teal}
          />
        </Box>
      </div>
    );
  }
  if (tab === "prediction")
    return (
      <Box
        title="測試誤差 · MAE"
        caption="實耗目標，單位 L。下表另列 normal-v1、未見車與路線支援域。"
      >
        {sel}
        <Bars
          rows={where(db.model, { scheme, purpose: "actual", partition: "test" })}
          label="model_id"
          x="mae_l"
          d={3}
        />
      </Box>
    );
  if (tab === "interval")
    return (
      <Box
        title="校準區間命中率 · %"
        caption="按用途、車型分組。未見車 normal-v1 區間禁止放行，年度不得加總。"
      >
        {sel}
        <Bars
          rows={where(db.width, { scheme }).map((r) => ({
            group: r.purpose + " · " + r.vehicle_type,
            rate: r.coverage * 100,
          }))}
          x="rate"
          label="group"
          color={teal}
        />
      </Box>
    );
  if (tab === "anomaly")
    return (
      <Box
        title="異常審查 · 僅供人工排序"
        caption="藍色 Isolation Forest，綠色 MAD。ROC 橫軸為偽陽性率，PR 橫軸為召回率。兩軸皆為 0–1。"
      >
        <select value={measure} className="control" onChange={(e) => set(e.target.value)}>
          <option>ROC</option>
          <option>PR</option>
        </select>
        <svg viewBox="0 0 410 180" className="mx-auto max-w-xl">
          <path d="M10 10V170H400" stroke="#9aafc2" fill="none" />
          {db.iforest.map((r, i) => (
            <polyline
              key={i}
              strokeWidth="1.5"
              fill="none"
              stroke={palette[i]}
              points={where(db.curve, { method: r.method, curve: measure })
                .map((x) => 10 + 390 * x.x + "," + (170 - 160 * x.y))
                .join(" ")}
            />
          ))}
        </svg>
      </Box>
    );
  if (tab === "interpretation")
    return (
      <Box title="擾動前後 MAE 差距 · L" caption="描述模型依賴，不代表因果">
        <Bars rows={db.importance} label="feature" x="delta_mae_l" d={4} />
      </Box>
    );
  if (tab === "eda")
    return (
      <div className="stats">
        {["trips", "vehicle_km", "empty_rate", "load_rate"].map((k, i) => (
          <Metric
            key={k}
            label={["全年趟次", "行駛里程", "空車率", "裝載率"][i]}
            value={i < 2 ? n(db.roads[0][k], 0) : pct(db.roads[0][k])}
            unit={["趟", "km", "", ""][i]}
            color={palette[i]}
            note="含承攬 · 工程口徑"
          />
        ))}
      </div>
    );
  return null;
}
function Tornado({ rows }: { rows: Rows }) {
  const groups = [...new Set(rows.map((x) => x.parameter))]
    .map((name) => {
      const vals = where(rows, { parameter: name })
        .map((r) => r.saving_kg / 1000)
        .filter(Number.isFinite);
      return { name, a: Math.min(...vals), b: Math.max(...vals) };
    })
    .sort((i, j) => j.b - j.a - i.b + i.a);
  if (!groups.length) return <p className="banner">NOT_CALCULATED · 單因子實驗僅有 P1。</p>;
  const min = Math.min(...groups.map((x) => x.a)),
    max = Math.max(...groups.map((x) => x.b));
  return (
    <Box title="S6 · Tornado Chart" caption="P1 原實驗，各參數的最小至最大減量 · tCO₂e，按跨度排序">
      {groups.map((g) => (
        <div className="grid grid-cols-[170px_80px_1fr_80px] items-center gap-4 py-2" key={g.name}>
          <span>{g.name}</span>
          <b>{n(g.a, 2)}</b>
          <div className="bg-[#f3f6f8]">
            <div
              className="bar"
              style={{
                background: teal,
                marginLeft: (100 * (g.a - min)) / (max - min) + "%",
                width: (100 * (g.b - g.a)) / (max - min) + "%",
              }}
            />
          </div>
          <b>{n(g.b, 2)}</b>
        </div>
      ))}
    </Box>
  );
}
function Scenarios({
  db,
  p,
  fw,
  kerry,
  tab,
}: {
  db: Data;
  p: string;
  fw: string;
  kerry: boolean;
  tab: string;
}) {
  const [s, S] = useState(kerry ? "S4" : "S6"),
    [level, L] = useState("middle"),
    [idx, I] = useState(50);
  const reg = kerry
    ? [{ canonical_scenario_id: "S4", zh: "年度節電" }]
    : db.strategies.filter((x) => x.role !== "trial");
  const sims = where(db.sim, { accounting_framework: fw });
  const rows = where(sims, { level }).filter((x) =>
    reg.some((t) => t.canonical_scenario_id === x.scenario),
  );
  const choice = sims.find((x) => x.scenario === s && x.level === (s === "S0" ? "base" : level));
  const fixed = tab === "joint" || tab === "cost" || tab === "decision";
  if (kerry && ["uncertainty", "joint"].includes(tab))
    return (
      <p className="banner">NOT_CALCULATED · 僅有節電率 × 電價敏感度，無企業機率分布或策略配對。</p>
    );
  if (!kerry && tab === "joint") return <Joint fw={fw} profile={p} />;
  if (kerry && ["sensitivity", "cost", "scenario"].includes(tab))
    return (
      <>
        <Box title="S4 年度節電率" caption="只查已發布的試算格點，未取得企業契約電價。">
          <label>
            節電 {n(idx / 10, 1)}%　
            <input
              className="w-2/3 align-middle"
              aria-label="節電率"
              type="range"
              min="0"
              max="100"
              value={idx}
              onChange={(e) => I(+e.target.value)}
            />
          </label>
        </Box>
        <Heat profile={p} idx={idx} change={I} />
      </>
    );
  if (tab === "sensitivity")
    return <Tornado rows={where(db.oat, { scenario: "S6", framework: fw })} />;
  if (tab === "uncertainty")
    return (
      <Box
        title="S6 / S7 · 減量抽樣區間"
        caption="既有配對抽樣，P05 至 P95 為情境分布，不能當作保證值。"
      >
        <Grid
          rows={where(db.mc, { framework: fw }).map(
            ({ scenario, n, p05_t, p50_t, p95_t, passed }) => ({
              scenario,
              n,
              p05_t,
              p50_t,
              p95_t,
              passed,
            }),
          )}
        />
      </Box>
    );
  if (fixed)
    return (
      <p className="banner">
        {kerry ? "僅 S4 年度節電假設。" : "S6 含電動化，S7 不含，S8 循環措施獨立。"}{" "}
        限變動能源費。缺設備投資、維保與資金條件，拒算回收期及 NPV。
      </p>
    );
  return (
    <Box
      title="年度策略比較 · 已知減量"
      caption="相同涵蓋池比較，正值為減量，紅色為增排。主策略與子策略不可相加。"
    >
      <div className="flex gap-2 mb-4">
        <select className="control" aria-label="策略" value={s} onChange={(e) => S(e.target.value)}>
          {reg.map((r) => (
            <option key={r.canonical_scenario_id} value={r.canonical_scenario_id}>
              {r.canonical_scenario_id} · {r.zh}
            </option>
          ))}
        </select>
        <select
          className="control"
          aria-label="程度"
          value={level}
          onChange={(e) => L(e.target.value)}
        >
          <option value="low">低案</option>
          <option value="middle">中案</option>
          <option value="high">高案</option>
        </select>
      </div>
      {choice?.known_kg != null ? (
        <div className="stats mb-4">
          {["base_kg", "known_kg", "comparable_reduction_kg", "reduction_pct"].map((k, i) => (
            <Metric
              key={k}
              color={palette[i]}
              label={["基準", "情境小計", "可比減量", "減量率"][i]}
              value={n(i === 3 ? choice[k] : ton(choice[k]))}
              unit={i === 3 ? "%" : "tCO₂e"}
              note={s + " · " + choice.level + " · " + choice.status}
            />
          ))}
        </div>
      ) : (
        <p className="banner">BLOCKED · {choice?.limit || "此組合沒有已發布的完整可比值。"}</p>
      )}
      <Bars
        rows={rows
          .filter(
            (x) =>
              kerry ||
              db.strategies.some(
                (t) => t.canonical_scenario_id === x.scenario && t.role === "main",
              ),
          )
          .map((r) => ({ scenario: r.scenario + " · tCO₂e", t: ton(r.comparable_reduction_kg) }))}
        label="scenario"
        x="t"
        color={teal}
      />
    </Box>
  );
}
function Resources({ db }: { db: Data }) {
  return (
    <div className="stats">
      {[
        ["pack", "used_kg", "包材耗用", "kg"],
        ["pallet", "quantity", "棧板週轉", "次"],
        ["water", "discharge_m3", "排水", "m³"],
        ["waste", "quantity", "廢棄物流向", "kg"],
      ].map(([k, x, label, u], i) => (
        <Metric
          key={k}
          label={label}
          value={n(sum(db[k], x), i === 1 ? 0 : 2)}
          unit={u}
          color={palette[i]}
          note="原量分開呈現，不推算替代效益"
        />
      ))}
    </div>
  );
}
function Workspace({
  all,
  who,
  p,
  fw,
  page,
  back,
}: {
  all: Data;
  who: string;
  p: string;
  fw: string;
  page: string;
  back: () => void;
}) {
  const sections = (tabs as Record<string, string[][]>)[page] || [];
  const [tab, change] = useState(
    () => sessionStorage.getItem("current-" + page) || sections[0]?.[0] || "",
  );
  const db = useMemo(() => selectData(all, who, p), [all, who, p]);
  const kerry = who === "KERRY",
    id = kerry ? "KERRY-TW-25" : "REP-TW-25";
  const context = { case_id: id, profile: p };
  const nav = navItems.find((r) => r.id === page)!;
  const section = tab ? page + "." + tab : page;
  const service = page === "footprint",
    inv = page === "inventory",
    sim = page === "simulator",
    overview = page === "overview",
    fleet = page === "fleet";
  const target = inv ? org : service && fw === org ? chain : fw;
  const lock =
    sim &&
    (p === "P0" ||
      (kerry && fw !== org) ||
      (["joint", "cost", "decision"].includes(tab) && fw !== org));
  const totals = db.total;
  const scope = one(totals, { accounting_framework: org });
  const keys = Object.keys(db).filter(
    (k) => meta[k].tab.split(" ").includes(section) && db[k].length,
  );
  function data(k: string) {
    if (k === "trace" && inv) return where(db.trace, { accounting_framework: org });
    const rows = db[k];
    if (sim && k === "scenarioScopes" && fw !== org) return [];
    if (sim && ["sim", "grid", "mc", "oat", "priority"].includes(k))
      return rows.filter((r) => (r.framework || r.accounting_framework) === fw);
    if (k === "hot") return where(rows, { accounting_framework: target }).filter((x) => x.kg > 0);
    if (k === "bridge" && inv) return where(rows, { accounting_framework: org });
    return rows;
  }
  if (page === "footprint-reference")
    return (
      <>
        <div className="banner mb-4">
          獨立歷史參考 · V2 資料未獨立複核，與本研究年度及案例隔離。PCR
          現況未確認，不代表可申請或已取得認證。
        </div>
        <Reference onBack={back} />
      </>
    );
  return (
    <div className="space-y-4">
      <div className="panel">
        <div>
          <div className="text-[10px] font-bold tracking-[.16em] text-[#72839a]">
            {nav.en.toUpperCase()}　 /　2025
          </div>
          <h1 className="mt-1 text-[23px] font-bold">
            {nav.label} <span className="tag ml-2 align-middle">{id}</span>
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="sub">
            {kerry ? "企業公開活動 · 部分估算" : "代表性模擬 · SYNTHETIC"}　{p} ·{" "}
            {p === "P0" ? "歷史基準" : p === "P1" ? "歷史電力研究口徑" : "產業電價假設，契約待核"}
          </span>
          {overview ? (
            <button className="control" onClick={() => download("total", totals, context)}>
              下載年度小計 ↓
            </button>
          ) : (
            <button className="control" onClick={back}>
              返回總覽
            </button>
          )}
        </div>
      </div>
      {sections.length > 0 && (
        <div className="flex rounded-[10px] border border-[#e1e5ea] bg-white p-1.5" role="tablist">
          {sections.map(([key, name, en]) => (
            <button
              key={key}
              role="tab"
              aria-selected={key === tab}
              title={en}
              className={
                "min-w-0 flex-1 rounded-md px-1 py-2 text-[11px] font-semibold " +
                (tab === key ? "bg-[#eaf3f8] text-[#1f6f9f]" : "text-[#65758a] hover:bg-[#f5f7fa]")
              }
              onClick={() => {
                change(key);
                sessionStorage.setItem("current-" + page, key);
              }}
            >
              {name}
            </button>
          ))}
        </div>
      )}
      {service && (
        <p className="sub">
          服務頁固定並列 ISO 14083 與 ISO 14067。上方體系選擇控制總覽、相關排放源與情境。
          {fw === org ? "組織口徑下，服務流向預設檢視 ISO 14083。" : ""}
        </p>
      )}
      {kerry && p === "P0" && (overview || inv) && (
        <div className="banner">P0 未核入企業 Scope 2，不表示用電或排放為零。</div>
      )}
      {overview && (
        <div className="stats">
          {totals.map((r, i) => (
            <KpiCard
              key={r.accounting_framework}
              label={fwNames[r.accounting_framework] + " · " + ["組織", "運輸鏈", "部分 CFP"][i]}
              value={n(r.known_t)}
              unit="tCO₂e"
              icon={(["inventory", "truck", "footprint"] as IconName[])[i]}
              color={palette[i]}
              change={r.status}
              unavailable={r.known_t == null}
              note={
                r.known_t == null
                  ? "NOT_CALCULATED · 缺服務量"
                  : i === 0
                    ? "營運控制 · 已知小計"
                    : n(r.kg_per_tkm, 6) + " kgCO₂e/tkm · " + (i === 1 ? "工程" : "歷史零擔")
              }
            />
          ))}
          <KpiCard
            label={kerry ? "年度外購電力" : "實載工程活動量"}
            value={
              kerry
                ? n(one(db.activity, { metric: "electricity" }).quantity, 0)
                : n(db.pcr[0].engineering_tkm, 0)
            }
            unit={kerry ? "kWh" : "tkm"}
            icon="building"
            color={violet}
            change={kerry ? "OBSERVED" : "SYNTHETIC"}
            note={kerry ? "K25 · 不推算服務排放" : "工程里程 · SFD 待核"}
          />
        </div>
      )}
      {inv && tab === "summary" && (
        <div className="stats">
          <Metric label="組織已知小計" value={n(scope.known_t)} unit="tCO₂e" note="PARTIAL" />
          {[1, 2, 3].map((i) => (
            <Metric
              key={i}
              label={"Scope " + i}
              value={n(db.scope.find((x) => x.scope === i)?.known_t)}
              unit="tCO₂e"
              color={palette[i - 1]}
              note={["直接排放", "外購電力", "其他間接"][i - 1]}
            />
          ))}
        </div>
      )}
      {(overview ||
        (inv && ["summary", "hotspot"].includes(tab)) ||
        (service && tab === "flow")) && <Profile db={db} fw={target} />}
      {(overview || section === "inventory.summary") && !kerry && <Trend rows={db.month} />}
      {overview && (
        <Box
          title="管理重點 · Decision brief"
          caption="三體系分開解讀。排放強度分子為對應已知小計 × 1,000，分母見服務碳足跡。"
        >
          {kerry
            ? "服務量及分配缺失。節電策略僅供組織年度假設。"
            : "國內常溫零擔以歷史 PCR 服務活動量 " +
              n(db.pcr[0].n22_tkm) +
              " tkm 作分母。工程里程未經 SFD 驗證。S6 含電動化，S7 不含，S8 循環措施另列。"}
          {p !== "P0" && (
            <div className="mt-3">
              <Bars
                rows={where(db.sim, { level: "middle", accounting_framework: fw })
                  .filter((x) => (kerry ? x.scenario === "S4" : /^S[1-8]$/.test(x.scenario)))
                  .map((x) => ({ ...x, t: ton(x.comparable_reduction_kg) }))}
                label="scenario"
                x="t"
                color={teal}
              />
              <p className="sub">{fwNames[fw]} · 中案可比減量 tCO₂e · 策略間不累加</p>
            </div>
          )}
        </Box>
      )}
      {inv && tab === "sources" && <OrgFlow id={id} p={p} db={db} />}
      {inv && tab === "gwp" && <Gases rows={db.gwp} />}
      {inv && tab === "org" && (
        <Box title="營運控制 · 台灣境內 2025">
          {kerry
            ? "公開企業與母公司範圍分列，未確認場址、委外、設備及燃料用途。"
            : "自營車及受控場站列直接與購電，委外與上游另列間接。"}{" "}
          間接排放依證據、相關性與重大性審查。
          {report("stages/02/evidence/methods/ORGANIZATIONAL_BOUNDARY.md", "組織邊界")}
        </Box>
      )}
      {inv && tab === "benchmark" && !kerry && (
        <p className="banner">NOT_APPLICABLE · 模擬企業無官方實績可比較。</p>
      )}
      {inv && tab === "quality" && (
        <p className="banner">
          PARTIAL · 用電合約、代理係數與未涵蓋來源須另驗。
          {kerry
            ? "無可靠燃料用途與冷媒台帳，CH₄、N₂O 缺失不作零排放。"
            : "模擬活動不能用作真實企業盤查。"}
        </p>
      )}
      {service && kerry && <p className="banner">{missing}</p>}
      {service && !kerry && ["overview", "activity", "flow", "reconcile"].includes(tab) && (
        <Service db={db} p={p} />
      )}
      {(section === "method.boundary" || (service && ["overview", "boundary"].includes(tab))) && (
        <Relation />
      )}
      {(section === "method.boundary" || section === "footprint.boundary") && <Boundary />}
      {service && ["activity", "allocation", "analysis"].includes(tab) && <Freight />}
      {section === "footprint.overview" && !kerry && <Carrier db={db} />}
      {service && tab === "waste" && kerry && (
        <Dataset
          id="activity"
          rows={db.activity.filter((x) => x.metric.startsWith("waste"))}
          ctx={context}
        />
      )}
      {service && tab === "analysis" && !kerry && <Lookup mode="ticket" profile={p} />}
      {service && tab === "waste" && !kerry && <Resources db={db} />}
      {service && tab === "official" && (
        <div className="banner">
          NOT COMPARABLE · 外部標籤及歷史方法僅供 04-2 查閱，無可比期間及分母。
        </div>
      )}
      {service && tab === "flow" && !kerry && <ChainFlow db={db} id={id} fw={target} />}
      {service && tab === "flow" && !kerry && (
        <Box
          title="道路能源 · TTW + WTT = WTW"
          caption="kgCO₂e · 空返已內含，不另加總。場站排放獨立於道路能源。"
        >
          <Bars
            rows={["ttw_kg", "wtt_kg", "road_wtw_kg"].map((k) => ({
              label: k,
              value: sum(db.energy, k),
            }))}
            label="label"
            x="value"
          />
        </Box>
      )}
      {service && tab === "reconcile" && (
        <p className="sub">
          三軌共用活動池並排核對，控制、服務、能源、生命週期及分配差異逐項辨識。
          {report("stages/02/evidence/methods/CROSS_FRAMEWORK_RECONCILIATION_SPEC.md", "對帳規格")}
        </p>
      )}
      {page === "method" && (
        <Box
          title="2025 · 國內常溫公路貨運"
          caption="Real-first Hybrid · 已觀測、推導、估計、合成與基準分列"
        >
          <p>
            {
              (
                {
                  design:
                    "KERRY 僅取企業公開資料。REP 為代表性合成企業。共用活動鍵，各體系依邊界分別讀取。",
                  workflow:
                    "01 選案 → 02 方法 → 03 活動 → 04 盤查 → 05 服務 → 06 車隊 → 07 決策 → 08 驗證。",
                  data: "主鍵按案例、年度及業務粒度隔離。運單與趟次由關聯表連接，先驗證基數，再聚合。未知不補零。",
                  synthetic: kerry
                    ? "NOT_APPLICABLE · 企業資料不得以模擬補入。"
                    : "Stage 03 參數及車隊母體分表呈現，不重新生成。",
                  standards:
                    "ISO 版本與研究符合性分離，條文與歷史 PCR 仍有限制，不宣稱第三方查驗。",
                  boundary: "組織、運輸鏈與服務功能單位分開判斷。",
                } as Row
              )[tab]
            }
          </p>
          <div className="sub mt-3">
            {report("stages/02/evidence/methods/RESEARCH_METHODOLOGY.md", "研究方法")}　
            {report("REPRODUCIBILITY_REPORT.md", "封存取用")}　
            {report("outputs/02/methods/DATA_DICTIONARY.csv", "資料字典")}
          </div>
        </Box>
      )}
      {!kerry && section === "fleet.network" && <MapPanel db={db} />}
      {!kerry && section === "fleet.eda" && <Correlation rows={db.correlation} />}
      {!kerry && section === "fleet.interval" && <Band rows={db.quantiles} />}
      {!kerry && section === "footprint.analysis" && (
        <Box
          title="按月分配的運輸鏈排放"
          caption="依運單月份彙總 kgCO₂e。不同於按作業日期的組織趨勢。"
        >
          <Bars rows={db["tickets" + p]} x="chain_kg" label="period" />
        </Box>
      )}
      {section === "fleet.interval" && !kerry && (
        <p className="banner">
          未見車 normal-v1 重車 ·{" "}
          {
            one(db.width, {
              vehicle_type: "heavy",
              scheme: "grouped_vehicle",
              purpose: "normal-v1",
            }).n
          }{" "}
          趟，命中率{" "}
          {pct(
            one(db.width, {
              vehicle_type: "heavy",
              scheme: "grouped_vehicle",
              purpose: "normal-v1",
            }).coverage,
          )}
          ，禁止放行。相對寬度採單趟校準寬度除以 P50 後取中位數。
        </p>
      )}
      {fleet &&
        (kerry ? (
          <p className="banner">NOT_CALCULATED · 無企業逐趟特徵與油耗標籤，僅列公開活動。</p>
        ) : (
          <>
            <p className="banner">
              ML 僅自營柴油歷史測試，未見車 normal-v1 區間拒用。異常僅供人工排序，關聯不證因果。
              {report("stages/06/evidence/fleet/FUEL_PREDICTION_REPORT.md", "模型報告")}
            </p>
            <ML key={tab} db={db} tab={tab} />
            {tab === "anomaly" && <Lookup mode="audit" profile={p} />}
          </>
        ))}
      {sim && p === "P2" && tab === "sensitivity" && !kerry && (
        <p className="sub">P1 單因子結果與 P2 分開。下方 S3 兩組發電係數為明示的雙因子實驗。</p>
      )}
      {sim &&
        (lock ? (
          <p className="banner">
            NOT_CALCULATED ·{" "}
            {p === "P0"
              ? "P0 是歷史基準，現行情境未發布完整 P0 矩陣。"
              : "聯合風險、能源成本與企業 S4 限 ISO 14064-1，請切換組織口徑。"}
          </p>
        ) : (
          <Suspense fallback={<p>載入風險圖…</p>}>
            <Scenarios db={db} tab={tab} kerry={kerry} p={p} fw={fw} />
          </Suspense>
        ))}
      {page === "twin" && (
        <p className="banner">
          BLOCKED · 尚無現行版本逐時遙測及同步契約。保留數位孿生入口，不播放示意數據。
        </p>
      )}
      {page === "audit" && (
        <Box
          title="資料封存 PASS　／　研究與 Gate A–D CONDITIONAL"
          caption="2025.1 · 核算與服務 04–05　情境與聯合風險 07"
        >
          <div className="flex flex-wrap gap-4">
            {report("MIGRATION_VALIDATION_REPORT.md", "封存驗收")}
            {report("DATASET_REGISTRY.csv", "完整索引")}
            {report("stages/04/evidence/revision/REVISED_ACCOUNTING_REPORT.md", "核算")}
            {report("stages/07/evidence/scenarios/SENSITIVITY_UNCERTAINTY_REPORT.md", "抽樣")}
            {report("stages/07/evidence/risk/CARBON_COST_RISK_REPORT.md", "風險")}
            {report("outputs/02/methods/LEGACY_BOUNDARY_CROSSWALK.csv", "Legacy 對照")}
          </div>
        </Box>
      )}
      {!lock &&
        keys
          .filter((k) => !overview || k === "total")
          .map((k) =>
            data(k).length ? (
              <Dataset key={section + k} id={k} rows={data(k)} ctx={context} />
            ) : null,
          )}
      <footer className="panel sub border-t border-[#dce2ea] pt-3">
        <span>
          2025 · {id} · {p} ·{" "}
          {service
            ? "ISO 14083 / ISO 14067"
            : inv
              ? "ISO 14064-1"
              : overview || sim
                ? fwNames[fw]
                : "研究參考"}
          　｜　缺值以 — 呈現
        </span>
        {report("stages/04/evidence/revision/REVISED_ACCOUNTING_REPORT.md", "核算與限制")}
      </footer>
    </div>
  );
}
export default function App() {
  const [active, A] = useState("overview"),
    [who, W] = useState("REP"),
    [p, P] = useState("P1"),
    [fw, F] = useState(org);
  const [all, ready] = useState<Data>(),
    [error, fail] = useState("");
  useEffect(() => {
    loadData()
      .then(ready)
      .catch((e) => fail(String(e)));
  }, []);
  const go = (x: string) => {
    if (active !== x) sessionStorage.removeItem("current-" + x);
    A(x);
    window.scrollTo(0, 0);
  };
  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#172B4D]">
      <Sidebar active={active} onNavigate={go} />
      <Header
        caseId={who}
        onCaseChange={W}
        profile={p}
        onProfileChange={P}
        framework={fwNames[fw]}
        onFrameworkChange={(x) => F(Object.keys(fwNames).find((k) => fwNames[k] === x)!)}
      />
      <main className="ml-[240px] min-w-[1040px] px-7 pb-8 pt-[100px]">
        {error ? (
          <p className="banner">BLOCKED · {error}</p>
        ) : all ? (
          <Workspace
            key={active + who + p + fw}
            all={all}
            who={who}
            p={p}
            fw={fw}
            page={active}
            back={() => go("overview")}
          />
        ) : (
          <p>核對版本與案例…</p>
        )}
      </main>
    </div>
  );
}
function ChainFlow({ db, id, fw }: { db: Data; id: "KERRY-TW-25" | "REP-TW-25"; fw: string }) {
  const groups = fw === chain ? ["Road TOC", "HOC"] : ["原料取得", "物流服務", "末端處理"];
  const rows =
    fw === chain
      ? db.cat.map((r) => ({
          label: r.category_id,
          group: r.kind === "TOC" ? 1 : 2,
          t: r.kgco2e / 1000,
        }))
      : db.life.map((r) => ({
          label: r.lifecycle_stage,
          group: ["ACQUISITION", "SERVICE", "END_OF_LIFE"].indexOf(r.lifecycle_stage) + 1,
          t: r.kg / 1000,
        }));
  const total = one(db.total, { accounting_framework: fw }).known_t;
  const nodes = [{ id: "total", label: "已知小計", layer: 2 }];
  const amounts: Record<string, number> = {};
  const links = groups.map((label, i) => {
    const scope = i + 1,
      value = sum(where(rows, { group: scope }), "t")!;
    amounts[scope] = value;
    nodes.push({ id: "scope:" + scope, label, layer: 1 });
    return {
      source: "scope:" + scope,
      target: "total",
      value,
      scope,
      emission_source: null as string | null,
      share_of_case_pct: (value * 100) / total,
      share_of_scope_pct: 100,
    };
  });
  rows.forEach(({ t, label, group }, i) => {
    nodes.push({ id: "item" + i, label, layer: 0 });
    links.push({
      source: "item" + i,
      target: "scope:" + group,
      value: t,
      scope: group,
      emission_source: label,
      share_of_case_pct: (t * 100) / total,
      share_of_scope_pct: (t * 100) / amounts[group],
    });
  });
  return (
    <Box
      title={fwNames[fw] + " · 分配流向"}
      caption="各層皆為同一筆排放的不同檢視。移入或點選流線取得數值。"
    >
      <Sankey
        groups={groups}
        caseId={id}
        caseData={{
          nodes,
          links,
          scope_totals_tco2e: amounts,
          gate: "CONDITIONAL",
          total_tco2e: total,
          data_nature: fw,
          zero_pools: [],
        }}
      />
    </Box>
  );
}
function Carrier({ db }: { db: Data }) {
  const [c, C] = useState("all");
  const rows = c === "all" ? db.energy : where(db.energy, { control: c });
  const fleet = c === "all" ? db.fleet : where(db.fleet, { control: c });
  const act = sum(fleet, "tkm"),
    kg = sum(rows, "road_wtw_kg");
  return (
    <Box
      title="Road TOC · 承運範圍"
      caption="限定本區道路 WTW。切換承運方不分攤場站、服務量或組織清冊。"
    >
      <div className="panel">
        <select
          aria-label="承運方"
          className="control"
          value={c}
          onChange={(e) => C(e.target.value)}
        >
          <option value="all">全部承運方</option>
          <option value="operational">自營</option>
          <option value="contractor">委外</option>
        </select>
        <span>TTW　{n(ton(sum(rows, "ttw_kg")))} tCO₂e</span>
        <span>WTT　{n(ton(sum(rows, "wtt_kg")))} tCO₂e</span>
        <b>WTW　{n(ton(kg))} tCO₂e</b>
        <b>{n(ratio(kg, act), 6)} kgCO₂e/tkm</b>
      </div>
      <div className="sub mt-3">
        實載工程分母 {n(act)} tkm　{report(meta.energy.sources[0], "道路能源")}　
        {report(meta.fleet.sources[0], "運輸活動")}
      </div>
    </Box>
  );
}
function MapPanel({ db }: { db: Data }) {
  const stations = [...new Set(db.register.map((r) => r.facility_id))].sort();
  const [site, S] = useState(stations[0]);
  const [key, K] = useState("");
  const sel = db.routes.filter((x) => x.route.startsWith(site + ">"));
  const record = sel.find((r) => r.route === key) ?? sel[0];
  const path = record.route.split(">");
  const xy = (name: string) => {
    const i = (stations.indexOf(name) * Math.PI * 2) / stations.length;
    return [240 + 172 * Math.cos(i), 112 + 91 * Math.sin(i)];
  };
  return (
    <Box
      title="據點與路線 · Network Analytics"
      caption="點選出發站後切換路線。示意位置僅表示連接順序，不代表路網距離。"
    >
      <div className="grid grid-cols-2 items-center gap-5">
        <svg viewBox="0 0 480 232">
          {sel.map((r) => (
            <polyline
              key={r.route}
              points={r.route.split(">").map(xy).join(" ")}
              fill="none"
              stroke="#dce4ec"
            />
          ))}
          <polyline points={path.map(xy).join(" ")} fill="none" stroke={teal} strokeWidth="3" />
          {stations.map((s) => {
            const [x, y] = xy(s);
            return (
              <g
                key={s}
                transform={"translate(" + x + " " + y + ")"}
                role="button"
                tabIndex={0}
                aria-label={"出發 " + s}
                style={{ cursor: "pointer" }}
                onClick={() => S(s)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") S(s);
                }}
              >
                <circle r="19" fill={site === s ? blue : path.includes(s) ? teal : "#e4ebf0"} />
                <text textAnchor="middle" y="4" fill={path.includes(s) ? "white" : "#52647a"}>
                  {s}
                </text>
              </g>
            );
          })}
        </svg>
        <div>
          <select
            className="control mb-4"
            aria-label="路線"
            value={record.route}
            onChange={(e) => K(e.target.value)}
          >
            {sel.map((r) => (
              <option key={r.route}>{r.route}</option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-3">
            <Metric label="趟次" value={n(record.trips, 0)} unit="趟" note="2025 · 含委外" />
            <Metric label="實載活動" value={n(record.tkm, 1)} unit="tkm" note="工程里程" />
          </div>
          <p className="sub mt-2">
            WTW {n(record.road_wtw_kg)} kgCO₂e　·　{n(record.road_kg_per_tkm, 6)} kgCO₂e/tkm　·　
            {n(record.km_per_l, 2)} km/L
          </p>
        </div>
      </div>
    </Box>
  );
}
function Correlation({ rows }: { rows: Rows }) {
  return (
    <Box
      title="相關熱圖 · Pearson r"
      caption="REP 全年逐趟資料，綠色正相關、紅色負相關。包含自營及委外，不推論因果。"
    >
      <table className="griddata">
        <thead>
          <tr>
            {Object.keys(rows[0]).map((k) => (
              <th key={k}>{k}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.metric}>
              {Object.values(r).map((v, i) => (
                <td
                  key={i}
                  style={{
                    background: i
                      ? (v > 0 ? "rgba(41,157,137," : "rgba(201,93,89,") + Math.abs(v) * 0.58 + ")"
                      : "white",
                  }}
                >
                  {i ? n(v, 3) : v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Box>
  );
}
function Band({ rows }: { rows: Rows }) {
  const [scheme, S] = useState("temporal");
  const list = rows
    .filter(
      (r) => r.scheme === scheme && r.purpose === (scheme === "temporal" ? "actual" : "normal-v1"),
    )
    .slice(0, 40);
  const high = Math.max(...list.flatMap((x) => [x.calibrated_p95, x.target_fuel_litres]));
  const points = (field: string) =>
    list.map((r, i) => [30 + i * 22, 175 - (155 * r[field]) / high].join(","));
  return (
    <Box
      title="逐趟預測帶 · L"
      caption="展示原發布樣本前 40 筆，橫軸為樣本順序。陰影為校準 P05–P95，線為 P50，紅點為實際落在區間外。覆蓋率另用全測試集。"
    >
      <select
        className="control"
        aria-label="區間樣本"
        value={scheme}
        onChange={(e) => S(e.target.value)}
      >
        <option value="temporal">時序 · actual</option>
        <option value="grouped_vehicle">車組 · normal-v1（拒用）</option>
      </select>
      <svg viewBox="0 0 920 193">
        <text y={18} fill={blue}>
          {n(high, 1)}
        </text>
        <text y={177} fill={blue}>
          0
        </text>
        <polygon
          fill="#d5e9f7"
          points={[...points("calibrated_p95"), ...points("calibrated_p05").reverse()].join(" ")}
        />
        <polyline points={points("p50").join(" ")} stroke={blue} fill="none" />
        {list.map((r, i) => (
          <circle
            key={i}
            cx={30 + i * 22}
            cy={175 - (155 * r.target_fuel_litres) / high}
            r={3}
            fill={
              r.target_fuel_litres < r.calibrated_p05 || r.target_fuel_litres > r.calibrated_p95
                ? red
                : teal
            }
          >
            <title>{r.trip_id + " · " + n(r.target_fuel_litres) + " L"}</title>
          </circle>
        ))}
      </svg>
    </Box>
  );
}
