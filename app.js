{
const {PRODUCTS,CATS,TXT,FREE,SHIP,RECHARGE,PROMO={}}=window.OB;let promo=null;
const $=s=>document.querySelector(s);
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lang=store.get('ob_lang')||(navigator.language||'fr').slice(0,2);if(!TXT[lang])lang='fr';
const t=k=>TXT[lang].ui[k]??TXT.fr.ui[k]??k;
const loc=()=>lang==='en'?'en-IE':lang;
const fmt=n=>new Intl.NumberFormat(loc(),{style:'currency',currency:'EUR'}).format(n);
const fmt0=n=>new Intl.NumberFormat(loc(),{style:'currency',currency:'EUR',minimumFractionDigits:0,maximumFractionDigits:0}).format(n);
const LIVE=PRODUCTS.filter(p=>!p.hidden);
const P=id=>PRODUCTS.find(p=>p.id===id);
const pn=id=>(TXT[lang].p[id]||TXT.fr.p[id])[0];
const iname=it=>Array.isArray(it)?it.map(pn).join(' / '):pn(it);
const pdsc=id=>(TXT[lang].p[id]||TXT.fr.p[id])[1];
const SHIPDAYS={ali:[6,9],eu:[4,6],mix:[7,12],premium:[10,20],perso:[8,15]};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- thumbnails (filled once 3D is ready) ---------- */
let thumb=()=>null,thumbBig=()=>null;
const IMGDIR='img/';
const phs=(p,o)=>{const a=[];if(p.oph)a.push(p.oph.replace('{o}',o||p.opt[0].id));(p.ph||[]).forEach(x=>{if(!a.includes(x))a.push(x)});return a};
const hasPh=p=>phs(p).length>0;
const phURL=n=>IMGDIR+n+'.webp';
const imgHTML=(p,opt,isCard)=>{
  const L=isCard&&(p.cph||p.ph)&&(p.cph||p.ph).length?(p.cph||p.ph):phs(p,opt);
  if(L.length)return `<img class="ph a" src="${phURL(L[0])}" alt="${esc(pn(p.id))}" loading="lazy" decoding="async">`+(L[1]?`<img class="ph b" src="${phURL(L[1])}" alt="" loading="lazy" decoding="async">`:'');
  const u=thumb(p.model,opt||(p.opt&&p.opt[0].id));return u?`<img src="${u}" alt="" loading="lazy">`:`<div class="shimmer" data-th="${p.id}"></div>`};

/* ---------- static UI ---------- */
const CAPS=[['s1',.09,.19],['s5',.21,.34],['s2',.36,.47],['s3',.5,.6],['s4',.63,.74],['s6',.77,.87],['s7',.9,1.01]];
let tab='boards';
function card(p){
  const tags=[];
  if(p.premium&&!(p.deal&&p.was))tags.push(`<span class="tag gold">★ ${esc(t('premium'))}</span>`);
  if(p.deal&&p.was)tags.push(`<span class="tag">${esc(t('deal'))} ${esc(t('save').replace('{x}',fmt(p.was-p.price)))}</span>`);
  else if(p.was&&!p.premium)tags.push(`<span class="tag">${esc(t('save').replace('{x}',fmt(p.was-p.price)))}</span>`);
  const dots=p.opt?`<div class="dots">${p.opt.map(o=>`<i style="background:${o.hex}"></i>`).join('')}</div>`:'';
  return `<article class="card rv"><div class="img${hasPh(p)?' photo':''}${p.studio?' studio':''}${p.ph&&p.ph.length>1?' duo':''}">${imgHTML(p,null,true)}${tags.join('')}</div><div class="body"><h3>${esc(pn(p.id))}</h3><p class="d">${esc(pdsc(p.id))}</p>${dots}<div class="pr"><b>${esc(fmt(p.price))}</b>${p.was?`<s>${esc(fmt(p.was))}</s>`:''}</div></div><button class="open" type="button" data-open="${p.id}" aria-label="${esc(pn(p.id))}"></button></article>`;
}
function renderAll(){
  document.documentElement.lang=lang;$('#lang').value=lang;
  document.querySelectorAll('[data-i]').forEach(el=>{el.textContent=t(el.dataset.i)});
  document.querySelectorAll('.freeTxt').forEach(el=>el.textContent=t('bar').replace('{y}',fmt0(FREE)));
  document.querySelectorAll('.p-all').forEach(el=>el.textContent=fmt(P('pack_all').price));
  $('#ldTxt')&&($('#ldTxt').textContent=t('load')+'…');
  // captions
  $('#caps').innerHTML=CAPS.map(([k])=>`<div class="panel off" id="cap_${k}"><div class="kick">${esc(t(k+'k'))}</div><h2>${esc(t(k+'t'))}</h2><p>${esc(t(k+'p'))}</p>${k==='s7'?`<div class="price">${esc(fmt(P('pack_all').price))}<s>${esc(fmt(P('pack_all').was))}</s></div><div class="row"><button class="btn" type="button" data-open="pack_all">${esc(t('see'))}</button><a class="btn ghost" href="#shop">${esc(t('hero_cta2'))}</a></div>`:''}</div>`).join('');
  $('#steps').innerHTML=CAPS.map(()=>'<i><b></b></i>').join('');
  // hero pack
  const A=P('pack_all');
  $('#heroPack').innerHTML=`<div class="img${A.studio?' studio':''}${hasPh(A)?' photo':''}">${imgHTML(A)}</div><div><span class="tag">★ ${esc(t('star'))}</span><h2 style="margin-top:14px">${esc(pn(A.id))}</h2><p style="margin-top:12px;color:#d9d3c7">${esc(pdsc(A.id))}</p><ul>${A.items.map(i=>`<li>${esc(iname(i))}</li>`).join('')}</ul><div class="bigprice"><b>${esc(fmt(A.price))}</b><s>${esc(fmt(A.was))}</s><span class="tag">${esc(t('save').replace('{x}',fmt(A.was-A.price)))}</span></div><p class="ship2"><strong>${esc(t('multi'))}</strong> · ${esc(t('sh_mix'))}</p><div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:20px"><button class="btn" type="button" data-open="pack_all">${esc(t('see'))}</button></div></div>`;
  renderGal();
  $('#packGrid').innerHTML=LIVE.filter(p=>p.cat==='packs'&&p.id!=='pack_all').sort((a,b)=>b.price-a.price).map(card).join('');
  // premium
  const PR=['cytp','pegasus','cyee90'].map(P).filter(x=>x&&!x.hidden);
  const pmPrice=G=>`<b>${esc(fmt(G.price))}</b>${G.was?`<s>${esc(fmt(G.was))}</s>`:''}${G.deal&&G.was?`<span class="tag">${esc(t('deal'))} ${esc(t('save').replace('{x}',fmt(G.was-G.price)))}</span>`:`<span class="tag gold">★ ${esc(t('premium'))}</span>`}`;
  $('#premBox').innerHTML=`<div class="pm-stage img photo tilt" id="premImg"><div class="pm-halo"></div>${PR.map((G,k)=>`<div class="pm-sl${k?'':' on'}" data-k="${k}">${G.pmph?`<img class="ph a" src="${phURL(G.pmph)}" alt="${esc(pn(G.id))}" loading="lazy" decoding="async">`:imgHTML(G)}</div>`).join('')}<div class="pm-sheen"></div><div class="pm-num"><b>0${1}</b> / 0${PR.length}</div></div>
  <div class="pm-info"><div class="kick">${esc(t('prem_k'))}</div><p class="pm-tl">${esc(t('prem_t'))}</p>
  ${PR.map((G,k)=>`<div class="pm-tx${k?'':' on'}" data-k="${k}"><h2>${esc(pn(G.id))}</h2><p class="pm-d">${esc(pdsc(G.id))}</p><div class="bigprice">${pmPrice(G)}</div><p class="ship2">${esc(t(G.ship==='premium'?'sh_premium':'sh_ali'))}</p><div class="pm-cta"><button class="btn gold" type="button" data-open="${G.id}">${esc(t('details'))}</button></div></div>`).join('')}
  <div class="pm-tabs">${PR.map((G,k)=>`<button type="button" class="pm-tab${k?'':' on'}" data-k="${k}"><span>${esc(pn(G.id).replace(/\s*\(.*\)$/,''))}</span><i><u></u></i></button>`).join('')}</div></div>`;
  premRun(PR.length);
  renderShop();reveal();
  // shipping
  if($('#shipFree'))$('#shipFree').textContent=t('ship_free').replace('{y}',fmt0(FREE)).replace('{s}',fmt(SHIP));
  if($('#shipRows'))$('#shipRows').innerHTML=Object.entries(SHIPDAYS).map(([k,[a,b]])=>`<div class="shiprow"><div><b>${esc(t('shl_'+k))}</b><small>${esc(t('sh_'+k))}</small></div><div class="bar"><i style="left:${a/20*100}%;width:${(b-a)/20*100}%"></i></div></div>`).join('');
  if($('#guide')){const G=TXT[lang].guide||TXT.fr.guide||[];$('#guide').innerHTML=G.map(([c,qs])=>`<div><h3>${esc(c)}</h3>${qs.map(r=>`<details><summary>${esc(r[0])}</summary><p>${esc(r[1])}</p></details>`).join('')}</div>`).join('');if($('#ctR').textContent)$('#ctR').textContent=t('ct_demo')}
  $('#qa').innerHTML=TXT[lang].faq.map((r,i)=>`<details${i===0?' open':''}><summary>${esc(r[0])}</summary><p>${esc(r[1])}</p></details>`).join('');
  renderCart();
  if(cur)fillDialog();
  onScrollUI&&onScrollUI();
}
function renderShop(){
  $('#tabs').innerHTML=CATS.map(c=>`<button type="button" role="tab" data-tab="${c}" aria-selected="${c===tab}">${esc(t('cat_'+c))}</button>`).join('');
  const list=LIVE.filter(p=>p.cat===tab).sort((a,b)=>b.price-a.price);
  $('#shopGrid').innerHTML=list.map(card).join('');
  reveal();
}
/* scroll reveal */
const io='IntersectionObserver' in window&&!reduce?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'}):null;
let pmT=null,pmK=0;
function premGo(k,n){pmK=(k+n)%n;const box=$('#premBox');if(!box)return;box.querySelectorAll('.pm-sl,.pm-tx,.pm-tab').forEach(e=>e.classList.toggle('on',+e.dataset.k===pmK));const nm=box.querySelector('.pm-num b');if(nm)nm.textContent='0'+(pmK+1);box.querySelectorAll('.pm-tab u').forEach(u=>{u.style.animation='none';void u.offsetWidth;u.style.animation=''})}
function premRun(n){clearInterval(pmT);pmK=0;if(n<2)return;const box=$('#premBox');let hold=false;
  box.onmouseenter=()=>{hold=true;box.classList.add('hold')};box.onmouseleave=()=>{hold=false;box.classList.remove('hold')};
  box.querySelectorAll('.pm-tab').forEach(b=>b.onclick=()=>{premGo(+b.dataset.k,n)});
  if(reduce)return;pmT=setInterval(()=>{if(!hold&&!document.hidden)premGo(pmK+1,n)},6000)}
function reveal(){document.querySelectorAll('.rv:not(.seen)').forEach((el,i)=>{if(!io){el.classList.add('seen');return}el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)})}
/* real-photo gallery (stop-motion prints) */
const GAL=[['d22-2','d22'],['d20-2','d20'],['rose21-1','rose21'],['led360-amb','led360'],['d22-3','d22'],['d20-3','d20'],['rose21-3','rose21']];
const GPOS=[[-6,-4,-3],[5,3,4],[-3,6,-6],[7,-5,2],[-7,2,5],[2,-6,-2],[0,1,1.5]];
function renderGal(){
  const T=$('#galT');if(!T)return;
  T.innerHTML=GAL.map(([n,id],i)=>{const [x,y,r]=GPOS[i];return `<button class="print" type="button" data-open="${id}" style="--x:${x}%;--y:${y}%;--r:${r}deg;z-index:${i+1}" aria-label="${esc(pn(id))}"><img src="${phURL(n)}" alt="${esc(pn(id))}" loading="lazy" decoding="async"><span>${esc(pn(id))}</span></button>`}).join('');
  galStep=-1;galUI();
}
let galStep=-1;
function galUI(){
  const g=$('#gal');if(!g)return;
  const r=g.getBoundingClientRect();const pr=Math.max(0,Math.min(1,-r.top/Math.max(1,r.height-innerHeight)));
  const k=reduce?GAL.length-1:Math.min(GAL.length-1,Math.floor(pr*GAL.length*1.02));
  if(k===galStep)return;
  const up=k>galStep;galStep=k;
  document.querySelectorAll('#galT .print').forEach((el,i)=>el.classList.toggle('in',i<=k));
  $('#galN').innerHTML=`<b>${String(k+1).padStart(2,'0')}</b> / ${String(GAL.length).padStart(2,'0')}`;
  if(up&&!reduce){const f=$('#galF');f.classList.remove('go');void f.offsetWidth;f.classList.add('go')}
}
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tab=b.dataset.tab;renderShop()});
$('#lang').addEventListener('change',e=>{lang=e.target.value;store.set('ob_lang',lang);renderAll()});

/* ---------- product dialog ---------- */
let cur=null,opt=null,qty=1,gi=0,G=[],pcfg=null,wt=null;
/* weight option: opt stored as 'colour~grams', price = base + supplement */
const wAdd=(p,o)=>{if(!p.w||!o||!o.includes('~'))return 0;const g=+o.split('~')[1];const w=p.w.find(x=>x.g===g);return w?w.add:0};
const uPrice=(p,o)=>p.price+wAdd(p,o);
const oCol=o=>o&&o.includes('~')?o.split('~')[0]:o;
/* pack configurator: one row per item, colour / model chosen one by one */
const cfgStr=()=>pcfg.map(c=>c.id+(c.o?'.'+c.o:'')).join('+');
const cfgParse=s=>s&&s.includes('+')?s.split('+').map(x=>{const [id,o]=x.split('.');return{id,o:o||null}}):null;
const cfgRing=c=>{const r=c&&c.find(x=>x.id==='ring');return r?r.o:null};

const pd=$('#pd');
function openP(id){
  const p=P(id);if(!p)return;
  cur=p;opt=p.opt?p.opt[0].id:null;wt=p.w?p.w[0].g:null;qty=1;gi=0;
  pcfg=p.items?p.items.map(it=>{const id=Array.isArray(it)?it[0]:it;const q=P(id);return{id,o:q&&q.opt?q.opt[0].id:null,ch:Array.isArray(it)?it:null}}):null;
  if(pcfg){const r=cfgRing(pcfg);if(r)opt=r}$('#qv').textContent=1;$('#pdText').value='';$('#pdText').classList.remove('err');
  fillDialog();pd.querySelector('.box').scrollTop=0;
  pd.classList.add('on');pd.setAttribute('aria-hidden','false');lenis&&lenis.stop();
  setTimeout(()=>$('#pdX').focus(),50);
}
function closeP(){pd.classList.remove('on');pd.setAttribute('aria-hidden','true');lenis&&lenis.start();cur=null}
function fillDialog(){
  const p=cur;
  $('#pdName').textContent=pn(p.id);
  $('#pdPrice').textContent=fmt(p.price+(p.w?(p.w.find(x=>x.g===wt)||{add:0}).add:0));$('#pdWas').textContent=p.was?fmt(p.was):'';$('#pdWas').hidden=!p.was;
  $('#pdDesc').textContent=pdsc(p.id);$('#pdDesc').classList.toggle('pk',p.cat==='packs');
  {const tp=((window.OB.TIPS||{})[p.id]||{});const el=$('#pdTips');const T=tp[lang]||tp.fr;el.hidden=!T;if(T){const L=(window.OB.SPL||{})[lang]||window.OB.SPL.fr;el.querySelector('summary').textContent=L.tips||'Conseils';el.querySelector('.spw').innerHTML=T.map(([h,li])=>`<div class="spt">${esc(h)}</div><ul>${li.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`).join('')}}
  {const sp=(window.OB.SPEC||{})[p.id];const el=$('#pdSpec');el.hidden=!sp;const L=(window.OB.SPL||{})[lang]||window.OB.SPL.fr;const tv=x=>typeof x==='string'?x:(x[lang]||x.fr);
   if(sp){el.querySelector('summary').textContent=L.t;el.querySelector('.spw').innerHTML=`<dl>${sp.rows.map(([k,v])=>`<dt>${esc(L[k]||k)}</dt><dd>${esc(tv(v))}</dd>`).join('')}</dl>`+(sp.w?`<div class="spt">${esc(L.wt)}</div><table><tr>${L.wh.map(h=>`<th>${esc(h)}</th>`).join('')}</tr>${Object.entries(sp.w.rows).map(([g,v])=>`<tr class="${+g===wt?'on':''}"><td>${g} g</td><td>${esc(v)}</td></tr>`).join('')}</table>`:'')}}
  $('#pdItems').innerHTML=pcfg?`<li class="cfgh">${esc(t('cfg_t'))}</li>`+pcfg.map((c,i)=>{const q=P(c.id);const L=phs(q,c.o);const u=L.length?phURL(L[0]):thumb(q.model,c.o||(q.opt&&q.opt[0].id));
    const ch=c.ch?`<div class="psw">${c.ch.map(id=>`<button type="button" data-ci="${i}" data-id="${id}" aria-pressed="${id===c.id}">${esc(pn(id))}</button>`).join('')}</div>`:'';
    const sw=q.opt?`<div class="psw">${q.opt.map(o=>`<button type="button" class="dot" data-ci="${i}" data-o="${o.id}" aria-pressed="${o.id===c.o}" title="${esc(t('c_'+o.id))}" aria-label="${esc(t('c_'+o.id))}"><i style="background:${o.hex}"></i></button>`).join('')}<span>${esc(t('c_'+c.o))}</span></div>`:'';
    return `<li class="pit"><span class="pth2">${u?`<img src="${u}" alt="">`:''}</span><div><b>${esc(pn(c.id))}</b>${ch}${sw}</div></li>`}).join('')+(p.gift?`<li class="gift">${esc(t('gift'))}</li>`:''):'';
  $('#pdItems').hidden=!p.items;
  $('#pdItems').querySelectorAll('.pth2 img').forEach(im=>{im.title=t('zoom')||'';im.onclick=e=>{e.stopPropagation();zoomImg(im.src,im.closest('.pit').querySelector('b').textContent)}});
  $('#pdTag').innerHTML=(p.premium&&!(p.deal&&p.was)?`<span class="tag gold">★ ${esc(t('premium'))}</span> `:'')+(p.deal&&p.was?`<span class="tag">${esc(t('deal'))} ${esc(t('save').replace('{x}',fmt(p.was-p.price)))}</span>`:(!p.premium&&p.was?`<span class="tag">${esc(t('save').replace('{x}',fmt(p.was-p.price)))}</span>`:''));
  $('#pdOpt').hidden=!p.opt||!!pcfg;
  if(p.opt){
    const isFin=p.opt[0].id==='silver';
    $('#pdOptL').textContent=t(p.optL||(isFin?'finish':'color'));$('#pdOptN').textContent=t('c_'+opt);
    $('#pdSw').innerHTML=p.opt.map(o=>`<button type="button" data-o="${o.id}" aria-pressed="${o.id===opt}"><i style="background:${o.hex}"></i>${esc(t('c_'+o.id))}</button>`).join('');
  }
  $('#pdW').hidden=!p.w;
  if(p.w){$('#pdWN').textContent=wt+' g';$('#pdWS').innerHTML=p.w.map(w=>`<button type="button" data-w="${w.g}" aria-pressed="${w.g===wt}">${w.g} g${w.add?` <small>+${esc(fmt(w.add))}</small>`:''}</button>`).join('')}
  $('#pdTxtBox').hidden=!p.text;
  $('#pdShip').innerHTML=(p.ship==='mix'||p.two?`<strong>${esc(t(p.two?'two':'multi'))}</strong> · `:'')+esc(t('sh_'+p.ship));
  $('#pdNote').textContent=p.text?t('perso_note'):p.two?t(p.note||'two_note'):p.ship==='mix'?t('pack_note'):'';
  const up=['board','pack_all','pack_start','pack_stand','d24','d20','d22','d26','set6'].includes(p.id)&&!P(RECHARGE).hidden;
  $('#pdUp').hidden=!up;
  if(up)$('#pdUpT').textContent=t('upsell').replace('{x}',fmt(P(RECHARGE).price));
  buildGal();fitImg();
}
/* desktop: image column as tall as the info column (no empty band under the photo), capped to the visible box */
function fitImg(){const b=$('#pdBox');if(innerWidth<761){b.style.height='';return}const box=pd.querySelector('.box'),inf=pd.querySelector('.inf');b.style.height='';requestAnimationFrame(()=>{const h=Math.min(inf.offsetHeight,box.clientHeight);b.style.height=Math.max(b.offsetWidth,h)+'px'})}
addEventListener('resize',()=>{if(cur)fitImg()});
function zoomImg(src,cap){let z=$('#zoomBox');if(!z){z=document.createElement('div');z.id='zoomBox';z.innerHTML='<button type="button" aria-label="×">×</button><img alt=""><p></p>';document.body.appendChild(z);
  const close=()=>z.classList.remove('on');z.addEventListener('click',close);addEventListener('keydown',e=>{if(e.key==='Escape'&&z.classList.contains('on')){e.stopPropagation();close()}},true)}
  z.querySelector('img').src=src;z.querySelector('p').textContent=cap||'';z.classList.add('on')}
function buildGal(){
  const p=cur;G=phs(p,opt).map(n=>({u:phURL(n),ph:1}));
  if(!G.length){const u=pcfg?(thumbBig(p.model,opt,cfgStr())||thumb(p.model,opt)):thumb(p.model,opt,p.text?$('#pdText').value.trim():undefined);if(u)G.push({u,ph:0})}
  if(gi>=G.length)gi=0;
  $('#pdTh').innerHTML=G.length>1?G.map((g,i)=>`<button type="button" data-g="${i}" aria-pressed="${i===gi}" aria-label="${i+1}"><img src="${g.u}" alt=""></button>`).join(''):'';
  showG();
}
function showG(){
  const g=G[gi];const im=$('#pdImg');const box=$('#pdBox');
  box.classList.toggle('photo',!!(g&&g.ph));box.classList.toggle('studio',!!(cur&&cur.studio&&g&&!g.ph));
  $('#pdCap').textContent=g&&!g.ph?t('render'):'';
  if(!g){im.removeAttribute('src');return}
  if(im.getAttribute('src')!==g.u){im.classList.remove('sw');void im.offsetWidth;im.classList.add('sw');im.src=g.u}
  im.alt=pn(cur.id);
  document.querySelectorAll('#pdTh button').forEach((b,i)=>b.setAttribute('aria-pressed',i===gi));
}
$('#pdTh').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;gi=+b.dataset.g;showG()});
/* magnifier lens */
{const box=$('#pdBox'),im=$('#pdImg'),lens=$('#pdLens'),Z=2.6;
 const move=e=>{if(e.pointerType&&e.pointerType!=='mouse')return;if(e.target.closest('.pth')){lens.classList.remove('on');return}const r=im.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;
   if(x<0||y<0||x>r.width||y>r.height||!im.getAttribute('src')){lens.classList.remove('on');return}
   const b=box.getBoundingClientRect(),L=lens.offsetWidth/2;
   lens.style.left=(e.clientX-b.left-L)+'px';lens.style.top=(e.clientY-b.top-L)+'px';
   lens.style.backgroundImage=`url("${im.currentSrc||im.src}")`;lens.style.backgroundSize=`${r.width*Z}px ${r.height*Z}px`;
   lens.style.backgroundPosition=`${L-x*Z}px ${L-y*Z}px`;lens.classList.toggle('lt',box.classList.contains('photo'));lens.classList.add('on')};
 box.addEventListener('pointermove',move);box.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'){box.setPointerCapture&&0;move(e)}});
 box.addEventListener('pointerleave',()=>lens.classList.remove('on'));box.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')lens.classList.remove('on')});}
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b){e.preventDefault();openP(b.dataset.open)}});
$('#pdX').addEventListener('click',closeP);$('#pdSh').addEventListener('click',closeP);
$('#pdItems').addEventListener('click',e=>{const b=e.target.closest('button[data-ci]');if(!b||!pcfg)return;const c=pcfg[+b.dataset.ci];
  if(b.dataset.id){c.id=b.dataset.id;const q=P(c.id);c.o=q.opt?q.opt[0].id:null}else c.o=b.dataset.o;
  const r=cfgRing(pcfg);if(r)opt=r;fillDialog()});
$('#pdWS').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;wt=+b.dataset.w;fillDialog()});
$('#pdSw').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;opt=b.dataset.o;gi=0;fillDialog()});
let txT;$('#pdText').addEventListener('input',()=>{$('#pdText').classList.remove('err');clearTimeout(txT);txT=setTimeout(()=>{if(cur&&cur.text&&!hasPh(cur)){buildGal();gi=G.length-1;showG()}},180)});
$('#qm').addEventListener('click',()=>{qty=Math.max(1,qty-1);$('#qv').textContent=qty});
$('#qp').addEventListener('click',()=>{qty=Math.min(20,qty+1);$('#qv').textContent=qty});
$('#pdAdd').addEventListener('click',()=>{
  const p=cur;let txt='';
  if(p.text){txt=$('#pdText').value.trim();if(!txt){$('#pdText').classList.add('err');$('#pdText').focus();toast(t('text_req'));return}}
  addCart(p.id,pcfg?cfgStr():(p.w?opt+'~'+wt:opt),txt,qty);closeP();setTimeout(()=>openCart(true),300);
});
if($('#ctF'))$('#ctF').addEventListener('submit',e=>{e.preventDefault();$('#ctR').textContent=t('ct_demo')});
$('#pdUpB').addEventListener('click',()=>{addCart(RECHARGE,null,'',1)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(cur)closeP();openCart(false)}});

/* ---------- cart ---------- */
let cart={};try{cart=JSON.parse(store.get('ob_cart2')||'{}')||{}}catch(e){cart={}}
try{const old=JSON.parse(store.get('ob_cart')||'{}')||{};for(const k in old){const [a,b]=k.split(':');const id=a==='pack'?'pack_stand':a;if(P(id)){const kk=id+'|'+(b||'')+'|';cart[kk]=(cart[kk]||0)+old[k]}}store.set('ob_cart','{}')}catch(e){}
const key=(id,o,x)=>id+'|'+(o||'')+'|'+encodeURIComponent(x||'');
const parse=k=>{const [id,o,x]=k.split('|');return{id,o,x:decodeURIComponent(x||'')}};
function addCart(id,o,x,n){const k=key(id,o,x);cart[k]=(cart[k]||0)+n;renderCart();toast(t('added'))}
function renderCart(){
  const ks=Object.keys(cart).filter(k=>cart[k]>0&&P(parse(k).id)&&!P(parse(k).id).hidden);
  let n=0,sum=0,sav=0;
  $('#lines').innerHTML=ks.length?ks.map(k=>{const {id,o,x}=parse(k);const p=P(id);n+=cart[k];sum+=cart[k]*uPrice(p,o);if(p.was&&p.was>p.price)sav+=cart[k]*(p.was-p.price);const pc=cfgParse(o);const oo=pc?cfgRing(pc):oCol(o);const L=phs(p,oo);const u=L.length?phURL(L[0]):thumb(p.model,oo||(p.opt&&p.opt[0].id),x||undefined);
    return `<div class="ln">${u?`<img src="${u}" alt="">`:'<img alt="">'}<div><b>${esc(pn(id))}</b><small>${pc?esc(pc.filter(c=>c.o||(p.items.some(it=>Array.isArray(it)&&it.includes(c.id)))).map(c=>c.o?pn(c.id)+' : '+t('c_'+c.o):pn(c.id)).join(' · '))+'<br>':o?esc(t('c_'+oCol(o)))+(o.includes('~')?' · '+esc(o.split('~')[1])+' g':'')+' · ':''}${x?'« '+esc(x)+' » · ':''}${cart[k]} × ${p.was&&p.was>p.price?`<s>${esc(fmt(p.was+wAdd(p,o)))}</s> `:''}${esc(fmt(uPrice(p,o)))}</small>${p.was&&p.was>p.price?`<small class="svl">${esc(t('saved'))} ${esc(fmt(cart[k]*(p.was-p.price)))}</small>`:''}${p.ship==='mix'||p.two?`<small>${esc(t(p.two?'two':'multi'))}</small>`:''}</div><div class="lq"><div class="qs"><button type="button" data-dq="${esc(k)}" data-d="-1" aria-label="${esc(t('qty_m'))}">−</button><span>${cart[k]}</span><button type="button" data-dq="${esc(k)}" data-d="1" aria-label="${esc(t('qty_p'))}">+</button></div><button class="rm" type="button" data-rm="${esc(k)}">${esc(t('cart_rm'))}</button></div></div>`}).join(''):`<p class="mute">${esc(t('cart_empty'))}</p>`;
  const pr=promo&&PROMO[promo];const disc=pr&&n?Math.min(sum,pr.pct?Math.round(sum*pr.pct)/100:(pr.amt||0)):0;
  const ship=n===0||sum>=FREE?0:SHIP;
  $('#cartN').textContent=n;$('#sub').textContent=fmt(sum);
  $('#shipV').textContent=n===0?'—':ship?fmt(ship):t('free');
  $('#tot').textContent=fmt(sum-disc+ship);const prr=$('#promoRow');prr.hidden=!disc;$('#promoL').textContent=t('promo')+(promo?' '+promo:'');$('#promoV').textContent='− '+fmt(disc);$('#promoF').hidden=n===0;$('#promoI').placeholder=t('promo');$('#promoI').setAttribute('aria-label',t('promo'));
  const sv=$('#savRow');if(sv){sv.hidden=!(sav+disc);$('#savV').textContent='− '+fmt(sav+disc)}
  const box=$('#shipBox');box.hidden=n===0;box.classList.toggle('ok',sum>=FREE);
  $('#shipMsg').textContent=sum>=FREE?t('got'):t('more').replace('{x}',fmt(FREE-sum));
  $('#shipFill').style.width=Math.min(100,sum/FREE*100)+'%';
  store.set('ob_cart2',JSON.stringify(cart));
}
const cartEl=$('#cart');
function openCart(o){cartEl.classList.toggle('on',o);if(o)$('#toast').classList.remove('on');cartEl.setAttribute('aria-hidden',!o);if(!o)$('#cnote').textContent='';if(lenis){o?lenis.stop():(!cur&&lenis.start())}}
$('#cartBtn').addEventListener('click',()=>openCart(true));
$('#cartX').addEventListener('click',()=>openCart(false));$('#cartSh').addEventListener('click',()=>openCart(false));
$('#lines').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.rm;if(k){delete cart[k];renderCart();return}const q=b.dataset.dq;if(q){cart[q]=(cart[q]||0)+(+b.dataset.d);if(cart[q]<=0)delete cart[q];renderCart()}});
$('#promoF').addEventListener('submit',e=>{e.preventDefault();const c=$('#promoI').value.trim().toUpperCase();const m=$('#promoM');if(c&&PROMO[c]){promo=c;m.className='ok';m.textContent=t('promo_ok')+' : '+c}else{promo=null;m.className='bad';m.textContent=c?t('promo_bad'):''}renderCart()});
$('#checkout').addEventListener('click',()=>{$('#cnote').textContent=t('cart_note')});
let toastT;
function toast(m){const el=$('#toast');el.textContent=m;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),1800)}

/* ---------- dartboard texture + before/after ---------- */
const NUM=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5];
function boardCanvas(S){
  const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d',{willReadFrequently:true});
  const C=S/2,k=C/225.5,rad=d=>d*Math.PI/180;
  g.fillStyle='#0d0d0d';g.beginPath();g.arc(C,C,C,0,7);g.fill();
  const BK='#0c0c0c',CR='#c4a77c',RD='#a8121a',GR='#0b6e2c';
  const ring=(r0,r1,a0,a1,col)=>{g.fillStyle=col;g.beginPath();g.arc(C,C,r1*k,a0,a1);g.arc(C,C,r0*k,a1,a0,true);g.closePath();g.fill()};
  for(let i=0;i<20;i++){const a0=rad(-99+i*18),a1=rad(-81+i*18),ev=i%2===0;ring(162,170,a0,a1,ev?RD:GR);ring(107,162,a0,a1,ev?BK:CR);ring(99,107,a0,a1,ev?RD:GR);ring(15.9,99,a0,a1,ev?BK:CR)}
  g.fillStyle=GR;g.beginPath();g.arc(C,C,15.9*k,0,7);g.fill();g.fillStyle=RD;g.beginPath();g.arc(C,C,6.35*k,0,7);g.fill();
  // pressed sisal fibres, like the Stagecaptain board
  g.save();g.beginPath();g.arc(C,C,170*k,0,7);g.clip();
  const nf=Math.round(S*S/90);for(let i=0;i<nf;i++){const x=Math.random()*S,y=Math.random()*S,a=Math.random()*Math.PI,l=(2+Math.random()*7)*k;
    g.strokeStyle=Math.random()<.5?`rgba(255,240,210,${Math.random()*.22})`:`rgba(60,40,20,${Math.random()*.25})`;g.lineWidth=Math.max(.6,k*.45);
    g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}
  g.restore();
  const img=g.getImageData(0,0,S,S),d=img.data;for(let p=0;p<d.length;p+=4){const n=(Math.random()-.5)*26;d[p]+=n;d[p+1]+=n;d[p+2]+=n}g.putImageData(img,0,0);
  g.strokeStyle='#d6d6d6';g.lineWidth=Math.max(1.5,S/900);
  [6.35,15.9,99,107,162,170].forEach(r=>{g.beginPath();g.arc(C,C,r*k,0,7);g.stroke()});
  for(let i=0;i<20;i++){const a=rad(-99+i*18);g.beginPath();g.moveTo(C+Math.cos(a)*15.9*k,C+Math.sin(a)*15.9*k);g.lineTo(C+Math.cos(a)*170*k,C+Math.sin(a)*170*k);g.stroke()}
  // thin wire numbers + outer wire ring
  g.textAlign='center';g.textBaseline='middle';g.font=`300 ${Math.round(30*k)}px "Helvetica Neue", Arial, sans-serif`;g.strokeStyle='#f4f1ea';g.lineWidth=Math.max(1,k*.5);g.lineJoin='round';
  NUM.forEach((n,i)=>{const a=rad(-90+i*18);g.strokeText(n,C+Math.cos(a)*195*k,C+Math.sin(a)*195*k)});
  g.strokeStyle='#eeeae2';g.lineWidth=Math.max(1.5,k*1.4);g.beginPath();g.arc(C,C,222*k,0,7);g.stroke();
  return c;
}
function noiseCanvas(S,base,amp){
  const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');
  const img=g.createImageData(S,S),d=img.data;for(let p=0;p<d.length;p+=4){const v=base+(Math.random()-.5)*amp;d[p]=d[p+1]=d[p+2]=v;d[p+3]=255}g.putImageData(img,0,0);
  for(let i=0;i<S*1.2;i++){g.fillStyle=`rgba(0,0,0,${Math.random()*.35})`;g.beginPath();g.arc(Math.random()*S,Math.random()*S,Math.random()*1.6+.4,0,7);g.fill()}
  return c;
}
const BOARD2D=boardCanvas(900);
function drawWall(cv,after){
  const g=cv.getContext('2d',{willReadFrequently:true}),W=cv.width,H=cv.height,cx=W/2,cy=H/2,R=H*.27;
  const grd=g.createRadialGradient(cx,cy*.8,50,cx,cy,W*.7);grd.addColorStop(0,'#e7e1d6');grd.addColorStop(1,'#9d978c');g.fillStyle=grd;g.fillRect(0,0,W,H);
  const img=g.getImageData(0,0,W,H),d=img.data;for(let p=0;p<d.length;p+=4){const n=(Math.random()-.5)*16;d[p]+=n;d[p+1]+=n;d[p+2]+=n}g.putImageData(img,0,0);
  let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
  if(!after){for(let i=0;i<170;i++){const a=rnd()*7,r=R*(1.04+Math.pow(rnd(),1.8)*1.15);const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*1.02+R*.08;const z=2+rnd()*3.2;
    g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(x+1,y+1.5,z+1.6,0,7);g.fill();g.fillStyle='#3a332c';g.beginPath();g.ellipse(x,y,z,z*.8,rnd()*3,0,7);g.fill();
    if(rnd()<.18){g.fillStyle='rgba(120,105,90,.35)';g.beginPath();g.ellipse(x+3,y+3,z*3,z*2,rnd()*3,0,7);g.fill()}}}
  else{const RO=R*1.58;g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=40;g.shadowOffsetY=18;g.fillStyle='#1c1c1f';g.beginPath();g.arc(cx,cy,RO,0,7);g.fill();g.restore();
    const rg=g.createRadialGradient(cx-RO*.3,cy-RO*.4,R,cx,cy,RO);rg.addColorStop(0,'rgba(255,255,255,.14)');rg.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=rg;g.beginPath();g.arc(cx,cy,RO,0,7);g.fill();
    g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=3;for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2;g.beginPath();g.moveTo(cx+Math.cos(a)*R*1.02,cy+Math.sin(a)*R*1.02);g.lineTo(cx+Math.cos(a)*RO,cy+Math.sin(a)*RO);g.stroke()}}
  g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=30;g.shadowOffsetY=12;g.drawImage(BOARD2D,cx-R,cy-R,R*2,R*2);g.restore();
}
const drawBA=()=>{drawWall($('#before'),false);drawWall($('#after'),true)};
$('#baR').addEventListener('input',e=>{$('#after').style.clipPath=`inset(0 0 0 ${e.target.value}%)`;$('#knob').style.left=e.target.value+'%'});

/* ---------- scroll + story UI ---------- */
let lenis=null,storyP=0,mode='intro';
try{if('scrollRestoration' in history)history.scrollRestoration='manual'}catch(e){}scrollTo(0,0);
const story=$('#story');
let onScrollUI=()=>{
  galUI();
  const r=story.getBoundingClientRect();
  storyP=Math.max(0,Math.min(1,-r.top/(r.height-innerHeight)));
  $('#gl').style.opacity=(mode!=='story'||r.bottom>=innerHeight*.35)?1:0;
  if(mode!=='story')return;
  $('#sp0').classList.toggle('off',storyP>.06);
  CAPS.forEach(([k,a,b])=>{const el=document.getElementById('cap_'+k);if(el)el.classList.toggle('off',!(storyP>=a&&storyP<b))});
  $('#cue').style.opacity=storyP<.03?1:0;
  $('#steps').style.opacity=storyP>.99?0:1;
  document.querySelectorAll('#steps b').forEach((b,i)=>{const [,a,c]=CAPS[i];b.style.transform=`scaleX(${Math.max(0,Math.min(1,(storyP-a)/(c-a)))})`});
};
addEventListener('scroll',()=>onScrollUI(),{passive:true});
if(!reduce&&window.Lenis){lenis=new Lenis({lerp:.08,smoothWheel:true,wheelMultiplier:.9});lenis.on('scroll',()=>onScrollUI());const lr=tm=>{lenis.raf(tm);requestAnimationFrame(lr)};requestAnimationFrame(lr);lenis.stop()}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const el=document.querySelector(a.getAttribute('href'));if(!el)return;e.preventDefault();if(lenis)lenis.scrollTo(el,{duration:1.4,offset:a.getAttribute('href')==='#story'?0:-100});else el.scrollIntoView({behavior:reduce?'auto':'smooth'})});

renderAll();drawBA();
if(!reduce)document.addEventListener('pointermove',e=>{const el=e.target.closest&&e.target.closest('.tilt');if(!el||e.pointerType!=='mouse')return;const r=el.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--rx',(-y*7)+'deg');el.style.setProperty('--ry',(x*9)+'deg');el.style.setProperty('--gx',(x*100+50)+'%');el.style.setProperty('--gy',(y*100+50)+'%')});
document.addEventListener('pointerout',e=>{const el=e.target.closest&&e.target.closest('.tilt');if(el&&!el.contains(e.relatedTarget)){el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')}});

/* ---------- 3D ---------- */
const hideLoader=()=>{const l=$('#loader');if(l){l.style.opacity=0;setTimeout(()=>l.remove(),450)}};
if(!window.THREE){hideLoader();document.body.classList.remove('lock');$('#intro').remove();$('#skip').remove();mode='story';onScrollUI()}
else{
const R3=THREE;if(R3.ColorManagement)R3.ColorManagement.legacyMode=false;
const V=(x,y,z)=>new R3.Vector3(x,y,z);
const BR=2.255,RIN=2.28,ROUT=3.55,DEP=.3;
const evaBump=new R3.CanvasTexture(noiseCanvas(512,128,90));evaBump.wrapS=evaBump.wrapT=R3.RepeatWrapping;evaBump.repeat.set(3,3);
const evaCache={};
const evaMat=hex=>evaCache[hex]||(evaCache[hex]=new R3.MeshStandardMaterial({color:hex,roughness:.82,bumpMap:evaBump,bumpScale:.012,envMapIntensity:.6}));
const boardTex=new R3.CanvasTexture(boardCanvas(2048));boardTex.encoding=R3.sRGBEncoding;boardTex.anisotropy=8;
const M={
 board:new R3.MeshStandardMaterial({map:boardTex,color:0xa89a88,roughness:.95,envMapIntensity:.25}),
 side:new R3.MeshStandardMaterial({color:0x111111,roughness:.7,metalness:.2}),
 steel:new R3.MeshStandardMaterial({color:0xd9dde2,metalness:1,roughness:.18}),
 tung:new R3.MeshStandardMaterial({color:0x8d939b,metalness:1,roughness:.32}),
 black:new R3.MeshStandardMaterial({color:0x151517,metalness:.85,roughness:.28}),
 brass:new R3.MeshStandardMaterial({color:0xc9a24a,metalness:1,roughness:.3}),
 copper:new R3.MeshStandardMaterial({color:0xb86a3c,metalness:1,roughness:.3}),
 redm:new R3.MeshStandardMaterial({color:0xb8141c,metalness:.7,roughness:.3}),
 alu:new R3.MeshStandardMaterial({color:0xb9bec5,metalness:1,roughness:.35}),
 gold:new R3.MeshStandardMaterial({color:0xd4a640,metalness:1,roughness:.25}),
 shaft:new R3.MeshStandardMaterial({color:0x111111,metalness:.3,roughness:.35}),
 steelBk:new R3.MeshStandardMaterial({color:0x1b1b1d,metalness:.75,roughness:.36,envMapIntensity:.9}),
 chrome:new R3.MeshStandardMaterial({color:0xcfd3d8,metalness:1,roughness:.2}),
 rubber:new R3.MeshStandardMaterial({color:0x0c0c0c,roughness:.9}),
 stone:new R3.MeshStandardMaterial({color:0x9a958c,roughness:.95,bumpMap:evaBump,bumpScale:.03}),
 led:new R3.MeshStandardMaterial({color:0xffffff,emissive:0xfff4e0,emissiveIntensity:2.2,roughness:.3}),
};
const plastic=hex=>new R3.MeshStandardMaterial({color:hex,roughness:.62,metalness:0,envMapIntensity:.5});
// geometries
const segGeo=[];
for(let i=0;i<4;i++){const gap=.014,a0=Math.PI/4+i*Math.PI/2+gap,a1=Math.PI/4+(i+1)*Math.PI/2-gap;
  const sh=new R3.Shape();sh.absarc(0,0,ROUT,a0,a1,false);sh.absarc(0,0,RIN,a1,a0,true);sh.closePath();
  const g=new R3.ExtrudeGeometry(sh,{depth:DEP,bevelEnabled:true,bevelThickness:.05,bevelSize:.05,bevelSegments:4,curveSegments:72});g.translate(0,0,-DEP+.01);segGeo.push({g,mid:(a0+a1)/2})}
const boardFace=new R3.CircleGeometry(BR,96);
const boardBody=new R3.CylinderGeometry(BR,BR,.38,96);boardBody.rotateX(Math.PI/2);boardBody.translate(0,0,-.19);
const mesh=(geo,mat,sh=true)=>{const m=new R3.Mesh(geo,mat);m.castShadow=sh;m.receiveShadow=sh;return m};
function rounded(w,h,d,r,mat){const s=new R3.Shape();const x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);
  const g=new R3.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:Math.min(.06,d*.2),bevelSize:Math.min(.06,r*.5),bevelSegments:3,curveSegments:12});g.translate(0,0,-d/2);return mesh(g,mat)}
const rod=(grp,a,b,r,mat)=>{const d=new R3.Vector3().subVectors(b,a);const m=mesh(new R3.CylinderGeometry(r,r,d.length(),18),mat);m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());grp.add(m);return m};
const texCanvas=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const tx=new R3.CanvasTexture(c);tx.encoding=R3.sRGBEncoding;return tx};

/* models */
function mBoard(){const g=new R3.Group();const f=mesh(boardFace,M.board);f.position.z=.02;g.add(f);g.add(mesh(boardBody,M.side));return g}
function mRing(hex){const g=new R3.Group();g.userData.segs=segGeo.map(s=>{const m=mesh(s.g,evaMat(hex||'#1c1c1f'));g.add(m);return m});return g}
const flightTex={};
function flightMat(a,b,logo){const k=a+b+logo;if(!flightTex[k]){const tx=texCanvas(256,256,(g)=>{g.fillStyle=a;g.fillRect(0,0,256,256);g.fillStyle=b;g.beginPath();g.moveTo(0,256);g.lineTo(256,256);g.lineTo(128,60);g.fill();if(logo){g.fillStyle=logo;g.font='900 54px Archivo, Arial';g.textAlign='center';g.fillText('OB',128,215)}});flightTex[k]=new R3.MeshStandardMaterial({map:tx,side:R3.DoubleSide,roughness:.5})}return flightTex[k]}
const fShape=new R3.Shape();fShape.moveTo(0,0);fShape.lineTo(.16,.18);fShape.lineTo(.16,.36);fShape.lineTo(-.16,.36);fShape.lineTo(-.16,.18);fShape.closePath();
const fGeo=new R3.ShapeGeometry(fShape);{const uv=fGeo.attributes.uv,pos=fGeo.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(pos.getX(i)+.16)/.32,pos.getY(i)/.36)}
const fGeoZ=fGeo.clone();fGeoZ.rotateX(Math.PI/2);fGeoZ.translate(0,0,.94);
function mDart(o={}){
  const g=new R3.Group();const bar=o.barrel||M.tung;
  const lathe=(pts,mat)=>{const geo=new R3.LatheGeometry(pts.map(p=>new R3.Vector2(p[0],p[1])),24);geo.rotateX(Math.PI/2);g.add(mesh(geo,mat))};
  lathe([[0,0],[.008,.02],[.014,.1],[.016,.3],[.02,.32]],M.steel);
  const bp=[[.02,.32],[.03,.34]];for(let z=.36;z<.8;z+=.03)bp.push([o.fat?.044:.036,z],[o.fat?.039:.031,z+.015]);bp.push([.036,.8],[.02,.84]);lathe(bp,bar);
  lathe([[.02,.84],[.022,.86],[.018,1.2],[.024,1.22],[0,1.23]],o.shaft||M.shaft);
  const fm=flightMat(o.f1||'#e3262f',o.f2||'#f2ecdf',o.logo===undefined?'#111':o.logo);
  for(let i=0;i<2;i++){const m=mesh(fGeoZ,fm);m.rotation.z=i*Math.PI/2;g.add(m)}
  return g;
}
const DARTS={d24:{barrel:M.black,f1:'#151515',f2:'#e3262f',logo:''},d22:{barrel:M.black,shaft:M.redm,f1:'#b3121a',f2:'#2a0608',logo:''},d26:{barrel:M.brass,f1:'#1c1c1f',f2:'#c9a24a',logo:''},d20:{barrel:M.black,f1:'#d8d8d8',f2:'#1a1a1a',logo:''},d25:{barrel:M.copper,f1:'#111',f2:'#b86a3c',logo:''},pegasus:{barrel:M.black,f1:'#0e0e0e',f2:'#d4a640',logo:'',shaft:M.gold},set6:{barrel:M.tung,f1:'#1c1c1f',f2:'#e3262f',logo:''},board:{barrel:M.tung}};
function mDarts3(o,n=3){const g=new R3.Group();for(let i=0;i<n;i++){const d=mDart(o);d.position.set((i-(n-1)/2)*.32,0,(i%2)*.05);d.rotation.z=i*.7;g.add(d)}g.rotation.set(-.2,Math.PI/2,.55);const w=new R3.Group();w.add(g);return w}
function mStand(){
  const s=new R3.Group();const Z=-.75,HUB=-12,FL=-17.3;
  rod(s,V(0,-.2,Z),V(0,-7,Z),.13,M.chrome);rod(s,V(0,-6.6,Z),V(0,HUB-.6,Z),.19,M.steelBk);
  const cl=mesh(new R3.CylinderGeometry(.27,.27,.55,24),M.steelBk);cl.position.set(0,-6.8,Z);s.add(cl);
  rod(s,V(0,-6.8,Z),V(.7,-6.8,Z+.25),.06,M.steelBk);const kn=mesh(new R3.SphereGeometry(.2,20,14),M.rubber);kn.position.set(.75,-6.8,Z+.27);s.add(kn);
  const hub=mesh(new R3.CylinderGeometry(.3,.3,.6,24),M.steelBk);hub.position.set(0,HUB,Z);s.add(hub);
  const pl=mesh(new R3.BoxGeometry(1.5,1.5,.12),M.steelBk);pl.position.set(0,0,-.44);s.add(pl);rod(s,V(0,0,-.44),V(0,-.4,Z),.12,M.steelBk);
  for(let i=0;i<3;i++){const a=Math.PI/2+i*Math.PI*2/3,fx=Math.cos(a)*4.2,fz=Z+Math.sin(a)*4.2;
    rod(s,V(0,HUB,Z),V(fx,FL+.15,fz),.1,M.steelBk);rod(s,V(0,HUB-2.6,Z),V(fx*.5,(HUB+FL)/2,Z+(fz-Z)*.5),.06,M.steelBk);
    const f=mesh(new R3.CylinderGeometry(.2,.24,.3,16),M.rubber);f.position.set(fx,FL+.15,fz);s.add(f)}
  return s;
}
function matTex(hex){return texCanvas(256,1024,(g,w,h)=>{g.fillStyle=hex;g.fillRect(0,0,w,h);g.globalAlpha=.08;for(let i=0;i<3000;i++){g.fillStyle=Math.random()<.5?'#000':'#fff';g.fillRect(Math.random()*w,Math.random()*h,2,2)}g.globalAlpha=1;
  g.strokeStyle='#ffffffcc';g.lineWidth=6;g.strokeRect(10,10,w-20,h-20);g.fillStyle='#fff';g.fillRect(14,h*.79,w-28,14);g.font='700 26px Archivo, Arial';g.textAlign='center';g.fillStyle='#ffffffaa';g.fillText('OUTERBULL',w/2,h*.88);
  for(let i=1;i<6;i++){g.fillRect(14,h*.79-i*32,30,4)}})}
// "Dart Mat" design, drawn in vector at high resolution so it stays sharp
function dartMatTex(){return texCanvas(512,4096,(g,w,h)=>{
  g.fillStyle='#0b0b0b';g.fillRect(0,0,w,h);
  g.strokeStyle='#e9e9e9';g.lineWidth=5;g.strokeRect(6,6,w-12,h-12);
  g.save();g.translate(w/2,250);g.transform(1,0,-.18,1,0,0);g.fillStyle='#f4f4f4';g.font='italic 900 96px Archivo, "Arial Black", Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('DART MAT',0,0);g.restore();
  const cx=w/2,cy=h*.42,R=w*.47;
  g.fillStyle='#f4f4f4';for(let i=0;i<40;i++){const a=i*Math.PI/20;g.save();g.translate(cx,cy);g.rotate(a);g.fillRect(-4,-R,8,i%2?R*.06:R*.1);g.restore()}
  g.lineWidth=6;g.strokeStyle='#f4f4f4';g.beginPath();g.arc(cx,cy,R*.86,0,7);g.stroke();
  for(let i=0;i<20;i++){const a0=(-99+i*18)*Math.PI/180,a1=a0+Math.PI/10;if(i%2)continue;
    [[.16,.5],[.58,.8]].forEach(([r0,r1])=>{g.fillStyle='#f4f4f4';g.beginPath();g.arc(cx,cy,R*r1,a0,a1);g.arc(cx,cy,R*r0,a1,a0,true);g.closePath();g.fill()})}
  g.lineWidth=5;[.5,.58,.8].forEach(r=>{g.beginPath();g.arc(cx,cy,R*r,0,7);g.stroke()});
  g.fillStyle='#f4f4f4';g.beginPath();g.arc(cx,cy,R*.1,0,7);g.fill();g.fillStyle='#0b0b0b';g.beginPath();g.arc(cx,cy,R*.045,0,7);g.fill();
  g.fillStyle='#f4f4f4';[.885,.915].forEach(y=>g.fillRect(16,h*y,w-32,14));
  g.font='600 26px Archivo, Arial, sans-serif';g.textAlign='left';g.fillText('7\'9¼"',24,h*.875);g.textAlign='right';g.fillText('237cm',w-24,h*.875);
  g.textAlign='left';g.fillText('8\'',24,h*.94);g.textAlign='right';g.fillText('244cm',w-24,h*.94);
})}
const MATIMG={},MATTX={};
function matTexFor(id){if(MATTX[id])return MATTX[id];let tx=null;
  if(id==='mat1'||!id)tx=dartMatTex();else if(MATIMG[id]){tx=new R3.CanvasTexture(MATIMG[id]);tx.encoding=R3.sRGBEncoding}
  if(tx){tx.anisotropy=8;MATTX[id]=tx}return tx||dartMatTex()}
function mMat(hex,len=30,w=6,url){if(url&&url.isTexture){const mats=[plastic(0x111111),plastic(0x111111),new R3.MeshStandardMaterial({map:url,roughness:.85}),plastic(0x111111),plastic(0x111111),plastic(0x111111)];const m=new R3.Mesh(new R3.BoxGeometry(w,.06,len),mats);m.receiveShadow=true;return m}let tx;if(url==='dartmat'){tx=dartMatTex();tx.anisotropy=16}else if(url){tx=new R3.TextureLoader().load(url);tx.encoding=R3.sRGBEncoding;tx.anisotropy=8}else tx=matTex(hex||'#1d1d1f');const mats=[plastic(0x111111),plastic(0x111111),new R3.MeshStandardMaterial({map:tx,roughness:.85}),plastic(0x111111),plastic(0x111111),plastic(0x111111)];const m=new R3.Mesh(new R3.BoxGeometry(w,.06,len),mats);m.receiveShadow=true;return m}
function mLed(){const g=new R3.Group();const arc=Math.PI*.78;
  const t1=mesh(new R3.TorusGeometry(3.25,.16,14,80,arc),M.steelBk);t1.rotation.z=(Math.PI-arc)/2;g.add(t1);
  const t2=new R3.Mesh(new R3.TorusGeometry(3.12,.07,10,80,arc),M.led);t2.rotation.z=(Math.PI-arc)/2;t2.position.z=-.06;g.add(t2);
  const c=mesh(new R3.BoxGeometry(.5,.6,.5),M.steelBk);c.position.set(0,3.3,-.1);g.add(c);
  g.position.z=1.1;g.rotation.x=-.25;g.userData.strip=t2;return g}
function mCase(w,h,d,hex,o={}){const g=new R3.Group();const m=rounded(w,h,d,Math.min(w,h)*.18,typeof hex==='number'||typeof hex==='string'?plastic(hex):hex);g.add(m);
  const seam=mesh(new R3.BoxGeometry(w*1.02,h*1.02,.02),o.seam||M.chrome);g.add(seam);
  if(o.clip){const t=mesh(new R3.TorusGeometry(.32,.05,10,30),M.chrome);t.position.set(w/2+.25,0,0);g.add(t)}
  return g}
function mFlights(n,cols,shaft){const g=new R3.Group();for(let i=0;i<n;i++){const c=cols[i%cols.length];const fm=flightMat(c[0],c[1],'');const f=new R3.Group();
  for(let k=0;k<2;k++){const m=mesh(fGeo,fm);m.rotation.y=k*Math.PI/2;f.add(m)}
  if(shaft){rod(f,V(0,-.36,0),V(0,.05,0),.02,M.shaft)}
  f.position.set((i-(n-1)/2)*.38,0,0);f.rotation.z=(i-(n-1)/2)*-.12;g.add(f)}return g}
function mShafts(n=6){const g=new R3.Group();for(let i=0;i<n;i++){rod(g,V((i-(n-1)/2)*.16,-.48,0),V((i-(n-1)/2)*.16,.48,0),.045,M.alu);const tip=mesh(new R3.CylinderGeometry(.03,.03,.1,10),M.chrome);tip.position.set((i-(n-1)/2)*.16,-.53,0);g.add(tip)}g.rotation.z=.5;return g}
function mTips(mat){const g=new R3.Group();for(let i=0;i<3;i++){const t=new R3.Group();const n=mesh(new R3.CylinderGeometry(.014,.004,.34,10),mat);n.position.y=.17;t.add(n);const th=mesh(new R3.CylinderGeometry(.022,.022,.1,10),M.steel);th.position.y=-.05;t.add(th);t.position.x=(i-1)*.14;g.add(t)}g.rotation.z=.5;return g}
function mStone(){const g=new R3.Group();const s=rounded(1.1,.36,.22,.12,M.stone);g.add(s);g.rotation.set(-.6,.3,.2);return g}
function mOrings(tool){const g=new R3.Group();const cols=[0x111111,0xb8141c,0x2a2a2a,0x1546c4];for(let i=0;i<9;i++){const t=mesh(new R3.TorusGeometry(.06,.018,8,20),plastic(cols[i%4]));t.position.set((i%3-1)*.16,Math.floor(i/3)*.16-.16,(i%2)*.03);t.rotation.x=.4;g.add(t)}
  if(tool){const c=mesh(new R3.CylinderGeometry(.03,.06,.5,14),M.alu);c.position.set(.42,0,0);c.rotation.z=.4;g.add(c)}return g}
function mScore(){const g=new R3.Group();const b=rounded(2.4,1.1,.5,.2,plastic(0x161618));g.add(b);
  const tx=texCanvas(512,160,(c,w,h)=>{c.fillStyle='#0b0b0b';c.fillRect(0,0,w,h);c.fillStyle='#f2ecdf';c.font='800 96px Archivo, Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('501',w*.27,h/2);c.fillStyle='#e3262f';c.fillText('180',w*.73,h/2)});
  const p=new R3.Mesh(new R3.PlaneGeometry(2,.62),new R3.MeshStandardMaterial({map:tx,roughness:.4}));p.position.z=.31;g.add(p);g.rotation.x=-.25;return g}
function mKey(fin,text){const g=new R3.Group();const met=fin==='gold'?M.gold:M.chrome;
  const disc=mesh(new R3.CylinderGeometry(.7,.7,.06,48),met);disc.rotation.x=Math.PI/2;g.add(disc);
  const face=new R3.Mesh(new R3.CircleGeometry(.6,48),M.board);face.position.z=.032;g.add(face);
  const lp=mesh(new R3.TorusGeometry(.38,.035,10,32),met);lp.position.set(0,1.12,0);g.add(lp);
  const lk=mesh(new R3.TorusGeometry(.1,.03,8,20),met);lk.position.set(0,.76,0);lk.rotation.y=Math.PI/2;g.add(lk);
  if(text!==undefined){const tx=texCanvas(512,112,(c,w,h)=>{const gr=c.createLinearGradient(0,0,w,h);gr.addColorStop(0,fin==='gold'?'#f1d38a':'#f2f4f6');gr.addColorStop(1,fin==='gold'?'#a87d2a':'#8e949b');c.fillStyle=gr;c.fillRect(0,0,w,h);c.fillStyle='#141416';let fs=78;c.font=`900 ${fs}px Archivo, Arial`;while(c.measureText(text).width>w-30&&fs>20){fs-=4;c.font=`900 ${fs}px Archivo, Arial`}c.textAlign='center';c.textBaseline='middle';c.fillText(text,w/2,h/2+4)});
    const bnr=mesh(new R3.BoxGeometry(2,.44,.05),met);bnr.position.set(0,-.74,0);g.add(bnr);const tp=new R3.Mesh(new R3.PlaneGeometry(1.96,.42),new R3.MeshStandardMaterial({map:tx,metalness:.5,roughness:.35}));tp.position.set(0,-.74,.027);g.add(tp)}
  g.rotation.set(-.15,.35,-.12);return g}
function mWallkit(){const g=new R3.Group();const s=new R3.Shape();s.moveTo(-.6,0);s.lineTo(-.6,.9);s.lineTo(-.45,.9);s.lineTo(-.45,.15);s.lineTo(.45,.15);s.lineTo(.45,.9);s.lineTo(.6,.9);s.lineTo(.6,0);s.closePath();
  const u=mesh(new R3.ExtrudeGeometry(s,{depth:.12,bevelEnabled:false}),M.chrome);u.position.y=-.4;g.add(u);
  const sc=new R3.Group();sc.add(mesh(new R3.CylinderGeometry(.06,.06,.9,14),M.chrome));const hd=mesh(new R3.CylinderGeometry(.16,.16,.08,20),M.chrome);hd.position.y=.45;sc.add(hd);const pt=mesh(new R3.ConeGeometry(.06,.18,14),M.chrome);pt.position.y=-.54;pt.rotation.x=Math.PI;sc.add(pt);sc.position.set(1.1,0,0);sc.rotation.z=.4;g.add(sc);
  g.rotation.set(-.4,.4,0);return g}
function mPlate(){const g=new R3.Group();const bar=(w,h,x,y)=>{const m=mesh(new R3.BoxGeometry(w,h,.18),M.steelBk);m.position.set(x,y,0);g.add(m)};
  bar(5,.35,0,2.3);bar(5,.35,0,-2.3);bar(.35,5,2.3,0);bar(.35,5,-2.3,0);bar(.3,4.6,0,0);bar(4.6,.3,0,0);
  const rb=mesh(new R3.BoxGeometry(5.1,5.1,.08),M.rubber);rb.position.z=-.13;g.add(rb);return g}
function boardSet(hex,{darts=false,led=false,dp=null}={}){const g=new R3.Group();g.add(mBoard());g.add(mRing(hex));
  if(darts){[[.05,.08],[.0,1.03],[-.5,.4]].forEach(([x,y],i)=>{const d=mDart(dp||DARTS.board);d.position.set(x,y,-.12);d.rotation.set(.25,-.2+i*.2,i);g.add(d)})}
  if(led)g.add(mLed());return g}

const BUILD={
 all:(o,x)=>{const c=cfgParse(x)||[];const mid=(c.find(k=>k.id==='mat')||{}).o||'mat1';const dk=c.find(k=>DARTS[k.id]);const g=new R3.Group();const s=boardSet(o,{darts:true,dp:dk?DARTS[dk.id]:DARTS.d22});s.add(mStand());g.add(s);const m=mMat(null,20,4.4,matTexFor(mid));m.rotation.y=-.62;m.position.set(3.2,-17.3,8.4);g.add(m);return g},
 start:o=>{const g=boardSet(o,{darts:true});return g},
 standset:o=>{const g=boardSet(o);g.add(mStand());return g},
 lightset:o=>boardSet(o,{led:true}),
 wallset:o=>{const g=new R3.Group();const p=mPlate();p.position.set(4.8,-.4,-.7);p.rotation.y=-.5;g.add(p);g.add(boardSet(o));return g},
 player:o=>{const g=new R3.Group();const d=mDarts3(DARTS.d24);d.position.set(-.2,.25,0);g.add(d);const c=mCase(1.9,.62,.32,(P('pocket').opt.find(x=>x.id===o)||P('pocket').opt[1]).hex,{clip:true});c.position.set(.2,-.62,-.2);c.rotation.set(-.3,.2,.1);g.add(c);const f=mFlights(3,[['#e3262f','#f2ecdf'],['#151515','#e3262f'],['#1546c4','#f2ecdf']],true);f.position.set(1.4,.55,-.3);f.scale.setScalar(.9);g.add(f);const s=mStone();s.position.set(-1.25,-.65,0);s.scale.setScalar(.7);g.add(s);return g},
 refill:()=>{const g=new R3.Group();const f=mFlights(6,[['#e3262f','#f2ecdf'],['#1546c4','#f2ecdf'],['#f2c418','#111'],['#151515','#e3262f'],['#1f8a4c','#fff'],['#ffffff','#e3262f']]);f.position.y=.35;g.add(f);const s=mShafts();s.position.set(-.3,-.55,0);g.add(s);const st=mStone();st.position.set(1.1,-.6,0);st.scale.setScalar(.7);g.add(st);const o=mOrings(true);o.position.set(-1.3,-.6,0);g.add(o);return g},
 board:()=>{const g=new R3.Group();g.add(mBoard());[[.05,.08],[.0,1.03],[-.5,.4]].forEach(([x,y],i)=>{const d=mDart(DARTS.board);d.position.set(x,y,-.12);d.rotation.set(.25,-.2+i*.2,i);g.add(d)});return g},
 ring:o=>boardSet(o),
 stand:()=>{const g=new R3.Group();g.add(mBoard());g.add(mStand());return g},
 plate:()=>{const g=mPlate();g.rotation.set(-.1,.45,0);return g},
 wallkit:()=>mWallkit(),
 pegasus:()=>{const g=new R3.Group();const d=mDarts3(DARTS.pegasus);g.add(d);const c=mCase(2.6,1.3,.36,0x0d0d0e,{seam:M.gold});c.position.set(.2,-.2,-.7);c.rotation.set(-.35,.15,0);g.add(c);return g},
 set6:()=>{const g=new R3.Group();const c=mCase(2.9,1.6,.3,0x141416);c.rotation.x=-.9;c.position.y=-.2;g.add(c);const d=mDarts3(DARTS.set6,6);d.position.set(0,.15,.25);g.add(d);const s=mStone();s.position.set(1.4,-.75,.4);s.scale.setScalar(.6);g.add(s);return g},
 cyee90:o=>{const f=(P('cyee90').opt.find(x=>x.id===o)||P('cyee90').opt[0]).hex;return mDarts3({barrel:M.tung,f1:f,f2:'#111',logo:''})},
 d20:()=>mDarts3(DARTS.d20),d22:()=>mDarts3(DARTS.d22),d24:()=>mDarts3(DARTS.d24),d26:()=>mDarts3(DARTS.d26),d25:()=>mDarts3(DARTS.d25),
 mat:o=>{const m=mMat((P('mat').opt.find(x=>x.id===o)||P('mat').opt[0]).hex,16);const g=new R3.Group();g.add(m);g.rotation.set(.55,-.6,0);return g},
 keyperso:(o,x)=>mKey(o||'silver',(x||'ALEX').toUpperCase().slice(0,24)),key:()=>mKey('silver'),
 hardcase:()=>{const g=mCase(2.4,1.5,.55,0x111113);g.rotation.set(-.4,.3,0);return g},
 box:()=>{const g=new R3.Group();const c=mCase(2.2,.9,.36,0x2a2a2d);c.rotation.set(-.5,.25,0);g.add(c);return g},
 pocket:o=>{const g=mCase(1.9,.62,.32,(P('pocket').opt.find(x=>x.id===o)||P('pocket').opt[0]).hex,{clip:true});g.rotation.set(-.35,.3,.15);return g},
 flights60:()=>mFlights(7,[['#e3262f','#f2ecdf'],['#1546c4','#f2ecdf'],['#f2c418','#111'],['#151515','#e3262f'],['#1f8a4c','#fff'],['#ffffff','#e3262f'],['#7a2bbf','#fff']]),
 flights:()=>mFlights(6,[['#151515','#e3262f'],['#e3262f','#151515']],true),
 shafts:()=>mShafts(),tips:()=>mTips(M.steel),tipsti:()=>mTips(M.gold),stone:()=>mStone(),orings:()=>mOrings(false),oringskit:()=>mOrings(true),score:()=>mScore(),
 led:()=>boardSet(null,{led:true}),
};
const ZOOM={all:.92};const DIRS={mat:[0,.2,1],all:[.22,.26,1],stand:[.6,.15,1],standset:[.6,.15,1]};
function envFor(r){const pm=new R3.PMREMGenerator(r);const es=new R3.Scene();es.add(new R3.Mesh(new R3.BoxGeometry(30,30,30),new R3.MeshBasicMaterial({color:0x0b0b0c,side:R3.BackSide})));
  const pane=(w,h,x,y,z,c)=>{const m=new R3.Mesh(new R3.PlaneGeometry(w,h),new R3.MeshBasicMaterial({color:c,side:R3.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)};
  pane(10,4,-6,8,6,0xffffff);pane(6,6,9,2,-4,0xffd9c0);pane(4,10,-10,0,-2,0x8899aa);const tx=pm.fromScene(es,.03).texture;pm.dispose();return tx}

/* thumbnail renderer */
const TC=document.createElement('canvas');TC.width=TC.height=560;
const TR=new R3.WebGLRenderer({canvas:TC,antialias:true,alpha:true,preserveDrawingBuffer:true});
TR.outputEncoding=R3.sRGBEncoding;TR.toneMapping=R3.ACESFilmicToneMapping;TR.toneMappingExposure=1.1;TR.setClearColor(0,0);
const TS=new R3.Scene();TS.environment=envFor(TR);
TS.add(new R3.HemisphereLight(0xffffff,0x202020,.6));const tk=new R3.DirectionalLight(0xfff1e0,1.7);tk.position.set(-4,6,8);TS.add(tk);const trm=new R3.DirectionalLight(0xff6a55,.9);trm.position.set(6,-2,-3);TS.add(trm);const tf=new R3.DirectionalLight(0x9fb4ff,.35);tf.position.set(-6,-4,4);TS.add(tf);
const TCam=new R3.PerspectiveCamera(30,1,.01,400);
const cache={};
function renderThumb(model,o,x,big){
  const k=(big?'B|':'')+model+'|'+(o||'')+(x?'|'+x:'');if(cache[k])return cache[k];
  const b=BUILD[model];if(!b)return null;
  const obj=b(o,x);TS.add(obj);
  const box=new R3.Box3().setFromObject(obj),sp=box.getBoundingSphere(new R3.Sphere());
  const dir=V(...(DIRS[model]||[.35,.22,1])).normalize();
  const dist=sp.radius/Math.sin(R3.MathUtils.degToRad(15))*(big?.83:.9)*(ZOOM[model]||1)*(big&&model==='all'?1.15:1);
  const tg=sp.center.clone();if(model==='all')tg.y-=sp.radius*(big?.12:.04);TCam.position.copy(tg).addScaledVector(dir,dist);TCam.lookAt(tg);TCam.near=dist/50;TCam.far=dist*4;TCam.updateProjectionMatrix();
  const asp=(big&&model==='all')?.6:1;TCam.aspect=asp;TCam.updateProjectionMatrix();
  if(big)TR.setSize(1100,Math.round(1100/asp),false);
  TR.render(TS,TCam);TCam.aspect=1;TCam.updateProjectionMatrix();
  let u;try{u=TC.toDataURL('image/webp',.88);if(!u.startsWith('data:image/webp'))u=TC.toDataURL('image/png')}catch(e){u=null}
  TS.remove(obj);if(big)TR.setSize(560,560,false);
  cache[k]=u;return u;
}
thumb=(model,o)=>cache[model+'|'+(o||'')]||null;
['mat2','mat3','mat4','mat5'].forEach(id=>{const im=new Image();im.onload=()=>{MATIMG[id]=im;Object.keys(cache).forEach(k=>{if(k.includes('mat.'+id))delete cache[k]});if(cur&&pcfg)buildGal()};im.src='img/tex-'+id+'.webp'});
function genThumbs(){
  const jobs=[];LIVE.forEach(p=>jobs.push([p.model,p.opt?p.opt[0].id:null]));
  let i=0;const step=()=>{const t0=performance.now();while(i<jobs.length&&performance.now()-t0<24){renderThumb(...jobs[i]);i++}
    if(i<jobs.length)requestAnimationFrame(step);else{thumb=(m,o,x)=>renderThumb(m,o,x);thumbBig=(m,o,x)=>renderThumb(m,o,x,true);renderAll()}};
  requestAnimationFrame(step);
}

/* ---------- main scene ---------- */
const cv=$('#gl');
const R=new R3.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=R3.sRGBEncoding;R.toneMapping=R3.ACESFilmicToneMapping;R.toneMappingExposure=1.25;
R.shadowMap.enabled=true;R.shadowMap.type=R3.PCFSoftShadowMap;
boardTex.anisotropy=R.capabilities.getMaxAnisotropy();boardTex.needsUpdate=true;
const S=new R3.Scene();S.background=new R3.Color(0x0c0c0d);S.fog=new R3.Fog(0x0c0c0d,40,110);S.environment=envFor(R);
const cam=new R3.PerspectiveCamera(40,1,.05,300);S.add(cam);
/* pub / living-room corner around the board: brick wall, wood panelling, plank floor, sconces, chalk scoreboard, neon, bar shelf */
const cnv=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c};
const rnd=(a,b)=>a+Math.random()*(b-a);
const brickC=cnv(1024,1024,(g,w,h)=>{g.fillStyle='#2a221e';g.fillRect(0,0,w,h);const bw=110,bh=40;
  for(let r=0;r<h/bh;r++)for(let c=-1;c<w/bw+1;c++){const x=c*bw+(r%2?bw/2:0),y=r*bh;const l=rnd(.82,1.1),hue=rnd(-6,6);
    g.fillStyle=`hsl(${14+hue},${rnd(26,38)}%,${20*l}%)`;g.fillRect(x+4,y+4,bw-8,bh-8);
    for(let i=0;i<60;i++){g.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'255,220,190'},${rnd(.03,.09)})`;g.fillRect(x+rnd(4,bw-10),y+rnd(4,bh-10),rnd(2,14),rnd(2,6))}}
  });
const brickB=cnv(512,512,(g,w,h)=>{g.drawImage(brickC,0,0,w,h);const d=g.getImageData(0,0,w,h);for(let i=0;i<d.data.length;i+=4){const v=d.data[i]>40?255:0;d.data[i]=d.data[i+1]=d.data[i+2]=v}g.putImageData(d,0,0)});
try{document.documentElement.style.setProperty('--brick',`url(${brickC.toDataURL('image/jpeg',.82)})`)}catch(e){}
const tx=(c,rx,ry,col=true)=>{const t=new R3.CanvasTexture(c);t.wrapS=t.wrapT=R3.RepeatWrapping;t.repeat.set(rx,ry);if(col)t.encoding=R3.sRGBEncoding;t.anisotropy=8;return t};
const bm=new R3.MeshStandardMaterial({map:tx(brickC,7,3),bumpMap:tx(brickB,7,3,false),bumpScale:.08,roughness:.92,color:0x8a776c});
const wallB=new R3.Mesh(new R3.PlaneGeometry(140,62),bm);wallB.position.set(0,41,-3.4);wallB.receiveShadow=true;S.add(wallB);
// wood: panelling and floor planks
const woodC=(dark)=>cnv(1024,1024,(g,w,h)=>{const n=8,pw=w/n;for(let i=0;i<n;i++){const l=rnd(.85,1.12);g.fillStyle=dark?`hsl(22,38%,${12*l}%)`:`hsl(26,40%,${23*l}%)`;g.fillRect(i*pw,0,pw,h);
    for(let k=0;k<(dark?25:70);k++){g.strokeStyle=`rgba(${Math.random()<.6?'20,8,2':'255,210,160'},${dark?rnd(.02,.05):rnd(.04,.12)})`;g.lineWidth=rnd(.6,2.2);g.beginPath();const x=i*pw+rnd(2,pw-2);g.moveTo(x,0);g.bezierCurveTo(x+rnd(-6,6),h*.3,x+rnd(-6,6),h*.7,x+rnd(-4,4),h);g.stroke()}
    g.fillStyle='rgba(0,0,0,.55)';g.fillRect(i*pw,0,3,h);if(!dark){const j=rnd(0,h);g.fillRect(i*pw,j,pw,3)}}});
const panel=new R3.Mesh(new R3.PlaneGeometry(140,10),new R3.MeshStandardMaterial({map:tx(woodC(true),18,1),roughness:.5,metalness:.05,color:0xaaaaaa}));panel.position.set(0,5,-3.35);panel.receiveShadow=true;S.add(panel);
const rail=mesh(new R3.BoxGeometry(140,.5,.5),new R3.MeshStandardMaterial({color:0x2a1810,roughness:.45}));rail.position.set(0,10.1,-3.1);S.add(rail);
const flM=new R3.MeshStandardMaterial({map:tx(woodC(false),9,9),roughness:.42,metalness:.05,color:0x9c8274});flM.map.rotation=Math.PI/2;
const floorW=new R3.Mesh(new R3.PlaneGeometry(140,140),flM);floorW.rotation.x=-Math.PI/2;floorW.position.set(0,0,60);floorW.receiveShadow=true;S.add(floorW);
// wall sconces (warm pools of light on the bricks)
[-8.5].forEach(x=>{const g=new R3.Group();const b=mesh(new R3.CylinderGeometry(.35,.35,.2,20),M.brass);b.rotation.x=Math.PI/2;g.add(b);
  const arm=mesh(new R3.CylinderGeometry(.08,.08,1.4,10),M.brass);arm.rotation.x=Math.PI/2;arm.position.z=.7;g.add(arm);
  const sh=mesh(new R3.CylinderGeometry(.55,.85,1.1,24,1,true),new R3.MeshStandardMaterial({color:0x1a120c,roughness:.6,side:R3.DoubleSide}));sh.position.set(0,.3,1.4);g.add(sh);
  const bulb=new R3.Mesh(new R3.SphereGeometry(.3,16,12),new R3.MeshStandardMaterial({color:0xffd9a0,emissive:0xffb060,emissiveIntensity:3}));bulb.position.set(0,.1,1.4);g.add(bulb);
  const L=new R3.PointLight(0xffa45a,1.8,24,1.6);L.position.set(0,-.2,1.6);g.add(L);
  g.position.set(x,23,-3.3);S.add(g)});
// chalk scoreboard
{const c=cnv(640,800,(g,w,h)=>{g.fillStyle='#202624';g.fillRect(0,0,w,h);
  // old erased chalk haze
  g.filter='blur(18px)';for(let i=0;i<14;i++){g.fillStyle=`rgba(230,235,225,${rnd(.03,.07)})`;g.beginPath();g.ellipse(rnd(0,w),rnd(0,h),rnd(40,140),rnd(15,50),rnd(0,3),0,7);g.fill()}g.filter='none';
  // chalk layer: drawn on its own canvas, then made grainy
  const L=cnv(w,h,(k)=>{k.fillStyle=k.strokeStyle='#eeeee6';k.lineCap='round';
    const word=(t,x,y,sz)=>{k.font=`700 ${sz}px "Archivo", Arial`;const ws=[...t].map(ch=>k.measureText(ch).width);let cx=x-ws.reduce((a,b)=>a+b,0)/2;[...t].forEach((ch,i)=>{k.save();k.translate(cx+ws[i]/2,y+rnd(-2,2));k.rotate(rnd(-.06,.06));k.textAlign='center';k.textBaseline='middle';k.fillText(ch,0,0);k.restore();cx+=ws[i]+rnd(-1,2)})};
    const line=(x0,y0,x1,y1,lw)=>{k.lineWidth=lw;k.beginPath();k.moveTo(x0,y0);const n=6;for(let i=1;i<=n;i++)k.lineTo(x0+(x1-x0)*i/n+rnd(-1.5,1.5),y0+(y1-y0)*i/n+rnd(-1.5,1.5));k.stroke()};
    const cl=w*.28,cr=w*.72,y0=190,dy=104;
    word('HOME',cl,92,58);word('AWAY',cr,92,58);line(48,138,w-48,136,5);line(w/2,150,w/2+3,h-50,5);
    const H=['501','441','360','281','221'],A=['501','461','385','305','245'];
    H.forEach((t,i)=>{word(t,cl,y0+i*dy,56);if(i<H.length-1)line(cl-62,y0+i*dy+rnd(-3,3),cl+62,y0+i*dy+rnd(-3,3),4)});
    A.forEach((t,i)=>{word(t,cr,y0+i*dy,56);if(i<A.length-1)line(cr-62,y0+i*dy+rnd(-3,3),cr+62,y0+i*dy+rnd(-3,3),4)})});
  const k=L.getContext('2d');const d=k.getImageData(0,0,w,h);for(let i=3;i<d.data.length;i+=4){if(d.data[i]){const r=Math.random();d.data[i]=r<.22?0:d.data[i]*(r<.5?.55:.92)}}k.putImageData(d,0,0);
  g.globalAlpha=.9;g.drawImage(L,0,0);g.filter='blur(1.2px)';g.globalAlpha=.35;g.drawImage(L,0,0);g.filter='none';g.globalAlpha=1;
  // chalk dust along the bottom ledge
  for(let i=0;i<500;i++){g.fillStyle=`rgba(240,240,230,${rnd(.04,.16)})`;g.fillRect(rnd(0,w),h-rnd(0,40),rnd(1,3),rnd(1,3))}});
 const fr=mesh(new R3.BoxGeometry(7.4,9.2,.4),new R3.MeshStandardMaterial({color:0x2a1a10,roughness:.5}));fr.position.set(15.9,15.8,-3.1);S.add(fr);
 const bd=new R3.Mesh(new R3.PlaneGeometry(6.6,8.4),new R3.MeshStandardMaterial({map:tx(c,1,1),roughness:.95}));bd.position.set(15.9,15.8,-2.88);S.add(bd)}
// big OUTERBULL neon: white tubes with a red halo
{const c=cnv(2048,360,(g,w,h)=>{g.clearRect(0,0,w,h);g.font='900 230px "Archivo", "Arial Black", Arial';g.textAlign='center';g.textBaseline='middle';const T='OUTERBULL';
  g.shadowColor='#ff1e32';for(const b of [90,50,24]){g.shadowBlur=b;g.strokeStyle='#ff2b3e';g.lineWidth=14;g.strokeText(T,w/2,h/2)}
  g.shadowBlur=10;g.shadowColor='#ff6070';g.lineWidth=7;g.strokeStyle='#ffe4e7';g.strokeText(T,w/2,h/2)});
 const n=new R3.Mesh(new R3.PlaneGeometry(16,2.8),new R3.MeshBasicMaterial({map:tx(c,1,1),transparent:true,depthWrite:false,toneMapped:false}));n.position.set(12.6,21.9,-3.2);S.add(n);
 const nl=new R3.PointLight(0xff3040,2.2,30,1.5);nl.position.set(12.6,21.9,-.5);S.add(nl)}
// bar shelf with bottles, softly back-lit
{const g=new R3.Group();const wood=new R3.MeshStandardMaterial({color:0x2a1a10,roughness:.5});
  [0,5].forEach(y=>{const s=mesh(new R3.BoxGeometry(16,.4,2.2),wood);s.position.set(0,y,0);g.add(s)});
  const glow=new R3.Mesh(new R3.PlaneGeometry(16,10),new R3.MeshBasicMaterial({color:0xffa050,transparent:true,opacity:.18,toneMapped:false}));glow.position.set(0,3.5,-1);g.add(glow);
  const glassC=[0x6b3a12,0x2e5a2a,0x9a6a2a,0x3a1a10,0xc9b28a,0x1a3a5a];
  [0,5].forEach(y=>{for(let i=0;i<11;i++){const h=rnd(2.6,3.8),r=rnd(.35,.5);const m=new R3.MeshPhysicalMaterial({color:glassC[(i*7+y)%6],roughness:.08,metalness:0,transmission:0,transparent:true,opacity:.85,clearcoat:1});
    const b=mesh(new R3.CylinderGeometry(r,r,h,18),m);b.position.set(-7+i*1.4+rnd(-.2,.2),y+.2+h/2,rnd(-.3,.3));g.add(b);const nk=mesh(new R3.CylinderGeometry(.13,r*.6,1,12),m);nk.position.set(b.position.x,y+.2+h+.5,b.position.z);g.add(nk)}});
  g.position.set(30,12,-2.1);S.add(g)}
S.background=new R3.Color(0x120c0a);S.fog=new R3.Fog(0x120c0a,45,120);
S.add(new R3.HemisphereLight(0xfff3e0,0x080808,.45));
const key=new R3.SpotLight(0xfff1e0,2.1,140,.5,.8,1);key.position.set(-14,40,34);key.target.position.set(0,12,4);S.add(key.target);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.0004;key.shadow.radius=5;S.add(key);
const rim=new R3.DirectionalLight(0xff6a55,.6);rim.position.set(14,8,4);S.add(rim);
const fill=new R3.DirectionalLight(0x9fb4ff,.22);fill.position.set(-10,4,10);S.add(fill);
const BY=17.3;
const rig=new R3.Group();rig.position.y=BY;S.add(rig);
rig.add(mBoard());const ringG=mRing('#1c1c1f');rig.add(ringG);const standG=mStand();rig.add(standG);
const led=mLed();rig.add(led);const ledLight=new R3.SpotLight(0xfff4e0,0,14,.9,.6,1);ledLight.position.set(0,2.6,2.2);ledLight.target.position.set(0,0,0);rig.add(ledLight);rig.add(ledLight.target);
const mat=mMat('#1d1d1f',30,4.6,'dartmat');const matPivot=new R3.Group();matPivot.position.set(0,.03,1);S.add(matPivot);mat.position.set(0,0,15);matPivot.add(mat);
// sit the mat on the parquet: soft felt surface, rubber edge and a contact shadow on the floor
{const top=mat.material[2];top.roughness=.95;top.color=new R3.Color(0xcfcfcf);const fb=new R3.CanvasTexture(noiseCanvas(256,128,120));fb.wrapS=fb.wrapT=R3.RepeatWrapping;fb.repeat.set(6,40);top.bumpMap=fb;top.bumpScale=.006;
 const edge=new R3.MeshStandardMaterial({color:0x0a0a0a,roughness:.8});for(const i of [0,1,3,4,5])mat.material[i]=edge;
 const sc=cnv(128,512,(g,w,h)=>{g.filter='blur(10px)';g.fillStyle='rgba(0,0,0,.85)';g.fillRect(22,22,w-44,h-44)});
 const sh=new R3.Mesh(new R3.PlaneGeometry(6.4,33),new R3.MeshBasicMaterial({map:new R3.CanvasTexture(sc),transparent:true,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.set(0,-.018,15);matPivot.add(sh)}
const DT=[[.04,.06,.3,-.25],[.02,1.03,.25,.3],[-.6,.45,.32,-.1]];
const SKULL={barrel:M.black,shaft:M.redm,f1:'#b3121a',f2:'#2a0608',logo:''};
const darts=DT.map(()=>{const d=mDart(SKULL);rig.add(d);return d});
const pov=mDart();pov.position.set(.1,-.16,-1.7);pov.rotation.set(-.06,.05,0);cam.add(pov);
// exploded view: every part flies apart, then snaps back together
const XP=[];const addXP=(o,off,rot)=>XP.push({o,p:o.position.clone(),r:o.rotation.clone(),off,rot,ph:XP.length*1.37});
addXP(rig.children[0],V(-.8,.4,3.6),V(-.1,.4,0));
standG.children.forEach((c,i)=>{const b=new R3.Box3().setFromObject(c).getCenter(V(0,0,0));const cx=b.x,cy=b.y-BY,cz=b.z+.75;
  addXP(c,V(cx*.9+(i%2?.6:-.6),1.2+(cy+17.3)*.14,cz*.9+1.6+(i%3)*.5),V((i%2?1:-1)*.25,(i%3-1)*.3,(i%2?-1:1)*.2))});
addXP(led,V(0,4.2,2.2),V(.6,0,0));
addXP(matPivot,V(0,3.2,3),V(.18,0,0));
const XD=darts.map((d,j)=>({off:V((j-1)*2.6,1.5+j*.8,7+j),rot:V(.4,-.5,j*1.3)}));
const expAt=p=>sm(rng(p,.885,.95));
const segPose=segGeo.map((s,i)=>({dir:V(Math.cos(s.mid),Math.sin(s.mid),0),rx:(i%2?1:-1)*(.35+i*.08),ry:(i<2?1:-1)*(.45-i*.06),rz:(i-1.5)*.35,z:1.4+i*.3}));

let W=1,H=1;
function resize(){W=innerWidth;H=innerHeight;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
addEventListener('resize',resize);resize();
const wide=()=>W>760;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const rng=(p,a,b)=>cl((p-a)/(b-a));
const sm=x=>x*x*x*(x*(x*6-15)+10);
const bump=(p,a,b,c,d)=>sm(rng(p,a,b))-sm(rng(p,c,d));
// camera keyframes: [p, pos, target]
const KEYS=[
 [0,  [9,12,31],[0,10.4,1]],
 [.13,[2.8,18,8.5],[0,17.3,0]],
 [.27,[1.8,18.2,10],[0,17.3,0]],
 [.41,[-6.5,19.5,11.5],[0,17.3,0]],
 [.55,[10,7.5,15],[0,8.5,0]],
 [.69,[8,5.5,38],[0,.5,13]],
 [.83,[-7,21,13],[0,17.8,0]],
 [.95,[10,12,32],[0,10.4,1]],
 [1,  [10,12,32],[0,10.4,1]]];
// portrait screens: stand and final shots framed higher and wider so the whole setup stays visible above the caption
const KEYS_N=KEYS.map(k=>k.slice());KEYS_N[4]=[.55,[12,14,31],[0,12.8,0]];KEYS_N[7]=[.95,[8,13,26],[0,12.5,1]];KEYS_N[8]=[1,[8,13,26],[0,12.5,1]];
const cp=V(0,0,0),ct=V(0,0,0),tmpA=V(0,0,0),tmpB=V(0,0,0);
function camAt(p){
  const K=wide()?KEYS:KEYS_N;let i=0;while(i<K.length-2&&p>K[i+1][0])i++;
  const [p0,a0,t0]=K[i],[p1,a1,t1]=K[i+1];const k=sm(rng(p,p0,p1));
  cp.set(...a0).lerp(tmpA.set(...a1),k);ct.set(...t0).lerp(tmpB.set(...t1),k);
  // keep the whole setup in frame on narrow screens
  if(!wide()){const f=1+(1/Math.max(.42,W/H)-1)*.85;cp.sub(ct).multiplyScalar(f).add(ct)}
}
function poseStory(p,time){
  camAt(p);{const e=expAt(p);if(e>0){ct.y-=1.5*e;cp.sub(ct).multiplyScalar(1+.75*e).add(ct)}}cam.position.copy(cp);cam.lookAt(ct);
  if(wide())cam.setViewOffset(W,H,-W*.18,0,W,H);else cam.setViewOffset(W,H,0,H*.13,W,H);
  // build-up, one piece per step: board, darts, ring, stand, mat, light. Exploded view at the very end.
  const E=expAt(p),A=(a,b)=>sm(rng(p,a,b));
  ringG.visible=p>.35;
  ringG.userData.segs.forEach((m,i)=>{const s=segPose[i],a=1-A(.37+i*.02,.43+i*.015),f=Math.max(a,E*1.25),far=a>E*1.25?3.2:1;
    const bob=reduce?0:Math.sin(time*1.2+i*1.7)*.1*f;
    m.position.set(s.dir.x*1.6*f*far,s.dir.y*1.6*f*far+bob,s.z*f*far);m.rotation.set(s.rx*f,s.ry*f,s.rz*f)});
  standG.visible=p>.47;led.visible=p>.76;matPivot.visible=p>.615;
  matPivot.scale.z=Math.max(.02,A(.63,.72));
  darts.forEach((d,j)=>{const k=rng(p,.22+j*.03,.27+j*.03);const q=1-(1-k)**3;const e2=1-q;
    d.visible=k>0;const [x,y,tx,ty]=DT[j];d.position.set(x+e2*(-1.2+j),y+e2,-.12+e2*12);d.rotation.set(tx+e2*.3,ty-e2*.2,j*.9+e2*5)});
  XP.forEach((x,i)=>{let a=0,far=1;
    if(x.o.parent===standG){a=1-A(.48+(i%7)*.006,.57+(i%7)*.006);far=3}
    else if(x.o===led){a=1-A(.77,.82);far=2}
    const f=Math.max(a,E),ff=a>E?far:1;const bob=reduce?0:Math.sin(time*1.1+x.ph)*.12*f;
    x.o.position.set(x.p.x+x.off.x*f*ff,x.p.y+x.off.y*f*ff+bob,x.p.z+x.off.z*f*ff);
    x.o.rotation.set(x.r.x+x.rot.x*f,x.r.y+x.rot.y*f,x.r.z+x.rot.z*f)});
  if(E>0)darts.forEach((d,j)=>{const o=XD[j];d.position.addScaledVector(o.off,E);d.rotation.x+=o.rot.x*E;d.rotation.y+=o.rot.y*E;d.rotation.z+=o.rot.z*E});
  // led: off then on
  const on=A(.82,.86);
  M.led.emissiveIntensity=.05+on*2.2;ledLight.intensity=on*1.4;
}
const IN={k:0,shake:0};
function poseIntro(time){
  cam.clearViewOffset();const k=IN.k,ease=k*k*k,w=1-k;
  cam.fov=40+ease*28;cam.updateProjectionMatrix();
  const sx=(Math.random()-.5)*IN.shake,sy=(Math.random()-.5)*IN.shake;
  cam.position.set(Math.sin(time*2.2)*.35*w+sx,BY+.25*w+Math.cos(time*1.7)*.2*w+sy,24-23.4*ease);
  cam.lookAt(0,BY,0);cam.rotateZ(k*1.4);
  ringG.visible=false;led.visible=false;darts.forEach(d=>d.visible=false);pov.visible=false;
}
let last=0,sp=0,fa=.016,fc=0;
function loop(ms){
  requestAnimationFrame(loop);const time=ms/1000;const dt=Math.min(.1,(ms-last)/1000);last=ms;
  if(mode==='intro')poseIntro(time);
  else{sp+=(storyP-sp)*(1-Math.exp(-dt*7));if($('#gl').style.opacity==='0')return;poseStory(sp,time);
    if(dt>0){fa=fa*.95+dt*.05;fc++;if(fc>90&&fa>.024&&R.getPixelRatio()>1){R.setPixelRatio(Math.max(1,R.getPixelRatio()-.25));resize();fc=0}}}
  R.render(S,cam);
}
const ov=$('#intro'),q=s=>ov.querySelector(s);
let done=false,tl=null;
function finishIntro(){
  if(done)return;done=true;if(tl)tl.kill();if(window.gsap)gsap.ticker.lagSmoothing(500,33);hideLoader();
  mode='story';pov.visible=false;ringG.visible=true;led.visible=true;cam.fov=40;cam.updateProjectionMatrix();
  document.body.classList.remove('lock');lenis&&lenis.start();$('#skip').remove();onScrollUI();sp=storyP;
  if(window.gsap&&!reduce){gsap.to(ov,{opacity:0,duration:.8,ease:'power2.out',onComplete:()=>ov.remove()});gsap.from('#sp0>*',{y:40,opacity:0,duration:.9,stagger:.08,ease:'power3.out',delay:.1});gsap.from(['#hdr','#shipbar'],{y:-30,opacity:0,duration:.8,delay:.2})}else ov.remove();
  setTimeout(genThumbs,400);
}
$('#skip').addEventListener('click',finishIntro);
function startIntro(){
  resize();
  if(reduce||!window.gsap){hideLoader();requestAnimationFrame(loop);finishIntro();return}
  // warm up first: compile shaders and wait for smooth frames, so the timeline never runs while the GPU is still busy
  try{poseIntro(0);R.compile(S,cam)}catch(e){}
  requestAnimationFrame(loop);
  let good=0,lastT=performance.now();const t0=lastT;
  const go=()=>{if(done)return;if(document.hidden){addEventListener('visibilitychange',function v(){if(!document.hidden){removeEventListener('visibilitychange',v);lastT=performance.now();requestAnimationFrame(wait)}});return}runIntro()};
  const wait=now=>{if(done)return;const dt=now-lastT;lastT=now;good=dt<45?good+1:0;if(good>=4||now-t0>4000)go();else requestAnimationFrame(wait)};
  requestAnimationFrame(wait);
}
function runIntro(){
  scrollTo(0,0);$('#gl').style.opacity=1;hideLoader();
  gsap.ticker.lagSmoothing(250,50);setTimeout(()=>{if(!done)finishIntro()},9000);
  $('#hdr').style.opacity=0;$('#shipbar').style.opacity=0;
  tl=gsap.timeline({onComplete:finishIntro});
  tl.fromTo(q('.pov'),{opacity:0,y:60},{opacity:1,y:0,duration:.7,ease:'power3.out'},0).to(q('.pov'),{x:'-26vw',y:'-30vh',scale:.18,rotation:'+=8',duration:1.15,ease:'power3.in'},1.5).to(q('.pov'),{opacity:0,duration:.25},2.4);
  tl.to(q('.brand'),{opacity:1,duration:.6,ease:'power2.out'},0).to(q('.hint'),{opacity:1,duration:.5},.3)
    .to([q('.brand'),q('.hint')],{opacity:0,duration:.3},1.4)
    .to(IN,{k:1,duration:1.35,ease:'none'},1.5).to(q('.speed'),{opacity:1,duration:.9,ease:'power2.in'},1.7)
    .set(q('.speed'),{opacity:0},2.85).to(q('.black'),{opacity:1,duration:.3},2.85)
    .add(()=>{$('#hdr').style.opacity='';$('#shipbar').style.opacity=''},3.15);
}
const ready=()=>{boardTex.image=boardCanvas(2048);boardTex.needsUpdate=true;drawBA();startIntro()};
(document.fonts?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2500))]):Promise.resolve()).then(ready);
}
}
