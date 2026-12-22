// 👑 Boss App Store server — bina koi package install kiye chalta hai: node server.js
// Sundar store page: http://localhost:3000/   Panel: http://localhost:3000/admin
// Password: ADMIN_PASSWORD environment variable, warna boss123
// Owner: Durgesh Choudhary
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const PORT = process.env.PORT || 3000;
const PASS = process.env.ADMIN_PASSWORD || 'boss123';
const DATA = path.join(__dirname, 'data.json');
const FILES = path.join(__dirname, 'files');
const PHOTOS = path.join(__dirname, 'photos');
fs.mkdirSync(PHOTOS, { recursive: true });
fs.mkdirSync(FILES, { recursive: true });
let apps = []; let posts = [];
let brand = { name: 'Boss App Store', owner: 'Durgesh Choudhary',
  tagline: 'Boss ke saare apps yahan', accent: 'Champagne', updatedAt: 0 };
const BRANDDATA = path.join(__dirname, 'brand.json');
try { brand = Object.assign(brand, JSON.parse(fs.readFileSync(BRANDDATA, 'utf8'))); } catch (e) {}
const saveBrand = () => { try { fs.writeFileSync(BRANDDATA, JSON.stringify(brand, null, 2)); } catch (e) {} };
const POSTDATA = path.join(__dirname, 'posts.json');
try { apps = JSON.parse(fs.readFileSync(DATA, 'utf8')); } catch (e) {}
try { posts = JSON.parse(fs.readFileSync(POSTDATA, 'utf8')); } catch (e) {}
const savePosts = () => { try { fs.writeFileSync(POSTDATA, JSON.stringify(posts, null, 2)); } catch (e) {} };
const save = () => { try { fs.writeFileSync(DATA, JSON.stringify(apps, null, 2)); } catch (e) {} };
const send = (res, code, body, type) => {
  res.writeHead(code, { 'Content-Type': type || 'application/json', 'Cache-Control': 'no-store' });
  res.end(body);
};

const PAGE = `<!doctype html>
<html lang="hi"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Boss App Store — Owner: Durgesh Choudhary</title>
<meta name="description" content="Boss ka apna App Store. Apps dekho aur download karo. Owner: Durgesh Choudhary">
<style>
:root{--accent:#d8c39a;--accent2:#c9a86a}
.glass{background:rgba(255,255,255,.09)!important;border:1px solid rgba(255,255,255,.16)!important;backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%);box-shadow:0 18px 45px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.35)}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;background:#05070d;color:#fff;min-height:100vh;
background-image:radial-gradient(700px 380px at 85% -5%,rgba(201,168,106,.14),transparent 60%),
radial-gradient(600px 340px at -10% 20%,rgba(91,107,140,.20),transparent 60%),
radial-gradient(500px 300px at 50% 110%,rgba(201,168,106,.08),transparent 60%);
background-attachment:fixed;overflow-x:hidden}
.blob{position:fixed;border-radius:50%;filter:blur(90px);opacity:.22;pointer-events:none;z-index:0;
animation:drift 11s ease-in-out infinite alternate}
.b1{width:340px;height:340px;background:#33415e;top:-90px;left:-90px}
.b2{width:380px;height:380px;background:#4a3f28;top:26%;right:-140px;animation-delay:-4s}
.b3{width:300px;height:300px;background:#232b3d;bottom:-110px;left:22%;animation-delay:-7s}
@keyframes drift{from{transform:translate(0,0) scale(1)}to{transform:translate(70px,50px) scale(1.16)}}
.wrap{position:relative;z-index:1}
.wrap{max-width:1120px;margin:0 auto;padding:0 18px 56px}
header{padding:30px 0 8px;text-align:center}
.crown{width:86px;height:86px;margin:0 auto 14px;border-radius:26px;display:grid;place-items:center;font-size:46px;
background:linear-gradient(135deg,#e6d3a7,#c9a86a);color:#0b0e18;font-weight:300;box-shadow:0 14px 44px rgba(201,168,106,.28);
animation:float 3.2s ease-in-out infinite}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
h1{font-size:clamp(32px,6vw,52px);font-weight:650;letter-spacing:.5px;color:#f4f1ea}
@keyframes shine{to{background-position:220% 0}}
.owner{color:#c9a86a;font-weight:800;margin-top:6px;font-size:16px}
.sub{color:#a8badb;margin-top:6px;font-size:15px}
.stats{display:flex;gap:10px;justify-content:center;margin:20px 0 4px;flex-wrap:wrap}
.stat{background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.28);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-radius:18px;padding:12px 22px;text-align:center;min-width:118px}
.stat b{font-size:22px;display:block}.stat span{color:#a8badb;font-size:12px}
.search{margin:22px auto 14px;max-width:640px}
.search input{width:100%;padding:16px 22px;border-radius:999px;border:1px solid #2a3b66;outline:none;
background:rgba(255,255,255,.10);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);color:#fff;font-size:16px}
.search input{transition:.25s}.search input:focus{border-color:#22d3ee;box-shadow:0 0 0 4px rgba(34,211,238,.3);transform:scale(1.02)}
.chips{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:22px}
.chip{border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.09);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#a8badb;padding:9px 16px;border-radius:999px;
cursor:pointer;font-weight:700;font-size:14px;transition:.18s}
.chip:hover{transform:translateY(-2px) scale(1.04);color:#fff}
.chip:active{transform:scale(.94)}
.chip.on{transform:scale(1.06);box-shadow:0 8px 22px rgba(34,211,238,.4)}
.chip.on{background:#e8e4da;color:#0b0e18;border-color:#e8e4da}
.featured{backdrop-filter:blur(10px);border-radius:30px;padding:28px;margin-bottom:28px;position:relative;overflow:hidden;
background:linear-gradient(120deg,#171d2e,#10141f 55%,#1e1a12);
border:1px solid rgba(255,255,255,.3);box-shadow:0 22px 55px rgba(29,78,216,.4)}
.featured:before{content:'';position:absolute;width:260px;height:260px;border-radius:50%;
background:rgba(255,255,255,.16);top:-130px;right:-70px}
.featured .row{position:relative;display:flex;gap:22px;align-items:center;flex-wrap:wrap}
.tag{display:inline-block;background:rgba(250,204,21,.18);border:1px solid rgba(250,204,21,.6);
color:#fde68a;font-weight:900;font-size:12px;padding:5px 12px;border-radius:999px;letter-spacing:.6px}
.featured h2{font-size:clamp(26px,4.5vw,40px);font-weight:900;margin:10px 0 6px;word-break:break-word}
.featured p{color:rgba(255,255,255,.9);max-width:620px;line-height:1.5}
.bigicon{width:118px;height:118px;border-radius:30px;display:grid;place-items:center;font-size:56px;font-weight:900;
background:linear-gradient(135deg,rgba(255,255,255,.28),rgba(255,255,255,.08));
border:1px solid rgba(255,255,255,.45);flex:0 0 auto}
h3.sec{font-size:24px;font-weight:900;margin:26px 2px 6px}
.secsub{color:#a8badb;font-size:14px;margin:0 2px 16px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:18px;perspective:1200px}
.card{background:linear-gradient(135deg,rgba(255,255,255,.16),rgba(255,255,255,.05));border:1px solid rgba(255,255,255,.15);backdrop-filter:blur(20px) saturate(170%);-webkit-backdrop-filter:blur(20px) saturate(170%);box-shadow:0 14px 36px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.4);border-radius:28px;padding:22px;
transition:.2s;animation:rise .45s ease both}
.card{transform-style:preserve-3d;will-change:transform}
.card:hover{transform:translateY(-8px) rotateX(4deg) rotateY(-5deg) scale(1.015);border-color:var(--accent);box-shadow:0 26px 55px rgba(0,0,0,.45),0 0 0 1px var(--accent)}
.card .icon,.card h4,.card .dl{transform:translateZ(28px)}
.featured{transform-style:preserve-3d;transition:transform .35s ease}
.featured:hover{transform:perspective(1100px) rotateX(2.5deg) rotateY(-2.5deg) translateY(-4px)}
.bigicon{animation:float3d 3.6s ease-in-out infinite}
@keyframes float3d{0%,100%{transform:translateY(0) rotateY(-7deg)}50%{transform:translateY(-9px) rotateY(7deg)}}
.crown{transform-style:preserve-3d}
.crown img{width:100%;height:100%;object-fit:cover;border-radius:26px;display:block}
@keyframes crown3d{0%,100%{transform:rotateY(-10deg) translateY(0)}50%{transform:rotateY(10deg) translateY(-7px)}}
.crown{animation:crown3d 4s ease-in-out infinite}
.postbanner img{animation:kenburns 7s ease-in-out infinite alternate}
@keyframes kenburns{from{transform:scale(1)}to{transform:scale(1.09) translateX(-1.5%)}}
.chip.on{background:var(--accent);border-color:var(--accent)}
.owner{color:var(--accent2)}
.dl{background:var(--accent)}
.featured .dl{background:var(--accent2)}
@keyframes rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.card .top{display:flex;gap:15px;align-items:center}
.icon{overflow:hidden;width:74px;height:74px;border-radius:20px;display:grid;place-items:center;font-size:34px;font-weight:900;flex:0 0 auto;
background:linear-gradient(135deg,#232b3d,#141a29,#2a2418);border:1px solid rgba(255,255,255,.25)}
.card h4{font-size:19px;font-weight:900;word-break:break-word;line-height:1.25}
.meta{color:#a8badb;font-size:13px;margin-top:4px;line-height:1.55}
.pills{display:flex;gap:6px;flex-wrap:wrap;margin:13px 0 4px}
.pill{font-size:11.5px;font-weight:800;padding:4px 10px;border-radius:999px;
background:rgba(34,211,238,.14);border:1px solid rgba(34,211,238,.45);color:#67e8f9}
.pill.gold{background:rgba(250,204,21,.13);border-color:rgba(250,204,21,.5);color:#fde68a}
.icon img,.bigicon img{width:100%;height:100%;object-fit:cover;display:block}
.shots{display:flex;gap:10px;overflow-x:auto;padding:4px 2px 10px;scrollbar-width:thin}
.shots img{transition:.25s;width:128px;height:228px;object-fit:cover;border-radius:18px;flex:0 0 auto;
border:1px solid rgba(255,255,255,.3)}
.shots img:hover{transform:scale(1.05) rotate(-1deg)}
.icon{transition:.25s}.card:hover .icon{transform:scale(1.07) rotate(-2deg)}
.featured{animation:rise .55s ease both}
header{animation:rise .5s ease both}
.share{display:block;text-align:center;margin-top:10px;color:#67e8f9;font-weight:800;
text-decoration:none;padding:11px;border-radius:999px;border:1px solid rgba(103,232,249,.5);
background:rgba(34,211,238,.10)}
.desc{color:#c9d8f5;font-size:14px;line-height:1.55;margin:9px 0 16px;display:-webkit-box;
-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;min-height:21px}
.dl{display:block;text-align:center;text-decoration:none;background:#e8e4da;color:#0b0e18;font-weight:900;
font-size:17px;padding:15px;border-radius:999px;transition:.18s}
.dl:hover{background:#fff;transform:scale(1.03)}
.dl:active{transform:scale(.96)}
.share{transition:.18s}.share:hover{transform:scale(1.03);background:rgba(34,211,238,.2)}
.share:active{transform:scale(.96)}
.featured .dl{background:#c9a86a;color:#0b0e18;display:inline-block;padding:15px 34px;margin-top:18px}
button.dl{width:100%;border:0;cursor:pointer;font-family:inherit}
.featured button.dl{width:auto}
.prog{display:none;margin-top:12px}
.prog .bar{height:9px;border-radius:99px;background:rgba(255,255,255,.16);overflow:hidden}
.prog .fill{height:100%;width:0%;border-radius:99px;background:linear-gradient(90deg,var(--accent2),var(--accent));transition:width .25s ease}
.prog .txt{margin-top:7px;font-size:13.5px;color:#c9d8f5;font-weight:700;text-align:center}
.roko{display:block;margin:9px auto 0;background:transparent;border:1px solid rgba(248,113,113,.6);color:#f87171;
font-weight:800;padding:8px 22px;border-radius:999px;cursor:pointer;font-family:inherit}
.roko:active{transform:scale(.95)}
.empty{text-align:center;padding:54px 18px;background:rgba(255,255,255,.08);border:1px dashed rgba(255,255,255,.35);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-radius:26px}
.empty .e{font-size:58px}.empty h4{font-size:21px;margin:10px 0 6px}.empty p{color:#a8badb}
.note{margin-top:30px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.28);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-radius:22px;
padding:18px 20px;color:#a8badb;line-height:1.65;font-size:14px}
.note b{color:#fff}
footer{text-align:center;color:#7d90b8;margin-top:28px;font-size:13px;line-height:1.7}
.postbanner{position:relative;border-radius:24px;overflow:hidden;height:230px;margin:6px 0 26px;cursor:pointer;
border:1px solid rgba(255,255,255,.16);background:linear-gradient(120deg,#171d2e,#10141f 55%,#1e1a12);
animation:rise .5s ease both}
.postbanner img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.postbanner .shade{position:absolute;inset:0;background:linear-gradient(180deg,transparent 30%,rgba(0,0,0,.78))}
.postbanner .txt{position:absolute;left:24px;right:24px;bottom:22px}
.postbanner .txt h2{font-size:clamp(22px,4vw,34px);font-weight:650;margin:8px 0 4px}
.postbanner .txt p{color:rgba(255,255,255,.85);max-width:640px}
.postdots{position:absolute;right:20px;bottom:20px;display:flex;gap:6px}
.postdots i{width:7px;height:7px;border-radius:99px;background:rgba(255,255,255,.4);display:block;transition:.3s}
.postdots i.on{width:20px;background:#c9a86a}
.reveal{opacity:0;transform:perspective(1000px) rotateX(6deg) translateY(26px);transition:opacity .6s ease,transform .6s ease}
.reveal.in{opacity:1;transform:none}
@media(max-width:560px){.bigicon{width:88px;height:88px;font-size:42px;border-radius:24px}
.featured{padding:22px}.featured .dl{width:100%}}
</style></head><body><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div><div class="wrap">
<header>
  <div class="crown" id="brandLogo"><img src="data:image/jpeg;base64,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" alt="Boss App Store logo"></div>
  <h1 id="brandName">Boss App Store</h1>
  <div class="owner" id="brandOwner">OWNER &middot; Durgesh Choudhary</div>
  <p class="sub" id="brandTagline">Boss ke saare apps yahan — dekho, download karo, install karo.</p>
  <div class="stats">
    <div class="stat"><b id="nApps">–</b><span>Kul Apps</span></div>
    <div class="stat"><b id="nDl">–</b><span>Downloads</span></div>
    <div class="stat"><b>100% Free</b><span>Sab apps muft</span></div>
  </div>
  <div class="search"><input id="q" type="search" placeholder="Apps, games aur bhi dhoondho…" autocomplete="off"></div>
  <h3 class="sec" style="text-align:center">Category</h3><p class="secsub" style="text-align:center">Category chuno, apps animation ke saath badlenge</p><div class="chips" id="chips"></div>
</header>
<div id="posts"></div>
<main id="main"><div class="empty"><div class="e">⏳</div><h4>Apps aa rahe hain…</h4>
<p>Pehli baar server jaagne me thoda samay lag sakta hai.</p></div></main>
<div class="note"><b>Install kaise karein?</b><br>
Pehle Download dabao — progress dikhega, download poora hone par Install button aayega, use dabakar APK kholo. Android “unknown apps” permission maange to ON karke wapas aao aur install karo. Bas, app chal jayega.</div>
<footer><span id="brandFoot">Boss App Store &middot; Owner: Durgesh Choudhary</span><br>Boss ke apps, Boss ka store</footer>
</div>
<script>
var ALL=[], cat='Sab';
var EMOJI={Games:'',Social:'',Music:'',Video:'',Shopping:'',Education:'',Tools:'',Other:''};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){
  return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function size(b){b=+b||0;if(b>=1048576)return (b/1048576).toFixed(1)+' MB';
  if(b>=1024)return Math.round(b/1024)+' KB';return b+' B'}
function date(t){if(!t)return '';try{return new Date(t).toLocaleDateString('en-IN',
  {day:'numeric',month:'short',year:'numeric'})}catch(e){return ''}}
function letter(a){return esc((a.name||'A').trim().charAt(0).toUpperCase()||'A')}
function iconHtml(a,big){return a.iconUrl?'<img src="'+esc(a.iconUrl)+'" alt="">':letter(a)}
function shotsHtml(a){var u=a.screenshotUrls||[];if(!u.length)return '';
  return '<div class="shots">'+u.map(function(x){return '<img src="'+esc(x)+'" alt="Screenshot" loading="lazy">'}).join('')+'</div>'}
function stars(a){var r=+a.rating||0;if(!r)return '';var out='';
  for(var i=1;i<=5;i++)out+=(i<=Math.round(r)?'★':'☆');return out+' '+r.toFixed(1)}
function card(a,i){
  return '<article class="card" style="animation-delay:'+(i*60)+'ms"><div class="top">'+
  '<div class="icon">'+iconHtml(a)+'</div><div><h4>'+esc(a.name)+'</h4>'+
  '<div class="meta">'+''+esc(a.category||'Other')+
  ' &nbsp;•&nbsp; '+size(a.sizeBytes)+(stars(a)?'<br>'+stars(a):'')+
  '<br>'+(a.downloads||0)+' downloads'+
  (a.updatedAt?' &nbsp;•&nbsp; '+date(a.updatedAt):'')+'</div></div></div>'+
  '<div class="pills"><span class="pill gold">Version '+esc(a.versionName||'1.0')+'</span>'+
  '<span class="pill">'+esc(a.pkg||'')+'</span></div>'+
  '<p class="desc">'+esc(a.description||'Boss ka khaas app — download karke dekho!')+'</p>'+
  (a.updateNote?'<p class="desc"><b>Naya:</b> '+esc(a.updateNote)+'</p>':'')+
  '<p class="meta">Developer: '+esc(a.developer||'Durgesh Choudhary')+'</p>'+
  shotsHtml(a)+
  dlHtml(a,'Download Karo')+
  '<a class="share" href="https://wa.me/?text='+encodeURIComponent(a.name+' — Boss App Store se download karo! '+location.origin)+
  '" target="_blank" rel="noopener">Share karo</a></article>';
}

// ---- Download pehle (progress ke saath), Install baad me ----
var DLBLOB={}, DLCTRL={};
function dlHtml(a,label){
  var done=!!DLBLOB[a.id];
  return '<button class="dl" data-dl="'+esc(a.id)+'" onclick="dlApp(\\''+esc(a.id)+'\\',this)">'+
    (done?'Install Karo (APK kholo)':label)+'</button>'+
    '<div class="prog" data-prog="'+esc(a.id)+'"><div class="bar"><div class="fill"></div></div>'+
    '<div class="txt"></div><button class="roko" onclick="dlCancel(\\''+esc(a.id)+'\\')">Roko</button></div>';
}
function dlEls(id){
  return {btns:document.querySelectorAll('[data-dl="'+id+'"]'),
          progs:document.querySelectorAll('[data-prog="'+id+'"]')};
}
function dlShow(id,pct,done,total){
  var e=dlEls(id);
  e.btns.forEach(function(b){b.style.display='none'});
  e.progs.forEach(function(pr){pr.style.display='block';
    pr.querySelector('.fill').style.width=pct+'%';
    pr.querySelector('.txt').textContent='Download ho raha hai… '+pct+'%  •  '+
      size(done)+' / '+size(total);});
}
function dlReset(id,label){
  var e=dlEls(id);
  e.progs.forEach(function(pr){pr.style.display='none'});
  e.btns.forEach(function(b){b.style.display='';if(label)b.textContent=label});
}
function dlCancel(id){if(DLCTRL[id])DLCTRL[id].abort()}
function dlInstall(id){
  var a=ALL.filter(function(x){return x.id===id})[0];
  var blob=DLBLOB[id]; if(!blob||!a)return;
  var u=URL.createObjectURL(blob);
  var link=document.createElement('a');
  link.href=u; link.download=(a.name||'app').replace(/[^\\w\\- ]+/g,'')+'.apk';
  document.body.appendChild(link); link.click(); link.remove();
  setTimeout(function(){URL.revokeObjectURL(u)},4000);
}
function dlApp(id,btn){
  if(DLBLOB[id]){dlInstall(id);return} // download ho chuka hai, dobara nahi
  var a=ALL.filter(function(x){return x.id===id})[0]; if(!a)return;
  var ctrl=('AbortController' in window)?new AbortController():null;
  DLCTRL[id]=ctrl;
  dlShow(id,0,0,a.sizeBytes||0);
  fetch(a.apkUrl,ctrl?{signal:ctrl.signal}:{}).then(function(r){
    if(!r.ok)throw new Error('code '+r.status);
    var total=+r.headers.get('Content-Length')||a.sizeBytes||0;
    if(!r.body||!r.body.getReader)return r.blob();
    var reader=r.body.getReader(), chunks=[], done=0;
    function step(){
      return reader.read().then(function(res){
        if(res.done)return new Blob(chunks,{type:'application/vnd.android.package-archive'});
        chunks.push(res.value); done+=res.value.length;
        dlShow(id,total?Math.min(100,Math.round(done*100/total)):0,done,total);
        return step();
      });
    }
    return step();
  }).then(function(blob){
    DLBLOB[id]=blob; delete DLCTRL[id];
    dlReset(id,'Install Karo (APK kholo)');
  }).catch(function(err){
    delete DLCTRL[id];
    dlReset(id,'Download Karo');
    alert(err&&err.name==='AbortError'?'Download rok diya':
      'Download nahi ho paya, internet check karke dobara try karo');
  });
}

function render(){
  var q=document.getElementById('q').value.trim().toLowerCase();
  var shown=ALL.filter(function(a){
    return (cat==='Sab'||a.category===cat)&&(!q||
      (a.name+' '+a.description+' '+a.pkg+' '+a.category).toLowerCase().indexOf(q)>=0)});
  var main=document.getElementById('main'), html='';
  if(!ALL.length){
    main.innerHTML='<div class="empty"><div class="e">🛍️</div><h4>Abhi koi app nahi hai</h4>'+
    '<p>Apps jald aa rahe hain, thodi der baad dobara dekho. ✨</p></div>';return;
  }
  if(!q&&cat==='Sab'){
    var f=ALL.slice().sort(function(x,y){return (y.downloads||0)-(x.downloads||0)||
      (y.updatedAt||0)-(x.updatedAt||0)})[0];
    html+='<section class="featured"><div class="row"><div class="bigicon">'+iconHtml(f,1)+'</div><div>'+
    '<span class="tag">FEATURED</span><h2>'+esc(f.name)+'</h2>'+
    '<p>'+esc(f.description||'Boss ka khaas app — download karke dekho!')+'</p>'+
    '<p style="margin-top:8px;font-weight:700">'+''+esc(f.category||'Other')+
    ' &nbsp;•&nbsp; Version '+esc(f.versionName||'1.0')+' &nbsp;•&nbsp; '+size(f.sizeBytes)+
    ' &nbsp;•&nbsp; '+(f.downloads||0)+' downloads'+'</p>'+
    dlHtml(f,'Abhi Download Karo')+
    '</div></div></section>';
  }
  if(!q&&cat==='Sab'&&ALL.length>=3){
    var top=ALL.slice().sort(function(x,y){return (y.downloads||0)-(x.downloads||0)}).slice(0,6);
    var naye=ALL.slice().sort(function(x,y){return (y.updatedAt||0)-(x.updatedAt||0)}).slice(0,6);
    html+='<h3 class="sec">Chuninda Apps</h3><p class="secsub">Sabse zyada download hue khaas apps</p>'+
      '<div class="grid">'+top.map(card).join('')+'</div>';
    html+='<h3 class="sec">Naye Apps</h3><p class="secsub">Haal hi me aaye naye apps</p>'+
      '<div class="grid">'+naye.map(card).join('')+'</div>';
  }
  html+='<h3 class="sec reveal">'+(cat==='Sab'?'Sab Apps':esc(cat)+' Apps')+'</h3>'+
    '<p class="secsub">Download dabao, phir Install ✨</p>';
  html+=shown.length?'<div class="grid">'+shown.map(card).join('')+'</div>'
    :'<div class="empty"><div class="e">🔍</div><h4>'+
     (cat!=='Sab'?esc(cat)+' me abhi koi app nahi hai':'Koi app nahi mila')+'</h4>'+
     '<p>Dusri category chuno, ya Sab dabao — saare apps dikhenge.</p></div>';
  main.style.opacity='0';main.style.transform='translateY(8px)';
  setTimeout(function(){main.innerHTML=html;main.style.transition='opacity .28s ease,transform .28s ease';
    main.style.opacity='1';main.style.transform='none';
    var rv=main.querySelectorAll('.reveal');
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){
      es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})
    },{threshold:.08});rv.forEach(function(el){io.observe(el)})}
    else rv.forEach(function(el){el.classList.add('in')});
  },60);
}
function chips(){
  var cats=['Sab'];ALL.forEach(function(a){if(a.category&&cats.indexOf(a.category)<0)cats.push(a.category)});
  document.getElementById('chips').innerHTML=cats.map(function(c){
    return '<button class="chip'+(c===cat?' on':'')+'" data-c="'+esc(c)+'">'+
      ''+esc(c)+'</button>'}).join('');
  var bs=document.querySelectorAll('.chip');
  for(var i=0;i<bs.length;i++)bs[i].onclick=function(){cat=this.getAttribute('data-c');chips();render()};
}
document.getElementById('q').addEventListener('input',render);
var POSTS=[], postIdx=0, postTimer=null;
function renderPost(){
  var el=document.getElementById('posts');
  if(!POSTS.length){el.innerHTML='';return}
  var p=POSTS[postIdx%POSTS.length];
  el.innerHTML='<section class="postbanner reveal in" id="postbanner">'+
    (p.photoUrl?'<img src="'+esc(p.photoUrl)+'" alt="">':'')+
    '<div class="shade"></div><div class="txt"><span class="tag">BOSS KA POST</span>'+
    '<h2>'+esc(p.title)+'</h2>'+(p.line?'<p>'+esc(p.line)+'</p>':'')+'</div>'+
    (POSTS.length>1?'<div class="postdots">'+POSTS.map(function(_,i){
      return '<i class="'+(i===postIdx%POSTS.length?'on':'')+'"></i>'}).join('')+'</div>':'')+
    '</section>';
  document.getElementById('postbanner').onclick=function(){
    if(p.appId){var a=ALL.filter(function(x){return x.id===p.appId})[0];
      if(a){cat='Sab';document.getElementById('q').value=a.name;chips();render();window.scrollTo({top:0,behavior:'smooth'});return}}
    if(p.link){var u=/^https?:\\/\\//.test(p.link)?p.link:'https://'+p.link;
      window.open(u,'_blank','noopener')}
  };
}
var ACCENTS={Champagne:['#d8c39a','#c9a86a'],Neela:['#7dd3fc','#38bdf8'],
Gulabi:['#f9a8d4','#f472b6'],Hara:['#86efac','#4ade80'],
Baingani:['#c4b5fd','#a78bfa'],Safed:['#f5f5f4','#d6d3d1']};
fetch('/api/brand').then(function(r){return r.json()}).then(function(b){
  if(!b||!b.name)return;
  document.title=b.name+' — Owner: '+(b.owner||'Durgesh Choudhary');
  document.getElementById('brandName').textContent=b.name;
  document.getElementById('brandOwner').textContent='OWNER \u00B7 '+(b.owner||'Durgesh Choudhary');
  if(b.tagline)document.getElementById('brandTagline').textContent=b.tagline;
  document.getElementById('brandFoot').textContent=b.name+' \u00B7 Owner: '+(b.owner||'Durgesh Choudhary');
  var logo=document.getElementById('brandLogo');
  if(b.logoUrl)logo.innerHTML='<img src="'+esc(b.logoUrl)+'" alt="Store logo">';
  /* default premium logo rehne do */
  var ac=ACCENTS[b.accent];if(ac){document.documentElement.style.setProperty('--accent',ac[0]);
    document.documentElement.style.setProperty('--accent2',ac[1]);}
}).catch(function(){});
document.addEventListener('mousemove',function(e){
  var els=document.querySelectorAll('.card,.featured');
  for(var i=0;i<els.length;i++){var r=els[i].getBoundingClientRect();
    if(e.clientY<r.top-40||e.clientY>r.bottom+40)continue;
    var dx=(e.clientX-(r.left+r.width/2))/r.width, dy=(e.clientY-(r.top+r.height/2))/r.height;
    if(Math.abs(dx)>0.75||Math.abs(dy)>0.75){els[i].style.transform='';continue}
    els[i].style.transform='perspective(1000px) rotateY('+(dx*9)+'deg) rotateX('+(-dy*8)+'deg) translateY(-5px)';
  }
});
fetch('/api/posts').then(function(r){return r.json()}).then(function(a){
  POSTS=Array.isArray(a)?a:[];renderPost();
  if(POSTS.length>1)postTimer=setInterval(function(){postIdx++;renderPost()},4000);
}).catch(function(){});
function loadApps(tryNo){
  fetch('/api/apps').then(function(r){if(!r.ok)throw new Error('code '+r.status);return r.json()})
  .then(function(a){
    ALL=Array.isArray(a)?a:[];
    document.getElementById('nApps').textContent=ALL.length;
    document.getElementById('nDl').textContent=ALL.reduce(function(s,x){return s+(x.downloads||0)},0);
    chips();render();
  }).catch(function(){
    if(tryNo<3){setTimeout(function(){loadApps(tryNo+1)},2500);return}
    document.getElementById('nApps').textContent='0';
    document.getElementById('nDl').textContent='0';
    document.getElementById('main').innerHTML='<div class="empty"><div class="e">😔</div>'+
    '<h4>Apps nahi aaye</h4><p>Internet check karke dobara try karo.</p>'+
    '<button class="dl" style="max-width:280px;margin:16px auto 0" onclick="location.reload()">Dobara Try Karo</button></div>';
  });
}
loadApps(0);
</script></body></html>`;

http.createServer((req, res) => {
  const u = url.parse(req.url, true);
  if (u.pathname === '/api/brand' && req.method === 'GET') {
    return send(res, 200, JSON.stringify({ ...brand,
      logoUrl: fs.existsSync(path.join(PHOTOS, 'brand-logo')) ? '/photos/brand-logo' : '' }));
  }
  if (u.pathname === '/api/brand' && req.method === 'POST') {
    if (req.headers['x-panel-password'] !== PASS) return send(res, 401, JSON.stringify({ error: 'password galat' }));
    const q = u.query;
    const out = fs.createWriteStream(path.join(PHOTOS, 'brand-logo-new'));
    let bytes = 0; req.on('data', d => { bytes += d.length; });
    req.pipe(out);
    out.on('finish', () => {
      if (q.clearLogo === '1') {
        try { fs.unlinkSync(path.join(PHOTOS, 'brand-logo')); } catch (e) {}
        try { fs.unlinkSync(path.join(PHOTOS, 'brand-logo-new')); } catch (e) {}
      } else if (bytes > 0) {
        fs.renameSync(path.join(PHOTOS, 'brand-logo-new'), path.join(PHOTOS, 'brand-logo'));
      } else { try { fs.unlinkSync(path.join(PHOTOS, 'brand-logo-new')); } catch (e) {} }
      brand = { name: (q.name || brand.name).slice(0, 60),
        owner: (q.owner || brand.owner).slice(0, 60),
        tagline: (q.tagline || '').slice(0, 120),
        accent: q.accent || brand.accent,
        updatedAt: parseInt(q.updatedAt || '0') || Date.now() };
      saveBrand(); send(res, 200, JSON.stringify({ ok: true, brand }));
    });
    out.on('error', () => send(res, 500, JSON.stringify({ error: 'design save nahi hua' })));
    return;
  }
  if (u.pathname === '/api/apps' && req.method === 'GET') {
    return send(res, 200, JSON.stringify(apps.map(a => ({ ...a, apkUrl: '/files/' + a.id + '.apk',
      iconUrl: fs.existsSync(path.join(PHOTOS, a.id + '-icon')) ? '/photos/' + a.id + '-icon' : '',
      screenshotUrls: Array.from({length: a.screenshotCount || 0}, (_, n) => n)
        .filter(n => fs.existsSync(path.join(PHOTOS, a.id + '-shot-' + n)))
        .map(n => '/photos/' + a.id + '-shot-' + n) }))));
  }
  if (u.pathname === '/api/posts' && req.method === 'GET') {
    return send(res, 200, JSON.stringify(posts.map(p => ({ ...p,
      photoUrl: fs.existsSync(path.join(PHOTOS, p.id + '-post')) ? '/photos/' + p.id + '-post' : '' }))));
  }
  if (u.pathname === '/api/post' && req.method === 'POST') {
    if (req.headers['x-panel-password'] !== PASS) return send(res, 401, JSON.stringify({ error: 'password galat' }));
    const q = u.query;
    const id = (q.id || Date.now().toString()).replace(/[^a-zA-Z0-9_-]/g, '');
    const out = fs.createWriteStream(path.join(PHOTOS, id + '-post'));
    let bytes = 0; req.on('data', d => { bytes += d.length; });
    req.pipe(out);
    out.on('finish', () => {
      if (!bytes) { try { fs.unlinkSync(path.join(PHOTOS, id + '-post')); } catch (e) {} }
      const post = { id, title: q.title || 'Post', line: q.line || '', link: q.link || '',
        appId: q.appId || '', updatedAt: Date.now() };
      const i = posts.findIndex(p => p.id === id);
      if (i >= 0) posts[i] = post; else posts.unshift(post);
      savePosts(); send(res, 200, JSON.stringify({ ok: true, post }));
    });
    out.on('error', () => send(res, 500, JSON.stringify({ error: 'post save nahi hua' })));
    return;
  }
  if (u.pathname === '/api/post-delete' && req.method === 'POST') {
    if (req.headers['x-panel-password'] !== PASS) return send(res, 401, JSON.stringify({ error: 'password galat' }));
    const id = (u.query.id || '').replace(/[^a-zA-Z0-9_-]/g, '');
    posts = posts.filter(p => p.id !== id);
    try { fs.unlinkSync(path.join(PHOTOS, id + '-post')); } catch (e) {}
    savePosts(); return send(res, 200, JSON.stringify({ ok: true }));
  }
  if (u.pathname === '/api/upload' && req.method === 'POST') {
    if (req.headers['x-panel-password'] !== PASS) return send(res, 401, JSON.stringify({ error: 'password galat' }));
    const q = u.query;
    const id = (q.id || Date.now().toString()).replace(/[^a-zA-Z0-9_-]/g, '');
    const out = fs.createWriteStream(path.join(FILES, id + '.apk'));
    req.pipe(out);
    out.on('finish', () => {
      const app = { id, name: q.name || 'App', pkg: q.pkg || '', versionName: q.versionName || '1.0',
        versionCode: parseInt(q.versionCode || '1'), description: q.description || '',
        category: q.category || 'Other', sizeBytes: fs.statSync(path.join(FILES, id + '.apk')).size,
        updatedAt: Date.now(), downloads: 0,
        developer: q.developer || 'Durgesh Choudhary',
        rating: parseFloat(q.rating || '0') || 0,
        updateNote: q.updateNote || '',
        screenshotCount: parseInt(q.screenshotCount || '0') || 0 };
      const i = apps.findIndex(a => a.id === id);
      if (i >= 0) { app.downloads = apps[i].downloads || 0; apps[i] = app; } else apps.unshift(app);
      save(); send(res, 200, JSON.stringify({ ok: true, app }));
    });
    out.on('error', () => send(res, 500, JSON.stringify({ error: 'file save nahi hui' })));
    return;
  }
  if (u.pathname === '/api/delete' && req.method === 'POST') {
    if (req.headers['x-panel-password'] !== PASS) return send(res, 401, JSON.stringify({ error: 'password galat' }));
    const id = (u.query.id || '').replace(/[^a-zA-Z0-9_-]/g, '');
    apps = apps.filter(a => a.id !== id);
    try { fs.unlinkSync(path.join(FILES, id + '.apk')); } catch (e) {}
    save(); return send(res, 200, JSON.stringify({ ok: true }));
  }
  if (u.pathname === '/api/photo' && req.method === 'POST') {
    if (req.headers['x-panel-password'] !== PASS) return send(res, 401, JSON.stringify({ error: 'password galat' }));
    const id = (u.query.id || '').replace(/[^a-zA-Z0-9_-]/g, '');
    const kind = u.query.kind === 'icon' ? 'icon' : 'shot';
    const n = parseInt(u.query.n || '0') || 0;
    const name = kind === 'icon' ? id + '-icon' : id + '-shot-' + n;
    const out = fs.createWriteStream(path.join(PHOTOS, name));
    req.pipe(out);
    out.on('finish', () => send(res, 200, JSON.stringify({ ok: true })));
    out.on('error', () => send(res, 500, JSON.stringify({ error: 'photo save nahi hui' })));
    return;
  }
  if (u.pathname.startsWith('/photos/')) {
    const f = path.join(PHOTOS, path.basename(u.pathname));
    if (!fs.existsSync(f)) return send(res, 404, 'nahi mila', 'text/plain; charset=utf-8');
    res.writeHead(200, { 'Content-Type': 'image/jpeg', 'Content-Length': fs.statSync(f).size,
      'Cache-Control': 'public, max-age=3600' });
    return fs.createReadStream(f).pipe(res);
  }
  if (u.pathname.startsWith('/files/')) {
    const f = path.join(FILES, path.basename(u.pathname));
    if (!fs.existsSync(f)) return send(res, 404, 'nahi mila', 'text/plain; charset=utf-8');
    const id = path.basename(u.pathname).replace(/\.apk$/i, '');
    const app = apps.find(a => a.id === id);
    if (app) { app.downloads = (app.downloads || 0) + 1; save(); }
    const nice = ((app && app.name) || 'boss-app').replace(/[^a-zA-Z0-9 _-]/g, '').trim() || 'boss-app';
    res.writeHead(200, {
      'Content-Type': 'application/vnd.android.package-archive',
      'Content-Disposition': 'attachment; filename="' + nice + '.apk"',
      'Content-Length': fs.statSync(f).size
    });
    return fs.createReadStream(f).pipe(res);
  }
  if (u.pathname === '/' || u.pathname === '/admin') {
    return send(res, 200, PAGE, 'text/html; charset=utf-8');
  }
  send(res, 404, JSON.stringify({ error: 'nahi mila' }));
}).listen(PORT, () => console.log('👑 Boss App Store chal raha hai: http://localhost:' + PORT + '/'));
