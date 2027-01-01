// نسخة 10، الشاشات: كل قسم شاشة كاملة، وبتسحب لفوق للي بعده.
Object.assign(T.ar,{sw:'اسحب لفوق',av10:'مهني متاح هلأ',re10:'محل ورقم بالبلد',go10:'افتح',to10:'روح لـ',ly:'لحد الصلاة',q10:'من الشمال، باتجاه الجنوب الشرقي'});
Object.assign(T.he,{sw:'החליקו למעלה',av10:'בעלי מקצוע זמינים עכשיו',re10:'עסקים ומספרים בעיר',go10:'פתיחה',to10:'מעבר אל',ly:'עד התפילה',q10:'מהצפון, לכיוון דרום־מזרח'});
const HI=['news','plumbers','directory','qibla','report','emergency','history'],big10=id=>{const s=secs.find(x=>x.id===id),k=secIcon(id);return HI.includes(id)?`img/${id}.webp`:phk(k)?`${BASE}icons/p/${phk(k)}.webp`:''};
const ch=(h,l,x='')=>`<a href="${h}"${x}>${l}</a>`;
function body10(id){const N=(n,k)=>`<p><span class="num">${n}</span> ${t(k)}</p>`;
 if(id==='plumbers')return N(pros().filter(p=>avail(p)?.on).length,'av10')+`<div class="c10">${GROUPS.slice(0,5).map(g=>ch('#plumbers/g/'+g.id,esc(tx(g,'title')))).join('')}</div>`;
 if(id==='directory')return N(places.length,'re10')+`<div class="c10">${['food','pharmacy','health','garage','school'].map(k=>ch('#directory',t(k),` data-go="${k}"`)).join('')}</div>`;
 if(id==='emergency')return `<div class="s10">${SOS.map(s=>`<a href="tel:${s[0]}"><b class="num">${s[0]}</b>${s[lang==='he'?2:1]}</a>`).join('')}</div>`;
 if(id==='news'){const l=posts.filter(p=>p.type==='news').slice(0,3);return l.length?`<ul>${l.map(p=>`<li>${esc(tx(p,'title'))}</li>`).join('')}</ul>`:`<p>${t('newsSub')}</p>`}
 if(id==='qibla')return `<strong class="num">157°</strong><p>${t('q10')}</p>`;if(id==='report')return `<p>${t('reportSub')}</p>`;
 if(id==='history'){const h=HISTORY[Math.floor(Date.now()/864e5)%HISTORY.length];return `<strong class="num yr">${h[lang==='he'?1:0]}</strong><p>${h[lang==='he'?3:2]}</p>`}
 const s=secs.find(x=>x.id===id);return s&&tx(s,'body')?`<p>${esc(tx(s,'body'))}</p>`:''}
const list10=()=>shown().filter(s=>s.id!=='prayer');
V.home=()=>{const now=new Date(),pt=prayerTimes(ymd(now),cfg),n=nextPrayer(cfg,now),nd=ymd(n.at),p2=prayerTimes(nd,cfg);
 return `<section class="sc first" id="s-0">${scene(pt,now)}<div class="wrap"><div class="top"><b>${t('app')}</b>${langBtn()}</div><a class="n10" href="#prayer"><span>${t('nextp')}</span><b>${pname(n.k,nd)}</b><strong class="num">${hm(n.at)}</strong><small id="left"></small></a><div class="bt"><ol>${NAMES.filter(k=>k!=='sunrise').map(k=>`<li${k===n.k?' class="on"':''}>${pname(k,nd)}<b class="num">${hm(p2[k])}</b></li>`).join('')}</ol><label class="find">${MAG}<input id="hq" type="search" value="${esc(hq)}" placeholder="${t('hsearch')}" aria-label="${t('search')}"></label><p class="sw" aria-hidden="true">${t('sw')}<svg class="ico" viewBox="0 0 24 24"><path d="M6 14l6-6 6 6"/></svg></p></div></div></section><div id="hbody">${homeMain()}</div>`};
homeMain=()=>{const f=!!norm(hq);document.documentElement.classList.toggle('snap',!f);if(f)return `<div class="wrap f10">${homeFind()}</div>`;
 return list10().map((s,i,a)=>{const g=big10(s.id);return `<section class="sc" id="s-${i+1}">${g?`<img src="${g}" alt="" loading="lazy">`:''}<div class="wrap"><div class="bt"><h2>${esc(s.name)}</h2>${body10(s.id)}<a class="go" href="#${esc(s.id)}">${t('go10')} ${esc(s.name)}${ico('back')}</a>${i===a.length-1?`<a class="ab" href="#about">${t('about')}</a>${devs()}`:''}</div></div></section>`}).join('')+`<nav class="dots" aria-label="${t('home')}">${[{name:t('prayer')},...list10()].map((s,i)=>`<button data-sc="${i}"${i?'':' aria-current="true"'} aria-label="${t('to10')}${esc(s.name)}"></button>`).join('')}</nav>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-sc]');if(b)$('#s-'+b.dataset.sc).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
addEventListener('scroll',()=>{if(view!=='home')return;const i=Math.round(scrollY/innerHeight);document.querySelectorAll('.dots button').forEach((b,k)=>b.toggleAttribute('aria-current',k===i));document.body.classList.toggle('dn',scrollY>innerHeight*.5)},{passive:true});
bar=(k,sub,cls='')=>`<header class="bar v10 ${cls}">${big10(k)?`<img class="bg10" src="${big10(k)}" alt="">`:''}<div class="wrap"><div class="top"><a class="back" href="#home">${ico('back')}${t('home')}</a>${langBtn()}</div><div><h1>${t(k)}</h1><p>${t(sub)}</p></div></div></header>`;
hd=(ph,ttl)=>`<h1>${esc(ttl)}</h1>`;
after=()=>{if(view!=='home')document.documentElement.classList.remove('snap');const h=$('.phead');if(h&&psub[0]!=='p'){const g=psub[0]==='g'?GPH[psub[1]]:psub[0]==='t'?tph(tradeOf({trade:psub[1]}))+(TRADES.some(x=>x.id===psub[1])&&PH.has(psub[1])?'-w':''):'';h.classList.add('v10');h.insertAdjacentHTML('afterbegin',`<img class="bg10" src="${g?`${BASE}icons/p/${g}.webp`:'img/plumbers.webp'}" alt="">`)}};
boot();
