// Offline helper. Always tries the internet first, so new versions you upload show up right away;
// falls back to the last saved copy when there's no connection. Your budget data is never touched here.
const CACHE='big-juicy-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  // Sync traffic (Firebase sign-in and database, on googleapis.com) goes straight to the network, never the cache
  const r=e.request,h=new URL(r.url).hostname;if(r.method!=='GET'||(h.endsWith('googleapis.com')&&h!=='fonts.googleapis.com'))return;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(k=>k.put(r,c))}return res})
    .catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('./'):undefined))));
});

// Push notifications (sent by the notify-functions Cloud Function through Firebase Cloud Messaging)
// renotify: a new push with the same tag as one still in the tray (yesterday's, say) buzzes again instead of swapping in silently
// A reminder with a time comes with its snooze key and secret: its notification gets Snooze 15 min and Later today
// buttons (Chrome shows at most two), which tell the server to send it again later. Swiping it away means tomorrow,
// since it comes again at its time the next day until it is done.
const SNOOZE_URL='https://us-central1-big-juicy-apps.cloudfunctions.net/snooze';
function show(d){
  const o={body:d.body||'',tag:d.tag||undefined,renotify:!!d.tag,icon:'icon-192.png',badge:'badge.png',data:{url:'./',d}};
  if(d.key&&d.tok&&d.uid){o.data.url='./#r='+encodeURIComponent(d.key.slice(2));o.actions=[{action:'snooze',title:'Snooze 15 min'},{action:'later',title:'Later today'}]}
  return self.registration.showNotification(d.title||'Big Nudgy',o);
}
self.addEventListener('push',e=>{
  let p={};try{p=e.data?e.data.json():{}}catch(x){}
  e.waitUntil(show(p.data||p.notification||p));
});
self.addEventListener('notificationclick',e=>{
  const n=e.notification,data=n.data||{},d=data.d||{};
  n.close();
  // A snooze button: ask the server to send it again later. No connection: show it again so it isn't lost.
  if(e.action=='snooze'||e.action=='later'){
    e.waitUntil(fetch(SNOOZE_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({u:d.uid,a:'reminders',k:d.key,s:d.tok,w:e.action})})
      .then(r=>{if(!r.ok)throw r.status})
      .catch(()=>show({...d,body:'Couldn\u2019t snooze (no connection?): '+(d.body||'')})));
    return;
  }
  // A tap: open the app (on that reminder, if it was one), or bring it to the front
  const url=data.url||'./',id=url.startsWith('./#r=')?decodeURIComponent(url.slice(5)):'';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
    for(const c of l){if('focus' in c){if(id)c.postMessage({open:id});return c.focus()}}
    return clients.openWindow(url);
  }));
});
