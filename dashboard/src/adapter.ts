import catalog from "./meta.json";
export type Row = Record<string, any>;
export type Rows = Row[];
export type Spec = typeof catalog.total;
export const meta: Record<string, Spec> = catalog;
export const org = "ISO14064_1",
  chain = "ISO14083",
  cfp = "ISO14067";
export const fwNames: Record<string, string> = {
  [org]: "ISO 14064-1",
  [chain]: "ISO 14083",
  [cfp]: "ISO 14067",
};
export const where = (rows: Rows, key: Row) =>
  rows.filter((x) => Object.entries(key).every(([k, v]) => x[k] === v));
export function one(rows: Rows, key: Row) {
  const hits = where(rows, key);
  if (hits.length !== 1) throw Error("資料鍵不唯一或缺少 " + JSON.stringify(key));
  return hits[0];
}
export function sum(rows: Rows, col: string) {
  if (!rows.length || rows.some((x) => !Number.isFinite(x[col]))) return null;
  return rows.reduce((a, x) => a + x[col], 0);
}
export const n = (v: unknown, d = 3) =>
  typeof v === "number" && Number.isFinite(v)
    ? v.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d })
    : "—";
export const fmt = (v: unknown) =>
  typeof v === "number"
    ? v.toLocaleString("en-US", { maximumFractionDigits: 8 })
    : v == null
      ? "—"
      : String(v);
export const pct = (v: number) => (Number.isFinite(v) ? n(v * 100, 2) + "%" : "—");
export const ratio = (v: number | null, z: number | null) =>
  v != null && z != null && z > 0 ? v / z : null;
export const ton = (v: number | null) => ratio(v, 1000);
export const ref =
  "https://github.com/JohnWu777/Logistics-GHG-analytics/blob/main/";
export async function loadData() {
  const data: Record<string, Rows> = {};
  await Promise.all(
    Object.keys(meta)
      .filter((k) => k !== "risk")
      .map(async (k) => {
        const resp = await fetch("./data/" + k + ".json");
        if (!resp.ok) throw Error("Missing " + k);
        const raw = await resp.arrayBuffer();
        const digest = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", raw)), (v) =>
          v.toString(16).padStart(2, "0"),
        ).join("");
        if (digest !== meta[k].digest) throw Error("Digest " + k);
        const rows: Rows = JSON.parse(new TextDecoder().decode(raw));
        if (rows.length !== meta[k].count) throw Error("Count " + k);
        if (!rows.length || rows.some((r) => r.activity_year != null && r.activity_year !== 2025))
          throw Error("Schema " + k);
        data[k] = rows;
      }),
  );
  for (const c of ["KERRY-TW-25", "REP-TW-25"])
    for (const p of ["P0", "P1", "P2"]) {
      for (const fw of [org, chain, cfp]) {
        const hit = one(data.total, { case_id: c, profile: p, accounting_framework: fw });
        if (c.startsWith("K") && fw !== org && (hit.known_t !== null || hit.kg_per_tkm !== null))
          throw Error("Case boundary");
      }
    }
  return data;
}
export function selectData(db: Record<string, Rows>, who: string, p: string) {
  const result: Record<string, Rows> = {};
  for (const [k, rows] of Object.entries(db)) {
    const scope = meta[k].scope;
    const deny =
      ((scope === "REP" || scope === "KERRY") && scope !== who) ||
      (k === "oat" && p !== "P1") ||
      (p === "P0" && ["two", "strategies", "circular", "coverage", "kscreen", "fuelScreen"].includes(k));
    result[k] = deny
      ? []
      : rows.filter(
          (x) => (!x.case_id || x.case_id === who + "-TW-25") && (!x.profile || x.profile === p),
        );
  }
  return result;
}
export function download(file: string, rows: Rows, context: Row) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob(
      [
        JSON.stringify(
          { dataVersion: "2025.1", year: 2025, ...context, source: meta[file], rows },
          null,
          2,
        ),
      ],
      { type: "application/json" },
    ),
  );
  a.download = [context.case_id, context.profile, file].join("_") + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
