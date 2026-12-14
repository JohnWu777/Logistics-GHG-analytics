import { useState, type ReactNode } from "react";

const sections = [
  ["certificate", "證書摘要", "Certificate"],
  ["boundary", "生命週期邊界", "Boundary"],
  ["allocation", "運輸與分配", "Allocation"],
  ["accounting", "核算流程", "Accounting"],
  ["waste", "包材與廢棄物", "Waste"],
  ["evidence", "證據狀態", "Evidence"],
  ["sources", "來源文件", "Sources"],
  ["rules", "整合規則", "Integration"],
];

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
function Badge({
  children,
  tone = "official",
}: {
  children: ReactNode;
  tone?: "official" | "historical" | "missing" | "warning";
}) {
  const colors = {
    official: "bg-[#E8F6F1] text-[#238865]",
    historical: "bg-[#F0ECF8] text-[#795DB3]",
    missing: "bg-[#F0F2F5] text-[#6B778C]",
    warning: "bg-[#FFF4E1] text-[#9C6B13]",
  };
  return (
    <span className={`inline-flex rounded-full px-2 py-1 text-[9px] font-bold ${colors[tone]}`}>
      {children}
    </span>
  );
}
function Fact({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-lg border border-[#E4E8EC] bg-[#FAFBFC] p-3">
      <span className="text-[8px] font-bold tracking-[.05em] text-[#8995A5]">{label}</span>
      <strong className="mt-1.5 block text-[12px] text-[#344563]">{value}</strong>
      {note && <span className="mt-1 block text-[8px] text-[#8995A5]">{note}</span>}
    </div>
  );
}

function Certificate() {
  return (
    <Card title="嘉里大榮常溫貨運服務" subtitle="外部證據 · UNVERIFIED">
      <p className="p-5">
        原介面列有標籤摘要，但本版尚未核實證書原件、活動期間及 PCR 版本。請循來源文件查核。不得套入
        2025 年服務小計。
      </p>
    </Card>
  );
}
export function KerryLifeCycleBoundary() {
  const stages = [
    {
      id: "material",
      en: "Material Acquisition",
      zh: "原料取得",
      items: [
        ["service-materials", "貨運服務耗材", "服務執行所需的一般耗材。"],
        ["packaging", "包裝耗材", "與貨運服務相關的包裝材料。"],
        ["maintenance", "車輛保養耗材", "輪胎、機油及其他保養耗材。"],
        ["material-transport", "耗材運輸", "耗材送至營運據點的運輸活動。"],
      ],
    },
    {
      id: "service",
      en: "Transport Service",
      zh: "運輸服務",
      items: [
        ["origin", "貨物交付", "Shipment origin｜貨物進入運輸服務系統。"],
        ["collection", "集貨", "Collection｜由託運端收集貨物。"],
        ["hub", "場站／轉運", "Hub operations｜場站裝卸、分撥與轉運。"],
        ["linehaul", "幹線運輸", "Line-haul｜跨區或主要路段運輸。"],
        ["lastmile", "末端配送", "Last-mile｜由配送站至收貨端。"],
        ["destination", "貨物送達", "Destination｜貨物離開運輸服務系統。"],
      ],
    },
    {
      id: "end",
      en: "End-of-life",
      zh: "廢棄處理",
      items: [
        ["packaging-waste", "包材廢棄物", "服務包材使用後產生的廢棄物。"],
        ["maintenance-waste", "保養耗材廢棄物", "輪胎、機油與維修耗材廢棄物流。"],
        ["waste-transport", "廢棄物運輸", "廢棄物清運至處理設施。"],
        ["treatment", "焚化／掩埋", "依處理方式進入焚化或掩埋階段。"],
      ],
    },
  ];
  const [activeStage, setActiveStage] = useState("service");
  const [activeItem, setActiveItem] = useState("hub");
  const selectedStage = stages.find((stage) => stage.id === activeStage)!;
  const selectedItem = stages
    .flatMap((stage) => stage.items)
    .find((item) => item[0] === activeItem);
  const selectStage = (stageId: string, firstItem: string) => {
    setActiveStage(stageId);
    setActiveItem(firstItem);
  };
  return (
    <div className="space-y-4">
      <Card
        title="Life Cycle System Boundary"
        subtitle="公路貨運服務生命週期｜PCR 方法學示意"
        action={<Badge tone="historical">HISTORICAL PCR REFERENCE</Badge>}
      >
        <div className="px-5 pb-5">
          <div className="rounded-xl border border-dashed border-[#A9B5C2] bg-white p-4">
            <div className="grid grid-cols-[1fr_1.18fr_1fr] gap-5">
              {stages.map((stage) => (
                <button
                  style={{ paddingBottom: "0px" }}
                  key={stage.id}
                  onClick={() => selectStage(stage.id, stage.items[0][0])}
                  aria-pressed={activeStage === stage.id}
                  className={`rounded-lg px-4 py-3 text-center transition ${stage.id === "material" ? "bg-[#E9EEF3] text-[#475569]" : stage.id === "service" ? "bg-[#DFF3EF] text-[#0F766E]" : "bg-[#FFF1DC] text-[#92400E]"} ${activeStage === stage.id ? "ring-2 ring-[#287BAF] ring-offset-2" : "opacity-80 hover:opacity-100"}`}
                >
                  <strong className="block text-[13px]">{stage.zh}</strong>
                  <span className="mt-0.5 block text-[9px] pt-[3px]">{stage.en}</span>
                </button>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-[1fr_1.18fr_1fr] items-start gap-5">
              {stages.map((stage) => (
                <div
                  key={stage.id}
                  className={`space-y-2 rounded-lg p-2 transition ${activeStage === stage.id ? "bg-[#F8FAFB]" : "bg-transparent"}`}
                >
                  {stage.items.map((item, index) => (
                    <div key={item[0]} className="relative">
                      <button
                        onClick={() => {
                          setActiveStage(stage.id);
                          setActiveItem(item[0]);
                        }}
                        title={item[2]}
                        aria-pressed={activeItem === item[0]}
                        className={`w-full rounded-lg border px-3 py-2.5 text-center text-[9px] font-semibold transition ${activeItem === item[0] ? "border-[#287BAF] bg-[#EAF3F8] text-[#1F6F9F] shadow-sm" : stage.id === "service" ? "border-[#8DC8C0] bg-[#F0FDFA] text-[#155E59]" : stage.id === "end" ? "border-[#E2C398] bg-[#FFFBF4] text-[#78450E]" : "border-[#CBD5E1] bg-white text-[#344563]"}`}
                      >
                        {item[1]}
                      </button>
                      {stage.id === "service" && index < stage.items.length - 1 && (
                        <div className="mx-auto h-3 w-px bg-[#0F766E] after:relative after:-left-[3px] after:top-1.5 after:block after:h-1.5 after:w-1.5 after:rotate-45 after:border-b after:border-r after:border-[#0F766E]" />
                      )}
                      {stage.id !== "service" && index < stage.items.length - 1 && (
                        <div className="h-1" />
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <button
              onClick={() => {
                setActiveStage("service");
                setActiveItem("shared-energy");
              }}
              className={`mt-4 w-full rounded-lg px-4 py-3 text-center text-[10px] font-semibold transition ${activeItem === "shared-energy" ? "bg-[#DCEAF1] text-[#1F6F9F] ring-2 ring-[#287BAF]" : "bg-[#EEF2F6] text-[#344563] hover:bg-[#E6ECF1]"}`}
            >
              能源供應 · 燃油 · 電力 · 冷媒 · 廢水與營運廢棄物
            </button>
          </div>
          <div className="mt-3 flex items-start justify-between gap-6 rounded-lg bg-[#F5F7FA] p-3">
            <div>
              <span className="text-[8px] font-bold tracking-[.06em] text-[#8995A5]">
                SELECTED PROCESS
              </span>
              <strong className="mt-1 block text-[11px] text-[#344563]">
                {activeItem === "shared-energy" ? "共用能源與營運活動" : selectedItem?.[1]}
              </strong>
              <p className="mt-1 text-[9px] leading-4 text-[#6B778C]">
                {activeItem === "shared-energy"
                  ? "跨越生命週期階段的能源、冷媒、廢水與營運廢棄物概念層。"
                  : selectedItem?.[2]}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <span className="text-[8px] text-[#8995A5]">Active stage</span>
              <strong className="mt-1 block text-[10px] text-[#795DB3]">{selectedStage.en}</strong>
            </div>
          </div>
          <div className="mt-3 flex justify-between text-[8px] leading-4 text-[#8995A5]">
            <span>
              依歷史公路貨運 PCR v1.0（2016）第 2.2 節概念重繪；非嘉里大榮實際查證流程圖。
            </span>
            <span>連線僅表示概念關聯，不代表排放量。</span>
          </div>
        </div>
      </Card>
      <div className="flex items-start gap-2 rounded-lg border border-[#E8DAB9] bg-[#FFF9ED] p-3 text-[9px] leading-5 text-[#806126]">
        <strong>Boundary warning</strong>
        <span>
          上述流程僅為 Historical PCR Reference。未取得產品碳足跡報告、SGS
          查驗聲明與盤查清冊前，不得標示為 Kerry Verified Boundary。
        </span>
      </div>
    </div>
  );
}

export function KerryFreightAllocation() {
  const [mode, setMode] = useState("ftl");
  const modes = [
    ["ftl", "Full Truckload", "整車貨運"],
    ["inter", "Inter-regional LTL", "跨區零擔貨運"],
    ["intra", "Intra-regional LTL", "同區零擔貨運"],
  ];
  const detail: { [key: string]: { flow: string[]; formula: string; data: string } } = {
    ftl: {
      flow: ["託運點", "整車運輸", "收貨點"],
      formula: "Service emission ÷ actual freight activity (tkm)",
      data: "貨物重量、實際距離、車輛能源、空返活動",
    },
    inter: {
      flow: ["區域集貨", "轉運場站", "跨區幹線", "區域配送"],
      formula: "Shared process emissions × allocation key",
      data: "逐票重量、區段距離、站間轉運、共同能源池",
    },
    intra: {
      flow: ["同區集貨", "區域場站", "同區配送"],
      formula: "Regional shared emissions ÷ benefited freight activity",
      data: "區域路線、裝卸量、逐票 tkm、配送能源",
    },
  };
  const d = detail[mode];
  const rows = [
    ["共用場站", "站月裝卸量、重量或 tkm", "Not Disclosed in Retrieved Sources"],
    ["服務形式", "FTL／跨區 LTL／同區 LTL", "Not Disclosed in Retrieved Sources"],
    ["委外運輸", "承運活動量或服務金額", "Not Disclosed in Retrieved Sources"],
    ["貨物重量", "逐票或逐段實際重量", "Not Disclosed in Retrieved Sources"],
    ["能源分配", "車輛／路線／場站能源池", "Not Disclosed in Retrieved Sources"],
  ];
  return (
    <div className="space-y-4">
      <div className="flex rounded-[10px] border border-[#E1E5EA] bg-white p-1.5">
        {modes.map(([id, en, zh]) => (
          <button
            key={id}
            onClick={() => setMode(id)}
            className={`flex-1 rounded-lg p-3 text-left ${mode === id ? "bg-[#EAF3F8] text-[#1F6F9F]" : "text-[#6B778C] hover:bg-[#F5F7FA]"}`}
          >
            <strong className="block text-[11px]">{en}</strong>
            <span className="text-[9px]">{zh}</span>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-12 gap-4">
        <Card
          title="Freight Activity & Allocation"
          subtitle="歷史 PCR 運輸流程示意"
          className="col-span-5"
          action={<Badge tone="historical">REFERENCE</Badge>}
        >
          <div className="px-5 pb-5">
            <div className="flex items-center gap-2">
              {d.flow.map((x, i) => (
                <div key={x} className="contents">
                  <div className="flex-1 rounded border border-[#DED7EB] bg-[#F8F6FB] p-3 text-center text-[9px] font-semibold text-[#5E4A89]">
                    {x}
                  </div>
                  {i < d.flow.length - 1 && <span>→</span>}
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-lg bg-[#F5F7FA] p-3 text-[9px] leading-5 text-[#6B778C]">
              <strong>歷史公式：</strong>
              {d.formula}
              <br />
              <strong>所需活動數據：</strong>
              {d.data}
            </div>
          </div>
        </Card>
        <Card
          title="Allocation Method Matrix"
          subtitle="企業實際分配參數尚未揭露"
          className="col-span-7"
        >
          <div className="px-5 pb-5">
            <table className="w-full text-left text-[9px]">
              <thead>
                <tr className="bg-[#F5F7FA] text-[#6B778C]">
                  <th className="p-3">分配對象</th>
                  <th className="p-3">歷史 PCR 可用分配基礎</th>
                  <th className="p-3">Kerry 實際參數</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF0F3]">
                {rows.map((r) => (
                  <tr key={r[0]}>
                    <td className="p-3 font-semibold text-[#344563]">{r[0]}</td>
                    <td className="p-3 text-[#6B778C]">{r[1]}</td>
                    <td className="p-3 text-[#9C6B13]">{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Accounting() {
  const [selected, setSelected] = useState(0);
  const stages = [
    ["Material Acquisition", "N/A"],
    ["Transport Service", "N/A"],
    ["End-of-life", "N/A"],
  ];
  return (
    <div className="grid grid-cols-12 gap-4">
      <Card
        title="Emission Accounting Flow"
        subtitle="僅呈現架構，不以未知值生成 Sankey"
        className="col-span-8"
        action={<Badge tone="missing">NO INVENTORY DATA</Badge>}
      >
        <div className="px-5 pb-5">
          <div className="flex items-center gap-3">
            {stages.map(([x, v], i) => (
              <div key={x} className="contents">
                <button
                  onClick={() => setSelected(i)}
                  className={`flex-1 rounded-lg border p-4 text-left ${selected === i ? "border-[#287BAF] bg-[#EAF3F8]" : "border-[#E1E5EA]"}`}
                >
                  <strong className="text-[10px] text-[#344563]">{x}</strong>
                  <span className="mt-3 block text-xl font-bold text-[#A0AAB6]">{v}</span>
                  <span className="text-[8px] text-[#8995A5]">tCO₂e · share N/A</span>
                </button>
                <span className="text-[#A0AAB6]">→</span>
              </div>
            ))}
            <div className="rounded-lg bg-[#172B4D] p-4 text-white">
              <span className="text-[8px] text-[#B9C5D4]">VERIFIED TOTAL</span>
              <strong className="mt-2 block text-xl">未複核</strong>
              <span className="text-[8px]">kgCO₂e/tkm</span>
            </div>
          </div>
          <div className="mt-4 rounded-lg bg-[#F5F7FA] p-3 text-[9px] text-[#6B778C]">
            已選階段：{stages[selected][0]} · 階段排放量、百分比與年度貨運活動量皆為 N/A。
          </div>
        </div>
      </Card>
      <Card title="Visualization Gate" subtitle="未來資料介面" className="col-span-4">
        <div className="space-y-2 px-5 pb-5 text-[9px] leading-5 text-[#6B778C]">
          <p className="rounded bg-[#F5F7FA] p-3">目前禁止以虛構線寬、百分比或熱點排名繪圖。</p>
          <p className="rounded bg-[#F5F7FA] p-3">
            取得正式查證清冊後，才允許依實際 stage emissions 與 allocation results 切換為 Sankey
            Diagram。
          </p>
        </div>
      </Card>
    </div>
  );
}

function Waste() {
  const [open, setOpen] = useState("included");
  const included = [
    "包裝耗材",
    "配送單",
    "車輛輪胎、機油及保養耗材",
    "耗材運輸",
    "廢水處理",
    "營運廢棄物",
    "焚化、掩埋及清運",
  ];
  const excluded = ["回收處理超出服務系統之部分", "車輛報廢", "倉儲設備報廢"];
  const matrix = [
    ["道路能源", "TTW", "TTW + WTT", "TTW + WTT", "歷史 PCR 服務生命週期"],
    ["場站能源", "適用時納入", "含上游", "含上游", "依服務流程判定"],
    ["包材／保養", "不納入", "通常不納入", "審查／待核", "歷史 PCR 可納入"],
    ["廢水／廢棄物", "不納入", "通常不納入", "審查／待核", "歷史 PCR 可納入"],
  ];
  return (
    <div className="space-y-4">
      <Card
        title="Included / Excluded Process Matrix"
        subtitle="Historical PCR v1.0 reference"
        action={<Badge tone="historical">HISTORICAL PCR</Badge>}
      >
        <div className="px-5 pb-5">
          <div className="mb-3 flex gap-2">
            {[
              ["included", "Included Process"],
              ["excluded", "Excluded Process"],
            ].map(([id, x]) => (
              <button
                key={id}
                onClick={() => setOpen(id)}
                className={`rounded px-3 py-2 text-[9px] font-semibold ${open === id ? "bg-[#172B4D] text-white" : "bg-[#F0F2F5] text-[#6B778C]"}`}
              >
                {x}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(open === "included" ? included : excluded).map((x) => (
              <div
                key={x}
                className="rounded-lg border border-[#E2E6EA] p-3 text-[9px] text-[#52647A]"
              >
                {x}
              </div>
            ))}
          </div>
        </div>
      </Card>
      <div className="p-3">現行方法與項目請見服務碳足跡的系統邊界。此處只作歷史參照。</div>
    </div>
  );
}
function Evidence() {
  const groups = [
    [
      "V2 Reference · UNVERIFIED",
      "official",
      [
        "證書編號與查證／標示強度",
        "ISO 14067:2018",
        "SGS 與查證／核定日期",
        "服務名稱與公開涵蓋描述",
      ],
    ],
    [
      "Historical PCR Reference",
      "historical",
      ["三階段生命週期架構", "FTL／LTL 活動與分配方法", "包材、保養與廢棄處理邊界"],
    ],
    [
      "Not Available",
      "missing",
      ["Kerry 實際 PCR 版本", "活動數據期間", "階段排放量與占比", "實際分配參數與年度 tkm"],
    ],
  ] as const;
  return (
    <div className="grid grid-cols-3 gap-4">
      {groups.map(([title, tone, items]) => (
        <Card
          key={title}
          title={title}
          subtitle="Evidence status"
          action={<Badge tone={tone}>{title.toUpperCase()}</Badge>}
        >
          <div className="space-y-2 px-5 pb-5">
            {items.map((x) => (
              <div key={x} className="rounded-lg bg-[#F7F9FA] p-3 text-[9px] text-[#52647A]">
                {x}
              </div>
            ))}
            <p className="text-[8px] leading-4 text-[#8995A5]">
              {tone === "missing" ? "缺失值保持 N/A，不以 0 替代。" : "所有敘述均依證據層級標示。"}
            </p>
          </div>
        </Card>
      ))}
    </div>
  );
}

function Sources() {
  const docs = [
    [
      "環境部碳標籤原始紀錄",
      "證書與標示資訊",
      "https://cfp.moenv.gov.tw/Carbon/WebPage/visitors/FLProductinfoView.aspx?SerialNo=652D371C2A7FECFD58F43A19F0A96D10",
    ],
    [
      "嘉里大榮 2025 年永續報告書",
      "企業公開資訊",
      "https://financialfilings.com/filings/kerry-tj-2608/environmental-social-information/2026/73416546/",
    ],
    [
      "公路貨運服務碳足跡計算手冊",
      "產業方法參考",
      "https://www.iot.gov.tw/uploads/asset/data/66198008367376304acd4ead/TDF002.pdf#page=380",
    ],
    [
      "公路貨運服務 PCR v1.0",
      "Historical PCR",
      "https://www.iot.gov.tw/uploads/asset/data/66198008367376304acd4ead/TDF002.pdf#page=420",
    ],
    ["環境部 PCR 版本清單", "版本查詢", "https://data.moenv.gov.tw/dataset/detail/cfp_p_06"],
    [
      "自願性產品碳足跡核定標示及管理辦法",
      "法規來源",
      "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCODE=O0020142",
    ],
  ];
  return (
    <Card
      title="Source Documents"
      subtitle="外部來源 · 在新分頁開啟"
      action={<Badge>PUBLIC SOURCES</Badge>}
    >
      <div className="grid grid-cols-2 gap-3 px-5 pb-5">
        {docs.map(([title, type, url], i) => (
          <a
            key={url}
            href={url}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-3 rounded-lg border border-[#E1E5EA] p-4 hover:border-[#9FBFD3] hover:bg-[#FAFCFD]"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#EAF3F8] text-[10px] font-bold text-[#287BAF]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0 flex-1">
              <strong className="block text-[10px] text-[#344563]">{title}</strong>
              <span className="mt-1 block text-[8px] text-[#8995A5]">{type}</span>
            </span>
            <span className="text-[#287BAF]">↗</span>
          </a>
        ))}
      </div>
    </Card>
  );
}

function Rules() {
  const rules = [
    "不受全域 KERRY／REP 案例切換影響。",
    "不得將證書數值當成 LCA 自行核算結果。",
    "不得直接判定證書結果與 現行服務口徑、WTW 或其他 LCA 邊界等價。",
    "產業通用方法學不得標示為 Kerry 實際核算方法。",
    "缺失值維持 N/A，不得以零、估算值或產業平均替代。",
  ];
  const future = [
    "正式 PCR 與版本",
    "SGS 查驗聲明書",
    "產品碳足跡報告",
    "活動數據與盤查清冊",
    "階段結果與分配參數",
  ];
  return (
    <div className="grid grid-cols-12 gap-4">
      <Card
        title="Integration Rules"
        subtitle="Evidence-safe integration"
        className="col-span-7"
        action={<Badge tone="warning">GUARDRAILS</Badge>}
      >
        <div className="space-y-2 px-5 pb-5">
          {rules.map((x, i) => (
            <div
              key={x}
              className="flex gap-3 rounded-lg bg-[#F8F9FB] p-3 text-[10px] text-[#52647A]"
            >
              <strong className="text-[#C49A46]">0{i + 1}</strong>
              {x}
            </div>
          ))}
        </div>
      </Card>
      <Card title="Future Data Interface" subtitle="待正式證據連接" className="col-span-5">
        <div className="space-y-2 px-5 pb-5">
          {future.map((x) => (
            <div
              key={x}
              className="flex items-center justify-between rounded border border-[#E3E7EC] p-3 text-[9px] text-[#52647A]"
            >
              <span>{x}</span>
              <Badge tone="missing">PENDING</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default function KerryOfficialReferencePage({ onBack }: { onBack: () => void }) {
  const [section, setSection] = useState("certificate");
  return (
    <>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Badge>EXTERNAL BENCHMARK</Badge>
            <Badge tone="warning">EVIDENCE-GRADED</Badge>
            <span className="text-[9px] text-[#8995A5]">不受 Case Selector 影響</span>
          </div>
          <h1 className="mt-2 text-[24px] font-bold tracking-[-.025em] text-[#172B4D]">
            Kerry Official Carbon Footprint
          </h1>
          <p className="mt-1 text-xs text-[#6B778C]">
            Methodology & Evidence · 常溫貨運公開查證與方法學參考
          </p>
        </div>
        <button
          onClick={onBack}
          className="rounded-lg border border-[#DCE2E8] bg-white px-3 py-2.5 text-xs font-semibold text-[#52647A]"
        >
          ← 返回 04 · Service Carbon Footprint
        </button>
      </div>
      <div className="mb-4 grid grid-cols-8 rounded-[10px] border border-[#E1E5EA] bg-white p-1.5">
        {sections.map(([id, zh, en], i) => (
          <button
            key={id}
            onClick={() => setSection(id)}
            title={en}
            className={`rounded-lg px-2 py-2.5 text-left ${section === id ? "bg-[#EAF3F8] text-[#1F6F9F]" : "text-[#6B778C] hover:bg-[#F5F7FA]"}`}
          >
            <span className="mr-1 text-[8px] font-bold opacity-60">0{i + 1}</span>
            <span className="text-[9px] font-bold">{zh}</span>
          </button>
        ))}
      </div>
      {section === "certificate" && <Certificate />}
      {section === "boundary" && <KerryLifeCycleBoundary />}
      {section === "allocation" && <KerryFreightAllocation />}
      {section === "accounting" && <Accounting />}
      {section === "waste" && <Waste />}
      {section === "evidence" && <Evidence />}
      {section === "sources" && <Sources />}
      {section === "rules" && <Rules />}
      <div className="mt-4 flex items-start gap-2 rounded-lg border border-[#DDE3E8] bg-[#F8FAFB] px-4 py-3 text-[8px] leading-4 text-[#7B899B]">
        <strong className="text-[#52647A]">Methodology notice</strong>
        <span>
          本模組呈現公開證書與歷史方法參考；除 V2 Reference · UNVERIFIED
          外，不代表嘉里大榮實際核算方法、系統邊界或排放結構。
        </span>
      </div>
    </>
  );
}
