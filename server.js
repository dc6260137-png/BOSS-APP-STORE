// Boss App Store server — bina koi package install kiye chalta hai: node server.js
// Panel: http://localhost:3000/admin  (password: ADMIN_PASSWORD ya boss123)
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const PORT = process.env.PORT || 3000;
const PASS = process.env.ADMIN_PASSWORD || 'boss123';
const DATA = path.join(__dirname, 'data.json');
const FILES = path.join(__dirname, 'files');
fs.mkdirSync(FILES, { recursive: true });
let apps = [];
try { apps = JSON.parse(fs.readFileSync(DATA, 'utf8')); } catch (e) {}
const save = () => fs.writeFileSync(DATA, JSON.stringify(apps, null, 2));
const send = (res, code, body, type) => { res.writeHead(code, {'Content-Type': type || 'application/json'}); res.end(body); };

http.createServer((req, res) => {
  const u = url.parse(req.url, true);
  if (u.pathname === '/api/apps' && req.method === 'GET') {
    return send(res, 200, JSON.stringify(apps.map(a => ({...a, apkUrl: '/files/' + a.id + '.apk'}))));
  }
  if (u.pathname === '/api/upload' && req.method === 'POST') {
    if (req.headers['x-panel-password'] !== PASS) return send(res, 401, JSON.stringify({error:'password galat'}));
    const q = u.query;
    const id = (q.id || Date.now().toString()).replace(/[^a-zA-Z0-9_-]/g, '');
    const out = fs.createWriteStream(path.join(FILES, id + '.apk'));
    req.pipe(out);
    out.on('finish', () => {
      const app = { id, name: q.name || 'App', pkg: q.pkg || '', versionName: q.versionName || '1.0',
        versionCode: parseInt(q.versionCode || '1'), description: q.description || '',
        category: q.category || 'Other', sizeBytes: fs.statSync(path.join(FILES, id + '.apk')).size,
        updatedAt: Date.now(), downloads: 0 };
      const i = apps.findIndex(a => a.id === id);
      if (i >= 0) { app.downloads = apps[i].downloads || 0; apps[i] = app; } else apps.unshift(app);
      save(); send(res, 200, JSON.stringify({ok: true, app}));
    });
    return;
  }
  if (u.pathname === '/api/delete' && req.method === 'POST') {
    if (req.headers['x-panel-password'] !== PASS) return send(res, 401, JSON.stringify({error:'password galat'}));
    const id = (u.query.id || '').replace(/[^a-zA-Z0-9_-]/g, '');
    apps = apps.filter(a => a.id !== id);
    try { fs.unlinkSync(path.join(FILES, id + '.apk')); } catch (e) {}
    save(); return send(res, 200, JSON.stringify({ok: true}));
  }
  if (u.pathname.startsWith('/files/')) {
    const f = path.join(FILES, path.basename(u.pathname));
    if (!fs.existsSync(f)) return send(res, 404, 'nahi mila', 'text/plain');
    res.writeHead(200, {'Content-Type': 'application/vnd.android.package-archive'});
    return fs.createReadStream(f).pipe(res);
  }
  if (u.pathname === '/' || u.pathname === '/admin') {
    return send(res, 200, `<!doctype html><meta charset=utf-8><title>Boss App Store Panel</title>
<body style="font-family:sans-serif;background:#0B1020;color:#fff;padding:24px">
<h1>👑 Boss App Store Panel</h1><p>Owner: Durgesh Choudhary</p>
<p>Apps: <b id=n></b></p><div id=list></div>
<p style="color:#9FB3D9">App upload/update Boss App Store app se hota hai: app kholo, 🌐 Server me is server ka address daalo, phir app ke page se "Server par bhejo" dabao. Dusre phone par wahi address daal kar Sync karo.</p>
<script>fetch('/api/apps').then(r=>r.json()).then(a=>{n.textContent=a.length;
list.innerHTML=a.map(x=>'<p>📦 <b>'+x.name+'</b> v'+x.versionName+' — '+x.category+
' <a style="color:#22D3EE" href="'+x.apkUrl+'">APK download</a></p>').join('')||'<p>Abhi koi app nahi hai.</p>'})</script>`, 'text/html');
  }
  send(res, 404, JSON.stringify({error: 'nahi mila'}));
}).listen(PORT, () => console.log('Boss App Store server chal raha hai: http://localhost:' + PORT + '/admin'));
