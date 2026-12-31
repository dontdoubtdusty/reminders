// Catch Up in Big Nudgy 0.19.0+: S13 more repeats (daily, every few days, some weekdays): when each comes back, the
// editor, the tile names, the data migration; S2 snapshot.
// Run: node reminders/claude/check-small.js <reminders folder> <empty output folder for screenshots>
"use strict";
const cp = require("child_process"), fs = require("fs"), path = require("path"), http = require("http");
const APP = process.argv[2], OUT = process.argv[3];
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", PORT = 9366, WEB = 8812;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png" };
let fails = 0; const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) fails++; };

// Serve the app folder over http so localStorage behaves as on the real site
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]), f = path.join(APP, u === "/" ? "index.html" : u); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); r.end(b); }); });

(async () => {
  await new Promise(r => srv.listen(WEB, r));
  fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(OUT, "prof-"));
  const ed = cp.spawn(EDGE, ["--headless=new", "--disable-features=msWindowTabManagerPublic", "--disable-gpu", `--remote-debugging-port=${PORT}`, `--user-data-dir=${prof}`, "about:blank"]);
  // Deletes the throwaway browser profile however the script ends; retries because Edge holds its files for a moment after it closes
  process.on("exit", () => { ed.kill(); for (let i = 0; i < 40 && fs.existsSync(prof); i++) { try { fs.rmSync(prof, { recursive: true, force: true }); } catch { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250); } } });
  let tabs; for (let i = 0; i < 40; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (tabs.length) break; } catch (e) {} await sleep(250); }
  const ws = new WebSocket(tabs.find(t => t.type === "page").webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const wait = new Map(); ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async x => { const r = await send("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) throw new Error(x + "\n" + JSON.stringify(r.result.exceptionDetails)); return r.result.result.value; };
  const size = async w => { await send("Emulation.setDeviceMetricsOverride", { width: w, height: 1800, deviceScaleFactor: 1, mobile: true }); await sleep(300); };
  const card = t => t[0]=='#'?`document.querySelector(${JSON.stringify(t)})`:`[...document.querySelectorAll('#app .card')].find(c=>c.querySelector('h3')?.textContent.replace(/^!/,'').startsWith(${JSON.stringify(t)}))`;
  // Screenshot of one card, found by its heading
  const shot = async (t, name) => { const b = await ev(`(()=>{const c=${card(t)};if(!c)return null;scrollTo(0,0);const r=c.getBoundingClientRect();return {x:r.x,y:r.y+scrollY,w:r.width,h:r.height}})()`);
    if (!b) { ok(false, "card for screenshot: " + t); return; }
    const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: Math.max(0, b.x - 8), y: b.y - 8, width: b.w + 16, height: b.h + 16, scale: 2 } }); fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.result.data, "base64")); };
  const open = async () => { await send("Page.navigate", { url: `http://127.0.0.1:${WEB}/index.html` }); await sleep(1200);
    for (let i = 0; i < 20 && !(await ev(`typeof S=='object'&&!!S&&!!document.querySelector('#app .card')`).catch(() => false)); i++) await sleep(250); };
  await send("Page.enable"); await send("Runtime.enable"); await size(412);
  await open();
  await ev(`S.set.theme='light';S.set.held=1;save();R()`);
  const t = await ev(`tdy()`);
  const dow = await ev(`parse(tdy()).getDay()`);

  // S13: when each repeat comes back
  const nx = await ev(`(()=>{const t=tdy(),d=n=>Math.round((parse(n)-parse(t))/DAY_MS);return [d(nextDue({rep:'day'})),d(nextDue({rep:'days',n:3})),d(nextDue({rep:'week'})),d(nextDue({rep:'wdays',wd:[parse(t).getDay()]})),d(nextDue({rep:'wdays',wd:[(parse(t).getDay()+2)%7,(parse(t).getDay()+5)%7]}))]})()`);
  ok(nx.join() === "1,3,7,7,2", "back in: daily 1, every 3 days 3, weekly 7, today's weekday only 7, two later weekdays 2: " + nx);
  ok((await ev(`repName({rep:'wdays',wd:[4,1,0]})`)) === "Mon, Thu, Sun" && (await ev(`repName({rep:'days',n:5})`)) === "Every 5 days" && (await ev(`repName({rep:'day'})`)) === "Daily", "tile names: Mon, Thu, Sun / Every 5 days / Daily");

  // Migration 2: odd data is made safe
  const mg = await ev(`(()=>{const s={v:1,items:[{id:'a',t:'A',rep:'yearly',at:''},{id:'b',t:'B',rep:'days',n:'200',at:''},{id:'c',t:'C',rep:'wdays',wd:[9,'x'],at:''},{id:'d',t:'D',rep:'wdays',wd:['3',1,1],at:''}],set:{}};MIGRATIONS[1](s);return JSON.stringify(s.items.map(r=>[r.rep,r.n,r.wd]))})()`);
  ok(mg === JSON.stringify([["", null, null], ["days", 60, null], ["week", null, []], ["wdays", null, [1, 3]]]), "migration: unknown repeat becomes Once, n capped to 60, empty weekdays become Weekly, weekdays cleaned: " + mg);

  // Editor: make an every-3-days reminder and a some-days reminder by tapping
  await ev(`S.items=[];save();R()`);
  await ev(`A.add()`); await ev(`document.getElementById('edt').value='Water plants'`);
  await ev(`document.querySelector('[data-a="erep"][data-v="days"]').click()`);
  ok(await ev(`!!document.getElementById('en')&&document.getElementById('edt').value=='Water plants'`), "Every few days shows a number box and keeps the typed title");
  await ev(`document.getElementById('en').value='4';document.querySelector('[data-a="esave"]').click()`);
  let it = await ev(`JSON.stringify(S.items[0])`);
  ok(/"rep":"days"/.test(it) && /"n":4/.test(it) && !/"wd"/.test(it), "saved as every 4 days: " + it);
  ok(await ev(`/Every 4 days/.test(document.querySelector('.it .tag').textContent)`), "tile tag says Every 4 days");

  await ev(`A.add()`); await ev(`document.getElementById('edt').value='Trash out'`);
  await ev(`document.querySelector('[data-a="erep"][data-v="wdays"]').click()`);
  ok(await ev(`document.querySelectorAll('[data-a="ewd"].on').length==1&&document.querySelector('[data-a="ewd"].on').dataset.v==String(parse(tdy()).getDay())`), "Some days starts with today's weekday picked");
  await size(320); await sleep(700); await shot("#dlg .card", "some-days-320"); await size(412);
  const other = (dow + 3) % 7;
  await ev(`document.querySelector('[data-a="ewd"][data-v="${other}"]').click()`);
  await ev(`document.querySelector('[data-a="ewd"][data-v="${dow}"]').click()`);
  await ev(`document.querySelector('[data-a="ewd"][data-v="${other}"]').click()`);
  ok(/Pick at least one day/.test(await ev(`document.querySelector('#toast').textContent`)), "the last day can't be turned off");
  await ev(`document.querySelector('[data-a="esave"]').click()`);
  it = await ev(`JSON.stringify(S.items[1])`);
  ok(it.includes(`"wd":[${other}]`) && /"rep":"wdays"/.test(it), "saved with only the other day: " + it);

  // Done: comes back on that weekday, and the toast says so
  await ev(`done(S.items[1].id)`);
  const back = await ev(`[S.items[1].due,document.querySelector('#toast').textContent]`);
  const want = await ev(`(()=>{for(let i=1;i<=7;i++){const d=addDays(tdy(),i);if(parse(d).getDay()==${other})return d}})()`);
  ok(back[0] === want && /Back on \w+day\./.test(back[1]), "done: back on " + want + ": " + back[1]);
  await ev(`done(S.items[0].id)`);
  ok(/Back in 4 days\./.test(await ev(`document.querySelector('#toast').textContent`)), "every 4 days: Back in 4 days.");
  // Changing the days of a waiting reminder brings it back now
  await ev(`A.edit({id:S.items[1].id})`); await ev(`document.querySelector('[data-a="ewd"][data-v="${dow}"]').click()`); await ev(`document.querySelector('[data-a="esave"]').click()`);
  ok((await ev(`S.items[1].due`)) === "", "changing the days shows it again now");
  // Switching to Weekly drops the extra settings
  await ev(`A.edit({id:S.items[0].id})`); await ev(`document.querySelector('[data-a="erep"][data-v="week"]').click()`); await ev(`document.querySelector('[data-a="esave"]').click()`);
  ok((await ev(`JSON.stringify(S.items[0])`)).indexOf('"n"') < 0, "Weekly carries no every-n setting");

  // S2 snapshot of Home
  await sleep(900);
  ok(await ev(`(()=>{const q=JSON.parse(localStorage.getItem('tidy-v1-snap')||'null');return !!q&&q.v==document.querySelector('.ver').textContent&&/Trash Out/.test(q.h.app)})()`), "Home snapshot saved with this version");

  await size(320);
  await ev(`A.edit({id:S.items[1].id})`);
  // The page itself is 327 px wide at 320 because of the header title (before this batch too); the sheet must fit
  const w = await ev(`Math.round(Math.max(...[...document.querySelectorAll('#dlg .card, #dlg .card *')].map(e=>e.getBoundingClientRect().right)))`); ok(w <= 320, `edit sheet fits at 320 px (${w})`);
  const small = await ev(`[...document.querySelectorAll('#dlg button')].filter(b=>b.offsetParent&&b.getBoundingClientRect().height<44).map(b=>b.textContent)`);
  ok(!small.length, "edit sheet buttons at least 44 px tall: " + small);
  await sleep(700); await shot("#dlg .card", "edit-320");
  await ev(`ED=null;R()`); await shot("#app", "home-320");

  ws.close(); ed.kill(); srv.close();
  console.log(fails ? `Verdict: FAIL (${fails})` : "Verdict: ALL PASS");
  process.exit(fails ? 1 : 0);
})().catch(e => { console.log("Verdict: FAIL " + e.message); process.exit(1); });
