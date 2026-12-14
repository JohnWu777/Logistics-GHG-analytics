const { chromium } = require("playwright");
const fs = require("node:fs"),
  assert = require("node:assert/strict");
const url = "http://127.0.0.1:" + (process.argv[2] || 8068);
const read = (k) =>
  JSON.parse(fs.readFileSync(__dirname + "/../dashboard/public/data/" + k + ".json"));
const cases = ["REP", "KERRY"],
  profiles = ["P1", "P0", "P2"];
const result = [],
  errors = [],
  seen = new Set();
const out = process.env.SCREEN || __dirname + "/../.local/screens";
fs.mkdirSync(out, {recursive:true});
async function run() {
  const b = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const g = await b.newPage({ viewport: { width: 1440, height: 960 } });
    g.setDefaultTimeout(5000);
    g.on("pageerror", (e) => {
      errors.push(e.message);
      console.error(e);
    });
    g.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.status() + " " + r.url());
    });
    await g.route("**/*", (r) =>
      r
        .request()
        .url()
        .startsWith(url + "/")
        ? r.continue()
        : r.abort(),
    );
    const chk = (name, c) => {
      assert.ok(c, name);
      result.push(name);
    };
    const shot = async (id) => g.screenshot({ path: out + "/" + id + ".png" });
    const nav = g.locator("aside nav button"),
      main = g.locator("main"),
      tabs = main.getByRole("tab"),
      header = g.locator("header select");
    const go = async (i) => nav.nth(i).click();
    const sub = async (i) => tabs.nth(i).click();
    const body = () => main.innerText();
    const has = async (s) => chk(s, (await body()).includes(s));
    const select = async (i, s) => header.nth(i).selectOption(s);
    await g.goto(url);
    await main.locator("h1").waitFor({timeout: 30000});
    chk("nine nav items", (await nav.count()) === 9);
    await shot("overview");
    const [dl] = await Promise.all([
      g.waitForEvent("download"),
      main.getByText("下載年度小計").click(),
    ]);
    const file = JSON.parse(fs.readFileSync(await dl.path()));
    chk(
      "download isolation",
      file.profile === "P1" &&
        file.rows.length === 3 &&
        file.rows.every((r) => r.case_id === "REP-TW-25"),
    );
    for (const who of cases)
      for (const p of profiles) {
        await go(0);
        await select(2, who);
        await select(0, p);
        const expected = read("total").filter(
          (r) => r.case_id === who + "-TW-25" && r.profile === p,
        );
        for (const r of expected)
          if (r.known_t != null)
            await has(
              r.known_t.toLocaleString("en-US", {
                minimumFractionDigits: 3,
                maximumFractionDigits: 3,
              }),
            );
        for (let i = 0; i < 9; i++) {
          await go(i);
          const count = await tabs.count();
          const sections = i === 4 ? main.locator("button[title]") : tabs;
          for (let t = 0; t < Math.max(1, i === 4 ? await sections.count() : count); t++) {
            if (count || (i === 4 && (await sections.count()))) await sections.nth(t).click();
            const txt = await body();
            const key = [who, p, i, t].join("-");
            chk(
              "render " + key,
              txt.length > 50 && !/NaN|Infinity|undefined|\bB[123]\b|\bTrack B\b|待串接/.test(txt),
            );
            if (i !== 4 && who === "KERRY")
              chk("isolation " + key, !/0\.319761|4,884\.309|6,660\.567/.test(txt));
            if (i === 3 && who === "KERRY") await has("NOT_CALCULATED");
            const view = await main.evaluate((m) => [
              m.scrollWidth - m.clientWidth,
              [...m.querySelectorAll("[data-table]")].map((x) => x.dataset.table),
            ]);
            if (view[0] > 2) errors.push("Overflow " + key + " " + view[0]);
            view[1].forEach((x) => seen.add(x));
            if (who === "REP" && p === "P1") {
              if (i === 3 && t === 0) {
                for (const x of [
                  "4,884.309",
                  "5,858.051",
                  "6,660.567",
                  "0.390977",
                  "0.468922",
                  "0.319761",
                  "12,492,587.624",
                  "20,829,835.503",
                ])
                  await has(x);
                await shot("service");
                await g.getByLabel("承運方").selectOption("contractor");
                await has("586.886");
              }
              if (i === 3 && t === 5) {
                await g.getByLabel("運單編號").fill("20250101-H01-000-1-S001");
                await g.getByText("查詢明細").click();
                await main.getByText("20250101-H01-000-1-S001", { exact: true }).waitFor();
                await has("10.17998");
              }
              if (i === 2 && t === 2) {
                await g.emulateMedia({ reducedMotion: "reduce" });
                await shot("flow");
                const l = main.locator("svg path[stroke-width]").first();
                if (await l.count()) await l.hover({ force: true });
              }
              if (i === 2 && t === 3) {
                await g.getByLabel("氣體質量").fill("2");
                await has("59.600");
              }
              if (i === 5 && t === 5) {
                await g.getByText("查詢明細").click();
                await main.getByText("residual_litres", { exact: true }).waitFor();
                await shot("anomaly");
              }
              if (i === 6 && t === 1) {
                await g.getByLabel("策略", { exact: true }).selectOption("S7");
                await g.getByLabel("程度").selectOption("high");
                await has("S7 · high");
              }
              if (i === 6 && t === 5) {
                await g.getByLabel("風險策略").selectOption("S7");
                await g.getByLabel("價格口徑").selectOption("adverse");
                await shot("risk");
              }
            }
            if (who === "KERRY" && p === "P1" && i === 6 && t === 2) {
              await g.getByLabel("節電率").fill("40");
              await has("4.0%");
              await shot("heat");
            }
          }
        }
      }
    for (const f of ["ISO 14083", "ISO 14067"]) {
      await select(2, "KERRY");
      await select(1, f);
      await go(0);
      await has("NOT_CALCULATED");
      await select(2, "REP");
      await select(0, "P1");
      await has(f + " · 已知排放構成");
      await go(6);
      await sub(5);
      await has("NOT_CALCULATED");
    }
    await select(1, "ISO 14064-1");
    await go(3);
    await sub(3);
    await select(1, "ISO 14067");
    await has("ISO 14067 · 分配流向");
    await select(0, "P2");
    await has("6,655.906");
    await select(2, "KERRY");
    await has("NOT_CALCULATED");
    await select(2, "REP");
    await select(0, "P1");
    await select(1, "ISO 14064-1");
    await go(5);
    await sub(1);
    await main.getByLabel("出發 H03").click();
    chk("network origin", (await main.getByLabel("路線",{exact:true}).inputValue()).startsWith("H03>"));
    await shot("network");
    const filter = main.getByLabel("trip facility_id", { exact: true });
    await filter.selectOption("H01");
    const [d2] = await Promise.all([
      g.waitForEvent("download"),
      main.locator("[data-table=trip] button").first().click(),
    ]);
    const subfile = JSON.parse(fs.readFileSync(await d2.path()));
    chk(
      "filtered download",
      subfile.rows.length > 1 && subfile.rows.every((x) => x.facility_id === "H01"),
    );
    await go(2);
    await sub(3);
    await g.getByLabel("氣體質量").fill("-1");
    await has("— kgCO₂e");
    await go(6);
    await sub(5);
    await select(0, "P0");
    await has("NOT_CALCULATED");
    await select(0, "P1");
    await g.getByLabel("風險策略").waitFor();
    chk(
      "all tables reached",
      seen.size ===
        Object.keys(JSON.parse(fs.readFileSync(__dirname + "/../dashboard/src/meta.json"))).length - 1,
    );
    await g.setViewportSize({ width: 1280, height: 800 });
    await go(0);
    await shot("compact");
    chk("desktop layout", await g.evaluate(() => document.documentElement.scrollWidth <= 1280));
    chk("no errors", errors.length === 0);
  } finally {
    await b.close();
    console.log("checks", result.length, "tables", seen.size, "errors", errors.slice(0, 12));
    fs.writeFileSync(
      out + "/BROWSER_TESTS.json",
      JSON.stringify({ result, errors, tables: [...seen] }, null, 2) + "\n",
    );
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
