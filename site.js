(()=>{'use strict';
const K='altomooh.site.lang',$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let lang=(()=>{try{const v=localStorage.getItem(K);if(v)return v}catch(e){}return (navigator.language||'ar').toLowerCase().startsWith('en')?'en':'ar'})();
function apply(){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  $$('[data-ar]:not(meta)').forEach(e=>{e.textContent=e.dataset[lang]});$$('[data-ar-title]').forEach(e=>{document.title=e.dataset[lang+'Title']||document.title});
  const m=$('meta[name=description]');if(m&&m.dataset[lang])m.content=m.dataset[lang];const b=$('#langBtn');if(b)b.textContent=lang==='ar'?'EN':'ع'}
$('#langBtn')&&$('#langBtn').addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';try{localStorage.setItem(K,lang)}catch(e){}apply()});
apply();
/* reveal on scroll */
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12}):null;
$$('.rise').forEach(e=>io?io.observe(e):e.classList.add('in'));
/* 3D houses */
if(window.HouseView){
  const hero=$('#heroHouse');
  if(hero){const v=HouseView(hero,{interactive:true,auto:true,style:0});let n=0,dir=1,hold=0;v.setBuilt(0,false);
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduce){v.setBuilt(HouseView.TOTAL,false)}else setInterval(()=>{if(document.hidden)return;if(hold>0){hold--;return}n+=dir*5;if(n>=HouseView.TOTAL){n=HouseView.TOTAL;hold=45;dir=-1;v.setPreview&&0}else if(n<=0){n=0;dir=1;hold=8}v.setBuilt(n,false);const c=$('#heroCount');if(c)c.textContent=n},70);}
  $$('canvas[data-style]').forEach(cv=>{const v=HouseView(cv,{interactive:false,auto:true,style:+cv.dataset.style});v.setBuilt(HouseView.TOTAL,false)});
}
})();
