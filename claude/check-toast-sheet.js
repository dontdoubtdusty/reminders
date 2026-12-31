// Check: right after a reminder is finished, the Undo toast must not cover the add sheet. Finishes one with a real
// one-second touch hold, opens the sheet while the toast shows, taps the title box, types and adds; passes when the tap
// reaches the box and the new reminder is saved.
// Usage: node reminders/claude/check-toast-sheet.js [app-folder] [--shot file.jpg]   (default: this repo; give a copy to test an old version)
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
}).listen(8795);

const EDGE = ["C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe"].find(fs.existsSync);
const prof = fs.mkdtempSync(path.join(os.tmpdir(), "toastsheet-"));
const edge = cp.spawn(EDGE, ["--headless=new", "--disable-features=msWindowTabManagerPublic", "--remote-debugging-port=9344", "--user-data-dir=" + prof, "--no-first-run", "about:blank"]);
// Deletes the throwaway browser profile however the script ends; retries because Edge holds its files for a moment after it closes
process.on("exit", () => { edge.kill(); for (let i = 0; i < 40 && fs.existsSync(prof); i++) { try { fs.rmSync(prof, { recursive: true, force: true }); } catch { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250); } } });

(async () => {
  let v; for (let i = 0; i < 60 && !v; i++) { await sleep(250); try { v = await (await fetch("http://127.0.0.1:9344/json/version")).json(); } catch (e) {} }
  const ws = new WebSocket(v.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const wait = new Map();
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } };
  const send = (method, params = {}, sessionId) => new Promise(r => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
  const { result: { targetId } } = await send("Target.createTarget", { url: "about:blank" });
  const { result: { sessionId } } = await send("Target.attachToTarget", { targetId, flatten: true });
  const s = (m, p) => send(m, p, sessionId);
  const ev = async e => (await s("Runtime.evaluate", { expression: e, returnByValue: true })).result.result?.value;
  await s("Emulation.setDeviceMetricsOverride", { width: 412, height: 915, deviceScaleFactor: 1, mobile: true });
  await s("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
  // A touch at the centre of the first element matching css, held for ms
  const touch = async (css, ms = 60) => {
    const p = await ev(`(() => { const r = document.querySelector(${JSON.stringify(css)}).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
    await s("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [p] }); await sleep(ms);
    await s("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); await sleep(300); return p;
  };
  const add = async t => { await touch("#fab"); await touch("#edt"); await s("Input.insertText", { text: t }); await touch("[data-a=esave]"); };
  const runs = 3; let bad = 0;
  for (let i = 1; i <= runs; i++) {
    await s("Page.navigate", { url: "http://localhost:8795/" }); await sleep(1500);
    await ev("localStorage.clear()"); await s("Page.reload", {}); await sleep(1500);
    await add("first one");
    await touch(".it .ck", 1300); await sleep(600);              // finish it: the Undo toast is now showing
    await touch("#fab");
    if (SHOT && i === 1) fs.writeFileSync(SHOT, Buffer.from((await s("Page.captureScreenshot", { format: "jpeg", quality: 75 })).result.data, "base64"));
    const p = await touch("#edt");
    const hit = await ev(`(() => { const e = document.elementFromPoint(${p.x}, ${p.y}); return e ? (e.id || e.tagName) + ' / toast on: ' + document.getElementById('toast').classList.contains('on') : 'nothing'; })()`);
    await s("Input.insertText", { text: "second one" }); await touch("[data-a=esave]");
    const saved = await ev(`(JSON.parse(localStorage.getItem('tidy-v1')) || { items: [] }).items.map(x => x.t).join(', ')`);
    const ok = saved.includes("Second One");
    if (!ok) bad++;
    console.log(`${ok ? "PASS" : "FAIL"}  run ${i}: tap on the title box hit ${hit}; saved: [${saved}]`);
  }
  console.log(bad ? `VERDICT: FAIL (${bad} of ${runs})` : `VERDICT: PASS (${runs} of ${runs})`);
  ws.close(); edge.kill(); server.close(); process.exit(bad ? 1 : 0);
})();
