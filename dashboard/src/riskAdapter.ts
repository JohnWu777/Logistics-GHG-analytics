export type Profile = "P1" | "P2";
export type Strategy = "S6" | "S7";
export type Price = "reference" | "adverse" | "favorable";
export type Hist = { edges: number[]; counts: number[] };
export type CellKey = { profile: string; scenario: string; price_case: string };
export function at<T extends CellKey>(
  rows: T[],
  profile: string,
  scenario: string,
  price: string,
): T {
  const found = rows.filter(
    (x) => x.profile === profile && x.scenario === scenario && x.price_case === price,
  );
  if (found.length !== 1) throw Error("Joint risk key");
  return found[0];
}
export function validate(
  p: { version: string; base: string; schema: string },
  v: { version: string; base: string; scenario_schema_version: string },
) {
  if (p.version !== v.version || p.base !== v.base || p.schema !== v.scenario_schema_version)
    throw Error("Risk version");
}
