// Check: an optional time on a reminder (Catch Up plan L2). Old saves migrate; the edit sheet sets, keeps and clears a
// time; the tile shows it; the schedule sent to the push server carries each reminder's id and time; opening the app
// from a reminder's notification (#r=<id>) opens that reminder.
// Usage: node reminders/claude/check-time.js [app-folder] [--shot file.jpg]
"use strict";
const http = require("http"), fs = require("fs"), path = require("path"), cp = require("child_process"), os = require("os");
const args = process.argv.slice(2), SHOT = args.includes("--shot") ? path.resolve(args[args.indexOf("--shot") + 1]) : null;
const APP = path.resolve(args[0] && !args[0].startsWith("--") ? args[0] : path.join(__dirname, ".."));
const sleep = ms => new Promise(r => setTimeout(r, ms));

// Serves the app folder
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(APP, p);
  if (!f.startsWith(APP) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "Content-Type": { ".html": "text/html", ".js": "text/javascript" }[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(r);
}).listen(8796);

const EDGE = ["C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe"].find(fs.existsSync);
const prof = fs.mkdtempSync(path.join(os.tmpdir(), "nudgytime-"));
const edge = cp.spawn(EDGE, ["--headless=new", "--disable-features=msWindowTabManagerPublic", "--remote-debugging-port=9345", "--user-data-dir=" + prof, "--no-first-run", "about:blank"]);
// Deletes the throwaway browser profile however the script ends; retries because Edge holds its files for a moment after it closes
process.on("exit", () => { edge.kill(); for (let i = 0; i < 40 && fs.existsSync(prof); i++) { try { fs.rmSync(prof, { recursive: true, force: true }); } catch { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250); } } });

(async () => {
  let v; for (let i = 0; i < 60 && !v; i++) { await sleep(250); try { v = await (await fetch("http://127.0.0.1:9345/json/version")).json(); } catch (e) {} }
  const ws = new WebSocket(v.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const wait = new Map();
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } };
  const send = (method, params = {}, sessionId) => new Promise(r => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
  const { result: { targetId } } = await send("Target.createTarget", { url: "about:blank" });
  const { result: { sessionId } } = await send("Target.attachToTarget", { targetId, flatten: true });
  const s = (m, p) => send(m, p, sessionId);
  const ev = async e => (await s("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true })).result.result?.value;
  await s("Emulation.setDeviceMetricsOverride", { width: 412, height: 915, deviceScaleFactor: 1, mobile: true });
  await s("Page.enable");
  // Catch the options the app gives Push.init, so the schedule it would send to the server can be read
  await s("Page.addScriptToEvaluateOnNewDocument", { source: "let __P;Object.defineProperty(window,'Push',{configurable:true,get:()=>__P,set:v=>{__P=v;const i=v.init;v.init=o=>{window.__pushOpts=o;return i.call(v,o)}}})" });
  let bad = 0;
  const ok = (name, cond, got) => { if (!cond) bad++; console.log((cond ? "ok   " : "FAIL ") + name + (cond ? "" : "  got " + JSON.stringify(got))); };
  const go = async (hash = "") => { await s("Page.navigate", { url: "about:blank" }); await sleep(200); await s("Page.navigate", { url: "http://127.0.0.1:8796/index.html" + hash }); await sleep(1500); };
  const shot = async name => { if (!SHOT) return; const { result } = await s("Page.captureScreenshot", { format: "jpeg", quality: 80 }); fs.writeFileSync(SHOT.replace(/(\.jpg)?$/, "-" + name + ".jpg"), Buffer.from(result.data, "base64")); };

  // 1. Old saved data (version 0, no times) is migrated, not refused
  await go();
  await ev(`localStorage.setItem('tidy-v1', JSON.stringify({v:0,items:[{id:'old1',t:'Old One',rep:'week',due:''}],set:{theme:'light',since:1}}))`);
  await go();
  const m = await ev(`JSON.parse(localStorage.getItem('tidy-v1')||'null')`);
  const st = await ev(`({v:S.v, at:S.items[0].at, t:S.items[0].t})`);
  // Version 1 added the time; later versions (2: more repeats) keep it
  ok("old data migrates to the latest version with no time", st.v >= 1 && st.at === "" && st.t === "Old One", st);

  // 2. Add a reminder with a time
  await ev(`A.add()`); await sleep(200);
  await ev(`document.getElementById('edt').value='call mom'; const t=document.getElementById('etm'); t.value='17:30'; t.dispatchEvent(new Event('change',{bubbles:true}))`); await sleep(200);
  ok("sheet keeps the typed title after the time redraw", await ev(`document.getElementById('edt').value`) === "call mom");
  ok("No time button shows once a time is set", await ev(`!!document.querySelector('[data-a=enotime]')`));
  await shot("sheet");
  await ev(`A.erep({v:'month'})`); await sleep(100);
  ok("picking Monthly keeps the time", await ev(`document.getElementById('etm').value`) === "17:30");
  await ev(`A.esave()`); await sleep(300);
  const added = await ev(`S.items.find(x=>x.t=='Call Mom')`);
  ok("saved with its time and repeat", added && added.at === "17:30" && added.rep === "month", added);
  const tags = await ev(`[...document.querySelectorAll('.it')].map(e=>[...e.querySelectorAll('.tag')].map(t=>t.textContent).join('|'))`);
  ok("tile shows the time", tags.some(t => /5:30/.test(t)), tags);
  await shot("home");

  // 3. The schedule sent to the server carries id and time
  const sched = await ev(`window.__pushOpts && window.__pushOpts.schedule()`);
  const si = sched && sched.items.find(x => x.t === "Call Mom");
  ok("schedule has id and time", si && si.id === added.id && si.at === "17:30", sched);
  ok("schedule: no time is ''", sched && sched.items.find(x => x.t === "Old One").at === "", sched);

  // 4. No time clears it
  await ev(`A.edit({id:'${added.id}'})`); await sleep(200);
  await ev(`A.enotime()`); await sleep(100);
  ok("No time empties the box", await ev(`document.getElementById('etm').value`) === "");
  await ev(`A.esave()`); await sleep(200);
  ok("saved with no time", await ev(`S.items.find(x=>x.id=='${added.id}').at`) === "");

  // 5. Opening from a notification (#r=<id>) opens that reminder and clears the address
  await go("#r=" + added.id);
  ok("#r= opens that reminder", await ev(`!!ED && ED.id=='${added.id}' && !document.getElementById('dlg').hidden`));
  ok("#r= is cleared from the address", await ev(`location.hash`) === "");
  await go("#r=nosuch");
  ok("#r= for a gone reminder opens nothing", await ev(`!ED`));

  console.log(bad ? `FAIL: ${bad} case(s) failed` : "PASS: times on reminders");
  ws.close(); edge.kill(); server.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); try { edge.kill(); } catch (x) {} process.exit(2); });
