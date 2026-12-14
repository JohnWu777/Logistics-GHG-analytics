/* Additional checks against the running local production build. */
const { chromium } = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const url = 'http://127.0.0.1:' + Number(process.argv[2] || 8068);
const log = {pages:0, charts:0, filters:0, gasConversions:0, pagination:0, queries:0, tables:[], selectors:[], errors:[]};
const gases = JSON.parse(fs.readFileSync('dashboard/public/data/gwp.json'));
async function check() {
  const browser = await chromium.launch({channel:'chrome', headless:true});
  try {
    const page = await browser.newPage({ viewport: {width:1440,height:960} });
    page.on('pageerror', e => log.errors.push(e.message));
    await page.route('**/*', route => route.request().url().startsWith(url+'/') ? route.continue() : route.abort());
    await page.goto(url);
    const main = page.locator('main');
    await main.locator('h1').waitFor();
    const notice = page.waitForEvent('dialog').then(async d => {assert.match(d.message(),/CONDITIONAL/);await d.dismiss()});
    await Promise.all([notice,page.getByLabel('通知').click()]);
    for (const [who,profile] of [['REP','P1'],['KERRY','P1'],['REP','P0'],['REP','P2']]) {
      await page.locator('header select').nth(0).selectOption(profile);
      await page.locator('header select').nth(2).selectOption(who);
      for (let i=0;i<9;i++) {
        if(profile!=='P1' && i!==2 && i!==3)continue;
        await page.locator('aside nav button').nth(i).click();
        const tabs=i===4 ? main.locator('button[title]') : main.getByRole('tab');
        const n=await tabs.count();
        for(let j=0;j<Math.max(1,n);j++) {
          if(profile!=='P1' && !(i===2 && j===4 || i===3 && (j===4||j===5)))continue;
          if(n) await tabs.nth(j).click();
          if(i===6 && who==='KERRY' && [1,2,4].includes(j)) {
            const slider=main.getByLabel('節電率');
            await slider.waitFor();
            for(const pos of [0,100,50]){
              await slider.fill(String(pos));assert.equal(await slider.inputValue(),String(pos));
            }
          }
          await main.getByText("載入風險圖…").waitFor({state:"hidden"});
          if(i===6 && j===5 && who==='REP')await page.getByLabel('風險策略').waitFor();
          log.pages++;
          const charts=await main.locator('svg:visible').evaluateAll(nodes=>nodes.map(n=>[n.getBoundingClientRect().width,n.getBoundingClientRect().height,n.outerHTML.match(/(?:NaN|Infinity)/g)]));
          for(const [w,h,error] of charts){assert.ok(w>0&&h>0&&!error,[who,i,j,w,h,error].join('/'));log.charts++}
          for (const box of await main.locator('[data-table]:visible').all()){
            const id=await box.getAttribute('data-table');
            if(log.tables.includes(id))continue;
            log.tables.push(id);
            const q=box.getByPlaceholder('搜尋此表');
            await q.fill('NO_MATCH_GHG_7DF043');
            assert.match(await box.innerText(),/0 筆/);
            await q.fill('');
            for(const select of await box.locator('select').all()){
              await select.selectOption({index:1});
              assert.ok(await select.inputValue());
              await select.selectOption({index:0});
              log.filters++;
            }
            const next=box.getByText('下一頁',{exact:true});
            if(await next.count()){
              await next.click();assert.match(await box.innerText(),/2 \/ /);
              await box.getByText('上一頁',{exact:true}).click();log.pagination++;
            }
          }
          const mass=main.getByLabel('氣體質量');
          if(await mass.count()){
            const sels=mass.locator('..').locator('select');
            for(const gas of gases.filter(r=>r.case_id===who+'-TW-25')){
              await sels.nth(0).selectOption(gas.gas);
              for(const edition of ['AR5','AR6']){
                await sels.nth(1).selectOption(edition);await mass.fill('2');
                const factor=edition==='AR5'? Math.round(gas.baseline_kg/gas.gas_kg*1e6)/1e6:gas.ar6_gwp;
                assert.equal(await mass.locator('..').locator('b').innerText(),(factor*2).toLocaleString('en-US',{minimumFractionDigits:3,maximumFractionDigits:3})+' kgCO₂e');
                log.gasConversions++;
              }
            }
          }
          for (const select of await main.locator('select:visible:not([data-table] select)').all()){
            const opts=await select.locator('option').allTextContents();
            if(opts.length<2)continue;
            const before=await select.inputValue();
            const tag=await select.getAttribute('aria-label')||await select.getAttribute('name')||opts[0];
            await select.selectOption({index:opts.length-1},{timeout:5000});
            assert.equal(await select.locator('option:checked').innerText(),opts.at(-1));
            if(await select.locator('option').evaluateAll((os,v)=>os.some(o=>o.value===v),before))await select.selectOption(before);
            log.selectors.push([who,i,j,tag]);
          }
          assert.doesNotMatch(await main.innerText(),/NaN|Infinity|undefined/);
        }
      }
      await main.getByText('返回總覽',{exact:true}).click();
      await main.getByText('下載年度小計',{exact:false}).waitFor();
    }
    for(const method of ['residual_mad','isolation_forest'])for(const sort of ['score','date','residual']){
      const path=url+'/lookup?profile=P1&case=REP&mode=audit&method='+method+'&sort='+sort+'&limit=10';
      const rows=await (await page.request.get(path)).json();
      assert.equal(rows.length,10);
      assert.ok(rows.every(r=>r.method===method));
      const r=rows[0];
      const params=new URLSearchParams(Object.fromEntries(['vehicle_id','vehicle_type','record_date','route','flag'].map(k=>[k,String(r[k])])));
      const subset=await (await page.request.get(path+'&'+params)).json();
      assert.ok(subset.some(s=>s.trip_id===r.trip_id));log.queries+=2;
    }
    assert.deepEqual(log.errors,[]);
    assert.equal(log.tables.length,107);
    assert.equal(log.pages,104);
    assert.equal(log.gasConversions,10);
    fs.mkdirSync('.local',{recursive:true});
    fs.writeFileSync('.local/controls.json',JSON.stringify(log,null,2)+'\n');
    console.log({...log,tables:log.tables.length,selectors:log.selectors.length});
  } finally { await browser.close() }
}
check().catch(e=>{console.error(e);process.exitCode=1});
