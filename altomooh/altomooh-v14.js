/* ALTOMOOH V14 — identity, hero, dial, nav icons, install UX. Additive: never touches app logic/state. */
(()=>{'use strict';
const S=document.currentScript;
const BASE=S&&S.src?S.src.replace(/[^/?#]*([?#].*)?$/,''):'./';
const KEY='altomooh.preview.v13',GOAL_KEY='altomooh.v14.goal',GOALS=[60,90,120,180,240];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const isAr=()=>document.documentElement.lang==='ar';
const T=(a,e)=>isAr()?a:e;
let uid=0;

/* ---------- Brand mark (original): an arch holding three rising bars ---------- */
function mark(size,flat){
  const i='v14m'+(++uid);
  return `<svg class="v14-mark" width="${size}" height="${size}" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="${i}a" x1="8" y1="4" x2="40" y2="44" gradientUnits="userSpaceOnUse"><stop stop-color="#1d222c"/><stop offset="1" stop-color="#07090d"/></linearGradient><linearGradient id="${i}b" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f8e2ad"/><stop offset="1" stop-color="#c8923a"/></linearGradient></defs>${flat?'':`<rect x=".75" y=".75" width="46.5" height="46.5" rx="14" fill="url(#${i}a)" stroke="url(#${i}b)" stroke-opacity=".55" stroke-width="1.5"/>`}<path class="v14-arch" d="M13 36V23a11 11 0 0 1 22 0v13" fill="none" stroke="url(#${i}b)" stroke-width="2.8" stroke-linecap="round"/><path d="M19.5 36v-4M24 36v-8M28.5 36v-13" stroke="url(#${i}b)" stroke-width="2.8" stroke-linecap="round"/></svg>`;
}
const ICONS={
  home:'<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>',
  focus:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>',
  projects:'<path d="M12 3 3 8l9 5 9-5-9-5zM3 13l9 5 9-5"/>',
  insights:'<path d="M5 20V11M12 20V4M19 20v-7"/>',
  sounds:'<path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4"/>',
  world:'<path d="M3 21h18M6 21V10l6-5 6 5v11M10 21v-6h4v6"/>',
  settings:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'
};
const svgIcon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||''}</svg>`;

/* ---------- Head: styles, manifest, icons, theme ---------- */
function head(){
  const add=(tag,attrs)=>{const el=document.createElement(tag);for(const k in attrs)el.setAttribute(k,attrs[k]);document.head.append(el);return el;};
  const external=!!(S&&S.src); // false when this script is inlined in the single-file test build
  if(external&&!$('link[href$="altomooh-v14.css"]'))add('link',{rel:'stylesheet',href:BASE+'altomooh-v14.css'});
  if(external&&!$('link[rel=manifest]')){add('link',{rel:'manifest',href:BASE+'manifest.webmanifest'});
    add('link',{rel:'icon',type:'image/svg+xml',href:BASE+'icons/favicon.svg'});
    add('link',{rel:'apple-touch-icon',href:BASE+'icons/apple-touch-icon.png'});}
  const tc=$('meta[name=theme-color]');if(tc)tc.content='#06080c';else add('meta',{name:'theme-color',content:'#06080c'});
  add('meta',{name:'mobile-web-app-capable',content:'yes'});
  add('meta',{name:'apple-mobile-web-app-capable',content:'yes'});
  add('meta',{name:'apple-mobile-web-app-status-bar-style',content:'black-translucent'});
  add('meta',{name:'apple-mobile-web-app-title',content:'ALTOMOOH'});
  document.documentElement.classList.add('v14');
}

function splash(){
  try{if(matchMedia('(prefers-reduced-motion:reduce)').matches||sessionStorage.getItem('v14s'))return;sessionStorage.setItem('v14s','1');}catch{return;}
  const el=document.createElement('div');el.className='v14-splash';el.setAttribute('aria-hidden','true');
  el.style.cssText='position:fixed;inset:0;z-index:9999;background:#06080c';
  el.innerHTML=`${mark(88)}<div class="v14-sp-name">ALTOMOOH</div><div class="v14-sp-tag">THE ARCHITECTURE OF PROGRESS</div>`;
  document.body.append(el);
  setTimeout(()=>el.classList.add('hide'),1150);setTimeout(()=>el.remove(),1700);
}

/* ---------- Data helpers (read-only) ---------- */
function readData(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch{return{};}}
function getGoal(){try{const g=Number(localStorage.getItem(GOAL_KEY));return GOALS.includes(g)?g:120;}catch{return 120;}}
function stats(){
  const d=readData(),h=Array.isArray(d.history)?d.history:[];
  const dk=t=>{const x=new Date(t);return x.getFullYear()+'-'+x.getMonth()+'-'+x.getDate();};
  const today=dk(Date.now()),days=new Set();let secs=0,sess=0;
  h.forEach(x=>{if(x&&x.type==='focus'){const k=dk(x.at);days.add(k);if(k===today){secs+=Number(x.seconds)||((Number(x.minutes)||0)*60);sess++;}}});
  let streak=0;const c=new Date();c.setHours(0,0,0,0);
  if(!days.has(dk(c)))c.setDate(c.getDate()-1);
  while(days.has(dk(c))){streak++;c.setDate(c.getDate()-1);}
  return{mins:Math.floor(secs/60),sess,streak,name:String(d.displayName||'').trim()};
}

/* ---------- Brand + nav ---------- */
function buildBrand(){
  const bm=$('.brandmark');if(bm&&!bm.dataset.v14){bm.dataset.v14='1';bm.innerHTML=mark(42);}
  $$('.navbtn').forEach(b=>{const s=$('span',b);if(s&&!s.dataset.v14){s.dataset.v14='1';s.innerHTML=svgIcon(b.dataset.page);}});
  const sb=$('#settingsBtn');if(sb&&!sb.dataset.v14){sb.dataset.v14='1';sb.innerHTML=svgIcon('settings').replace('<svg','<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"');}
}

/* ---------- Home hero ---------- */
function buildHero(){
  const wh=$('.welcomehead');if(!wh||$('.v14-ring',wh))return;
  const ring=document.createElement('div');ring.className='v14-ring';
  ring.setAttribute('role','img');
  ring.innerHTML=`<svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="v14hr" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f8e2ad"/><stop offset="1" stop-color="#c8923a"/></linearGradient></defs><circle class="trk" cx="60" cy="60" r="52" pathLength="100"/><circle class="val" cx="60" cy="60" r="52" pathLength="100" stroke="url(#v14hr)"/></svg><div class="v14-ring-c"><b id="v14Today">0</b><small id="v14Of"></small></div>`;
  wh.append(ring);
  const p=$('.welcome p'),eb=$('.welcome .eyebrow');
  if(p){const chips=document.createElement('div');chips.className='v14-chips';chips.innerHTML='<span class="v14-chip" id="v14Streak"></span><span class="v14-chip" id="v14Sess"></span><button type="button" class="v14-chip v14-chip-btn" id="v14GoalBtn"></button>';p.after(chips);}
  if(eb){const g=document.createElement('div');g.className='v14-greet';g.id='v14Greet';eb.before(g);}
  const gb=$('#v14GoalBtn');
  if(gb)gb.addEventListener('click',()=>{const i=GOALS.indexOf(getGoal());try{localStorage.setItem(GOAL_KEY,String(GOALS[(i+1)%GOALS.length]));}catch{}renderHero();});
}
function renderHero(){
  if(!$('#v14Today'))return;
  const s=stats(),goal=getGoal(),h=new Date().getHours();
  const greet=h<12?T('صباح الخير','Good morning'):h<17?T('نهارك سعيد','Good afternoon'):T('مساء الخير','Good evening');
  const g=$('#v14Greet');g.textContent=greet;
  if(s.name){g.append(isAr()?'، ':', ');const b=document.createElement('b');b.textContent=s.name;g.append(b);}
  $('#v14Today').textContent=s.mins;
  $('#v14Of').textContent=T(`من ${goal} دقيقة`,`of ${goal} min`);
  const pct=Math.min(1,s.mins/goal);
  $('.v14-ring .val').style.strokeDashoffset=String(100-pct*100);
  $('.v14-ring').setAttribute('aria-label',T(`${s.mins} دقيقة تركيز اليوم من هدف ${goal}`,`${s.mins} focus minutes today of a ${goal} minute goal`));
  $('#v14Streak').innerHTML=`<i></i>${s.streak?T(`${s.streak} يوم متتالٍ`,`${s.streak}-day streak`):T('ابدأ سلسلتك اليوم','Start your streak today')}`;
  $('#v14Sess').textContent=T(`${s.sess} جلسات اليوم`,`${s.sess} sessions today`);
  $('#v14GoalBtn').textContent=T(`الهدف اليومي: ${goal} د ✎`,`Daily goal: ${goal} min ✎`);
}

/* ---------- Focus dial ---------- */
function buildDial(){
  const clk=$('#clock');if(!clk||clk.parentElement.classList.contains('v14-dial'))return;
  const d=document.createElement('div');d.className='v14-dial';
  d.innerHTML='<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="v14dg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f8e2ad"/><stop offset="1" stop-color="#c8923a"/></linearGradient></defs><circle class="ticks" cx="50" cy="50" r="48.2" pathLength="100"/><circle class="trk" cx="50" cy="50" r="44" pathLength="100"/><circle class="val" cx="50" cy="50" r="44" pathLength="100" stroke="url(#v14dg)"/></svg>';
  clk.before(d);d.append(clk);
}
function updateDial(){
  const clk=$('#clock'),panel=$('.focuspanel');if(!clk||!panel)return;
  const dial=clk.parentElement;if(!dial.classList.contains('v14-dial'))return;
  const [m,s]=clk.textContent.split(':').map(Number),secs=(m||0)*60+(s||0);
  const sum=($('#durationSummary')||{}).textContent||'',open=/open|مفتوح/i.test(sum);
  let total=0;const hm=sum.match(/(\d+)\s*(?:h|س)/i),mm=sum.match(/(\d+)\s*(?:m|د)/i);
  if(hm)total+=hm[1]*3600;if(mm)total+=mm[1]*60;
  const on=panel.classList.contains('in-session'),st=($('#timerState')||{}).textContent||'';
  dial.classList.toggle('live',on);dial.classList.toggle('open',on&&open);dial.classList.toggle('paused',/PAUSED|متوقف/.test(st));
  const p=on&&!open&&total>0?Math.min(1,Math.max(0,1-secs/total)):0;
  $('.val',dial).style.strokeDashoffset=String(100-p*100);
}

/* ---------- Install experience ---------- */
let deferred=null;
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const iOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function buildInstall(){
  const panel=$('.settingspanel');
  if(panel&&!$('#v14InstallRow')){
    const row=document.createElement('div');row.className='settingrow';row.id='v14InstallRow';
    row.innerHTML='<div><b data-ar="تثبيت التطبيق" data-en="Install app">تثبيت التطبيق</b><small id="v14InstallNote"></small></div><button class="btn primary" id="v14InstallBtn" type="button" data-ar="تثبيت" data-en="Install">تثبيت</button>';
    panel.prepend(row);$('#v14InstallBtn').addEventListener('click',install);
  }
  const tr=$('.topright');
  if(tr&&!$('#v14InstallTop')){
    const b=document.createElement('button');b.className='iconbtn';b.id='v14InstallTop';b.type='button';b.hidden=true;
    b.setAttribute('aria-label','Install');b.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19h14"/></svg>';
    b.addEventListener('click',install);tr.prepend(b);
  }
  refreshInstall();
}
async function install(){if(!deferred)return;deferred.prompt();try{await deferred.userChoice;}catch{}deferred=null;refreshInstall();}
function refreshInstall(){
  const note=$('#v14InstallNote'),btn=$('#v14InstallBtn'),top=$('#v14InstallTop');if(!note)return;
  let msg,show=false;
  if(standalone())msg=T('التطبيق مثبّت ويعمل بملء الشاشة.','Installed and running full-screen.');
  else if(deferred){msg=T('ثبّته على جهازك للوصول السريع والعمل دون اتصال.','Install for instant launch and offline use.');show=true;}
  else if(iOS())msg=T('في Safari: اضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية».','In Safari: tap Share, then “Add to Home Screen”.');
  else msg=T('افتح الموقع عبر HTTPS في Chrome أو Edge أو Safari لتفعيل التثبيت.','Open over HTTPS in Chrome, Edge or Safari to enable install.');
  note.textContent=msg;if(btn)btn.hidden=!show;if(top)top.hidden=!show;
}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;refreshInstall();});
addEventListener('appinstalled',()=>{deferred=null;refreshInstall();});

/* ---------- Boot ---------- */
function boot(){
  splash();head();buildBrand();buildHero();buildDial();buildInstall();renderHero();updateDial();
  const hm=$('#homeMins');
  if(hm)new MutationObserver(renderHero).observe(hm,{childList:true,characterData:true,subtree:true});
  const fp=$('.focuspanel');
  if(fp)new MutationObserver(updateDial).observe(fp,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['class']});
  new MutationObserver(()=>{renderHero();refreshInstall();updateDial();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  addEventListener('storage',renderHero);
  setInterval(renderHero,30000);
  matchMedia('(display-mode: standalone)').addEventListener?.('change',refreshInstall);
  const go=new URLSearchParams(location.search).get('go');
  if(go){const b=$(`.navbtn[data-page="${CSS.escape(go)}"]`);if(b)b.click();}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
