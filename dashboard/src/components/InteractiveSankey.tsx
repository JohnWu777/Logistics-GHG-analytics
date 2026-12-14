import { useEffect, useMemo, useRef, useState } from "react";
import {
  sankey,
  sankeyLeft,
  sankeyLinkHorizontal,
  type SankeyGraph,
  type SankeyLink,
  type SankeyNode,
} from "d3-sankey";

type CaseKey = "KERRY-TW-25" | "REP-TW-25";

type InputNode = {
  id: string;
  label: string;
  layer: number;
};

type InputLink = {
  source: string;
  target: string;
  value: number;
  scope: number;
  emission_source: string | null;
  share_of_case_pct: number;
  share_of_scope_pct: number;
};

type LayoutNode = InputNode & SankeyNode<InputNode, InputLink>;
type LayoutLink = InputLink & SankeyLink<InputNode, InputLink>;

const scopeColors: Record<number, string> = {
  1: "#287BAF",
  2: "#299D89",
  3: "#C49A46",
};

function relatedLinks(seed: LayoutLink, links: LayoutLink[]) {
  const nodeIds = new Set<string>([(seed.source as LayoutNode).id, (seed.target as LayoutNode).id]);
  const selected = new Set<LayoutLink>([seed]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const link of links) {
      const source = (link.source as LayoutNode).id;
      const target = (link.target as LayoutNode).id;
      if ((nodeIds.has(source) || nodeIds.has(target)) && !selected.has(link)) {
        selected.add(link);
        nodeIds.add(source);
        nodeIds.add(target);
        changed = true;
      }
    }
  }
  return selected;
}

function formatAmount(value: number) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  });
}

export default function InteractiveSankey({
  caseId,
  caseData,
  groups,
}: {
  caseId: CaseKey;
  groups?: string[];
  caseData: {
    nodes: InputNode[];
    links: InputLink[];
    gate: string;
    total_tco2e: number;
    data_nature: string;
    scope_totals_tco2e: Record<string, number>;
    zero_pools: { emission_source: string; note: string }[];
  };
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(760);
  const [hovered, setHovered] = useState<LayoutLink | null>(null);
  const [pinned, setPinned] = useState<LayoutLink | null>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const height = Math.max(360, caseData.nodes.length * 22);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.max(620, Math.floor(entry.contentRect.width)));
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setHovered(null);
    setPinned(null);
  }, [caseId]);

  const graph = useMemo(() => {
    const nodes = caseData.nodes.map((node) => ({ ...node }));
    const links = caseData.links.filter((link) => link.value > 0).map((link) => ({ ...link }));
    const generator = sankey<InputNode, InputLink>()
      .nodeId((node) => node.id)
      .nodeAlign(sankeyLeft)
      .nodeWidth(10)
      .nodePadding(14)
      .iterations(48)
      .extent([
        [120, 16],
        [width - 128, height - 18],
      ]);
    return generator({ nodes, links } as SankeyGraph<InputNode, InputLink>);
  }, [caseData, width]);

  const active = pinned ?? hovered;
  const activeLinks = useMemo(
    () => (active ? relatedLinks(active, graph.links as LayoutLink[]) : new Set<LayoutLink>()),
    [active, graph.links],
  );
  const path = sankeyLinkHorizontal<InputNode, InputLink>();

  function moveTooltip(event: React.MouseEvent<SVGPathElement>) {
    const bounds = containerRef.current?.getBoundingClientRect();
    if (!bounds) return;
    setPointer({
      x: Math.min(event.clientX - bounds.left + 14, bounds.width - 286),
      y: Math.max(8, event.clientY - bounds.top - 42),
    });
  }

  const detail = active;
  const scopeTotals = caseData.scope_totals_tco2e as Record<string, number>;

  return (
    <div ref={containerRef} className="relative px-5 pb-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-4 text-[9px] text-[#6B778C]">
          {Object.keys(scopeTotals)
            .map(Number)
            .map((scope) => (
              <span key={scope} className="flex items-center gap-1.5">
                <i
                  className="h-2.5 w-2.5 rounded-sm"
                  style={{ backgroundColor: scopeColors[scope] }}
                />
                {groups?.[scope - 1] ?? "Scope " + scope}
              </span>
            ))}
        </div>
        <div className="flex gap-1.5">
          <span className="rounded bg-[#EEF3F7] px-2 py-1 text-[8px] font-bold text-[#52647A]">
            PARTIAL
          </span>
          <span className="rounded bg-[#EEF3F7] px-2 py-1 text-[8px] font-bold text-[#52647A]">
            2025
          </span>
          <span className="rounded bg-[#FFF4E1] px-2 py-1 text-[8px] font-bold text-[#9C6B13]">
            {caseData.gate}
          </span>
        </div>
      </div>

      <div className="mb-1 grid grid-cols-3 px-[74px] text-center text-[8px] font-bold tracking-[.06em] text-[#91A0B2]">
        <span>{groups ? "作業或流程" : "氣體與類別"}</span>
        <span>{groups ? "排放池" : "SCOPE"}</span>
        <span>年度小計</span>
      </div>

      <svg
        key={caseId}
        viewBox={`0 0 ${width} ${height}`}
        className="block w-full overflow-visible"

        aria-label={`${caseId} 2025 溫室氣體盤查桑基圖`}
      >
        <g>
          {(graph.links as LayoutLink[]).map((link, index) => {
            const isRelated = !active || activeLinks.has(link);
            return (
              <path
                key={`visible-${index}`}
                d={path(link) ?? ""}
                fill="none"
                stroke={scopeColors[link.scope]}
                strokeWidth={Math.max(0.5, link.width ?? 0)}
                strokeOpacity={isRelated ? (active ? 0.72 : 0.42) : 0.07}
                className="pointer-events-none transition-opacity duration-200"
              />
            );
          })}
        </g>

        <g>
          {(graph.nodes as LayoutNode[]).map((node) => {
            const scope = node.id.startsWith("scope:") ? Number(node.id.split(":")[1]) : null;
            const fill =
              scope !== null
                ? scopeColors[scope]
                : node.id === "total"
                  ? "#172B4D"
                  : node.layer === 0
                    ? "#A9B6C3"
                    : "#71849A";
            const placeRight = node.layer < 2;
            return (
              <g key={node.id}>
                <rect
                  x={node.x0}
                  y={node.y0}
                  width={(node.x1 ?? 0) - (node.x0 ?? 0)}
                  height={Math.max(2, (node.y1 ?? 0) - (node.y0 ?? 0))}
                  rx="2"
                  fill={fill}
                />
                <text
                  x={placeRight ? (node.x0 ?? 0) - 7 : (node.x1 ?? 0) + 7}
                  y={((node.y0 ?? 0) + (node.y1 ?? 0)) / 2}
                  dy="0.32em"
                  textAnchor={placeRight ? "end" : "start"}
                  fontSize="9"
                  fontWeight={scope !== null || node.id === "total" ? 700 : 500}
                  fill="#52647A"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </g>

        <g>
          {(graph.links as LayoutLink[]).map((link, index) => (
            <path
              key={`hit-${index}`}
              d={path(link) ?? ""}
              fill="none"
              stroke="transparent"
              strokeWidth={Math.max(12, link.width ?? 0)}
              className="cursor-pointer"
              onMouseEnter={(event) => {
                if (!pinned) setHovered(link);
                moveTooltip(event);
              }}
              onMouseMove={moveTooltip}
              onMouseLeave={() => {
                if (!pinned) setHovered(null);
              }}
              onClick={(event) => {
                event.stopPropagation();
                setPinned((current) => (current === link ? null : link));
                setHovered(link);
                moveTooltip(event);
              }}
            />
          ))}
        </g>
      </svg>

      {detail && (
        <div
          className="pointer-events-none absolute z-20 w-[272px] rounded-lg border border-[#CFD7E0] bg-white p-3 shadow-lg"
          style={{ left: pointer.x, top: pointer.y }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold text-[#287BAF]">
              {pinned ? "已固定 · 點擊流線解除" : "FLOW DETAIL"}
            </span>
            <span className="text-[8px] text-[#8995A5]">
              {groups?.[detail.scope - 1] ?? "Scope " + detail.scope}
            </span>
          </div>
          <div className="mt-2 text-[11px] font-semibold text-[#344563]">
            {(detail.source as LayoutNode).label}
            <span className="mx-1.5 text-[#A1ABB7]">→</span>
            {(detail.target as LayoutNode).label}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-[9px]">
            <span className="text-[#8995A5]">排放源代碼</span>
            <strong className="text-right font-mono text-[#52647A]">
              {detail.emission_source ?? "scope_total"}
            </strong>
            <span className="text-[#8995A5]">排放量</span>
            <strong className="text-right text-[#172B4D]">
              {formatAmount(detail.value)} tCO₂e
            </strong>
            <span className="text-[#8995A5]">占年度小計</span>
            <strong className="text-right">{detail.share_of_case_pct.toFixed(3)}%</strong>
            <span className="text-[#8995A5]">
              占 {groups?.[detail.scope - 1] ?? "Scope " + detail.scope}
            </span>
            <strong className="text-right">{detail.share_of_scope_pct.toFixed(3)}%</strong>
            <span className="text-[#8995A5]">{groups ? "分項" : "Scope"} 小計</span>
            <strong className="text-right">
              {formatAmount(scopeTotals[String(detail.scope)])}
            </strong>
          </div>
          <div className="mt-3 border-t border-[#EEF0F3] pt-2 text-[8px] leading-4 text-[#7B899B]">
            {caseId} · {caseData.data_nature}
            <br />
            Snapshot: 2025.1
          </div>
        </div>
      )}

      <div className="mt-1 flex items-start justify-between gap-6 border-t border-[#EDF0F3] pt-3 text-[8px] leading-4 text-[#8995A5]">
        <p>
          各案例獨立自動縮放；線寬僅能在目前案例內比較，不可跨案例目視比較。
          相鄰層代表同一排放量，不得跨層重複加總。
        </p>
        <p className="shrink-0 text-right">
          年度小計{" "}
          <strong className="text-[#52647A]">{formatAmount(caseData.total_tco2e)} tCO₂e</strong>
          <br />
          2025.1
        </p>
      </div>

      {caseData.zero_pools.length > 0 && (
        <details className="mt-2 rounded-md bg-[#F7F8FA] px-3 py-2 text-[8px] text-[#6B778C]">
          <summary className="cursor-pointer font-semibold">
            零排放池（不繪製）與未核算項目說明
          </summary>
          <div className="mt-2 space-y-1">
            {caseData.zero_pools.map((pool) => (
              <p key={pool.emission_source}>
                {pool.emission_source}: {pool.note}
              </p>
            ))}
            <p>未核算項目另列於「盤查品質」，不得視為零。</p>
          </div>
        </details>
      )}
    </div>
  );
}
