// نسخة 3، الفسيفساء: كل قسم إله لون، والصور داخل قوس زي شبابيك البلد القديمة.
const COL={prayer:'blue',plumbers:'gold',directory:'teal',news:'org',qibla:'night',report:'blue',emergency:'red',history:'leaf'},EXTRA=['teal','leaf','blue','org'];
const colOf=k=>COL[k]||EXTRA[Math.max(0,secs.findIndex(s=>s.id===k))%4];
// بلاطة: نجمة ثمانية وحواليها معيّنات
const ZEL=`<svg class="zel" aria-hidden="true"><defs><pattern id="z" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M32 10l6.400 6.600h9v9L54 32l-6.600 6.400v9h-9L32 54l-6.400-6.600h-9v-9L10 32l6.600-6.400v-9h9z"/><path d="M0-9l9 9-9 9-9-9zM64-9l9 9-9 9-9-9zM0 55l9 9-9 9-9-9zM64 55l9 9-9 9-9-9z"/></pattern></defs><rect width="100%" height="100%" fill="url(#z)"/></svg>`;
const arch=k=>`<span class="ar">${phk(k)?pimg(phk(k),''):img(k)}</span>`;
V.home=()=>{const now=new Date(),n=nextPrayer(cfg,now),nd=ymd(n.at);
 return `<header class="mz"><div class="wrap"><div class="top">${LOGO}<b>${t('app')}</b>${langBtn()}</div></div></header><div class="wrap"><a class="b blue pz" href="#prayer">${ZEL}<div class="r1"><div><p>${t('nextp')}</p><b>${pname(n.k,nd)}</b><p id="left"></p></div><strong class="num">${hm(n.at)}</strong></div><ol>${NAMES.filter(k=>k!=='sunrise').map(k=>`<li${k===n.k?' class="on"':''}>${pname(k,nd)}<b class="num">${hm(prayerTimes(nd,cfg)[k])}</b></li>`).join('')}</ol></a>
 <label class="find">${MAG}<input id="hq" type="search" value="${esc(hq)}" placeholder="${t('hsearch')}" aria-label="${t('search')}"></label><div id="hbody">${homeMain()}</div></div>`};
homeMain=()=>{if(norm(hq))return homeFind();const ord=['plumbers','directory','news','qibla','emergency','report','history'],s=shown().filter(x=>x.id!=='prayer'),l=[...ord.map(k=>s.find(x=>x.id===k)).filter(Boolean),...s.filter(x=>!ord.includes(x.id))];
 const sz={plumbers:'tall',emergency:'wide',history:'wide'},one=l.filter(x=>!sz[x.id]);if(one.length%2)sz[one.at(-1).id]='wide';return `<div class="bento">${l.map(x=>`<a class="b ${colOf(x.id)} ${sz[x.id]||''}" href="#${esc(x.id)}">${sz[x.id]?ZEL:''}<div><b>${esc(x.name)}</b>${x.id==='plumbers'?`<small>${t('sub_'+x.id)}</small>`:''}</div>${arch(secIcon(x.id))}</a>`).join('')}</div>
 ${cfg.hide?.includes('news')?'':`<section>${head('lastnews','news')}${feed('news',3)}</section>`}<p style="margin-top:22px"><a href="#about">${t('about')}</a></p>${devs()}`};
bar=(k,sub,cls='')=>`<header class="bar v3 ${colOf(k)}">${ZEL}<div class="wrap"><div class="top"><a class="back" href="#home">${ico('back')}${t('home')}</a>${langBtn()}</div><div class="ttl"><div><h1>${t(k)}</h1><p>${t(sub)}</p></div>${arch(secIcon(k))}</div></div></header>`;
hd=(ph,ttl)=>`<div class="ttl"><div><h1>${esc(ttl)}</h1></div><span class="ar">${pimg(ph,'')}</span></div>`;
const GC=['gold','blue','teal','red','leaf','org','night','teal'];
gcard=(href,ph,ttl,sub,n)=>{const i=GROUPS.findIndex(g=>GPH[g.id]===ph);return `<a class="gc b ${sub?GC[i<0?0:i]:'pl3'}" href="${href}"><div><b>${esc(ttl)}</b>${sub?`<small>${esc(sub)}</small>`:''}</div><span class="ar">${pimg(ph,'')}</span></a>`};
after=()=>{document.body.dataset.c=colOf(view);const h=$('.phead');if(h){h.classList.add('v3','gold');h.insertAdjacentHTML('afterbegin',ZEL)}else{const s=$('.sky');if(s)s.classList.add('blue')}};
boot();
