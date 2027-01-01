// نسخة 4، المجلة: غلاف، عناوين كبيرة، وصور من طرف الشاشة للطرف. بدون بطاقات.
Object.assign(T.ar,{kick:'كفر قاسم اليوم',inside:'جوا العدد',allsec2:'الأقسام'});Object.assign(T.he,{kick:'כפר קאסם היום',inside:'בגיליון',allsec2:'מדורים'});
const big=(k,c='')=>`<img class="${c}" src="${BASE}icons/p/${phk(k)||'star'}.webp" alt="" width="512" height="512" loading="lazy">`;
// مقطع من ساعات الصلاة بخط واحد
const pline=(nd,n)=>`<ol class="pl4">${NAMES.filter(k=>k!=='sunrise').map(k=>`<li${k===n.k?' class="on"':''}><span>${pname(k,nd)}</span><b class="num">${hm(prayerTimes(nd,cfg)[k])}</b></li>`).join('')}</ol>`;
V.home=()=>{const now=new Date(),day=ymd(now),pt=prayerTimes(day,cfg),n=nextPrayer(cfg,now),nd=ymd(n.at);
 return `<header class="cov4"><div class="im">${scene(pt,now)}</div><div class="wrap"><p class="dt4">${longDay(day)}<span>${hijri(day,+cfg.hijri||0)}</span></p><h1>${t('app')}</h1><a class="nx4" href="#prayer"><span>${pname(n.k,nd)}</span><b class="num">${hm(n.at)}</b><small id="left"></small></a></div></header>
 <div class="wrap">${pline(nd,n)}<label class="find">${MAG}<input id="hq" type="search" value="${esc(hq)}" placeholder="${t('hsearch')}" aria-label="${t('search')}"></label><div id="hbody">${homeMain()}</div></div>`};
homeMain=()=>{if(norm(hq))return homeFind();const s=shown().filter(x=>!['prayer','news'].includes(x.id)),nw=cfg.hide?.includes('news')?[]:posts.filter(p=>p.type==='news').slice(0,4),lead=nw.find(p=>tx(p,'body').length>20)||nw[0],rest=nw.filter(p=>p!==lead);
 const strip=x=>`<a class="st4" href="#${esc(x.id)}">${big(secIcon(x.id))}<b>${esc(x.name)}</b></a>`,f=s.filter(x=>BIG.includes(x.id)).reverse(),o=s.filter(x=>!BIG.includes(x.id));
 return `${lead?`<section class="ld"><a href="#news">${photo(lead)?`<img src="${photo(lead)}" alt="">`:''}<h2>${esc(tx(lead,'title'))}</h2><p>${esc(tx(lead,'body'))}</p><small>${stamp(lead.at)}</small></a>${rest.map(p=>`<a class="sm" href="#news"><h3>${esc(tx(p,'title'))}</h3><small>${p.urgent?`<i>${t('urgent')}</i> `:''}${stamp(p.at)}</small></a>`).join('')}</section>`:''}
 <div class="strips">${f.map(x=>`<a class="st4 xl" href="#${x.id}">${big(secIcon(x.id))}<b>${esc(x.name)}</b><small>${t('sub_'+x.id)}</small></a>`).join('')}<div class="duo">${o.map(strip).join('')}</div></div><p style="margin-top:26px"><a href="#about">${t('about')}</a></p>${devs()}`};
bar=(k,sub,cls='')=>`<header class="bar v4 ${cls}"><div class="im">${big(secIcon(k))}</div><div class="wrap"><h1>${t(k)}</h1></div></header><p class="wrap lead4">${t(sub)}</p>`;
hd=(ph,ttl)=>`<div class="im">${big(ph)}</div><h1>${esc(ttl)}</h1>`;
tabs=()=>{const pv=view==='plumbers'&&psub[0]&&!['all','saved'].includes(psub[0]);return `<div class="mast"><a href="#home">${t('app')}</a>${langBtn()}</div><div class="nav4">${view==='plumbers'?`<a href="#home">${t('home')}</a>`+[['',t('plumbers')],['all',t('allpros')],['saved',t('saved2')]].map(([k,n])=>`<a href="${plink(k)}"${(psub[0]||'')===k||pv&&!k?' aria-current="page"':''}>${n}</a>`).join(''):[{id:'home',name:t('home')},...shown()].map(s=>`<a href="#${esc(s.id)}"${view===s.id?' aria-current="page"':''}>${esc(s.name)}</a>`).join('')}</div>`};
after=()=>{const c=$('#tabs [aria-current]');if(c){const n=c.parentNode,a=c.getBoundingClientRect(),b=n.getBoundingClientRect();n.scrollLeft+=a.left-b.left-(b.width-a.width)/2}};
boot();
