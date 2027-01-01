// نسخة 2، الليل: سما البلد ورا كل الصفحات، والمحتوى زجاج فوقها. الرئيسية زي شاشة التلفون.
Object.assign(T.ar,{avnow:'متاحين هلأ',food2:'مطاعم',pharm2:'صيدليات',clin2:'عيادات',sch2:'مدارس',nowday:'اليوم'});
Object.assign(T.he,{avnow:'זמינים עכשיו',food2:'אוכל',pharm2:'בתי מרקחת',clin2:'מרפאות',sch2:'בתי ספר',nowday:'היום'});
const back=document.createElement('div');back.id='sky';document.body.prepend(back);
let skyKey='';const paintSky=()=>{const now=new Date(),pt=prayerTimes(ymd(now),cfg),k=ymd(now)+phase(pt,now);if(k!==skyKey){skyKey=k;back.className=['day','asr'].includes(phase(pt,now))?'d':'';back.innerHTML=scene(pt,now)}};
const bell=(pt,now)=>{const a=NAMES.filter(k=>k!=='sunrise').map(k=>+pt[k]),n=+nextPrayer(cfg,now).at;let p=a.filter(x=>x<=+now).pop()??(+prayerTimes(addDays(ymd(now),-1),cfg).isha);return Math.min(1,Math.max(0,(now-p)/(n-p)))};
V.home=()=>{const now=new Date(),day=ymd(now),pt=prayerTimes(day,cfg),n=nextPrayer(cfg,now),nd=ymd(n.at),f=bell(pt,now);
 return `<header class="lock"><div class="wrap"><div class="top"><b>${t('app')}</b>${langBtn()}</div><p class="dt">${longDay(day)}</p><strong class="num clk" id="hm">${hm(now)}</strong><p class="hj">${hijri(day,+cfg.hijri||0)}</p></div></header>
 <div class="wrap"><a class="gl wp" href="#prayer"><div class="wl"><span>${t('nextp')}</span><b>${pname(n.k,nd)}</b><small id="left"></small></div><strong class="num">${hm(n.at)}</strong><i class="pg"><i style="width:${(f*100).toFixed(1)}%"></i></i><ol>${NAMES.filter(k=>k!=='sunrise').map(k=>`<li${k===n.k?' class="on"':''}>${pname(k,nd)}<b class="num">${hm(prayerTimes(nd,cfg)[k])}</b></li>`).join('')}</ol></a>
 <label class="find gl">${MAG}<input id="hq" type="search" value="${esc(hq)}" placeholder="${t('hsearch')}" aria-label="${t('search')}"></label><div id="hbody">${homeMain()}</div></div>`};
homeMain=()=>{if(norm(hq))return homeFind();const cut=cfg.hide?.includes('directory')?[]:[['food','burger','food2'],['pharmacy','pharmacy','pharm2'],['health','hospital','clin2'],['school','school','sch2']];
 const op=cfg.hide?.includes('plumbers')?[]:pros().filter(p=>avail(p)?.on).slice(0,8),nw=cfg.hide?.includes('news')?[]:posts.filter(p=>p.type==='news').slice(0,2);
 return `<nav class="apps">${shown().map(s=>`<a href="#${esc(s.id)}">${pic3(s)}<span>${esc(s.name)}</span></a>`).join('')}${cut.map(c=>`<a href="#directory" data-go="${c[0]}">${pimg(c[1])}<span>${t(c[2])}</span></a>`).join('')}</nav>
 ${nw.length?`<a class="gl wn" href="#news"><h2>${t('lastnews')}</h2>${nw.map(p=>`<div>${photo(p)?`<img src="${photo(p)}" alt="">`:''}<span><b>${esc(tx(p,'title'))}</b><small>${p.urgent?`<i class="urg">${t('urgent')}</i> `:''}${stamp(p.at)}</small></span></div>`).join('')}</a>`:''}
 ${op.length?`<section><h2 class="ons">${t('avnow')}</h2><div class="rail">${op.map(p=>`<a class="gl" href="#plumbers/p/${encodeURIComponent(p.id)}">${face(p)}<b>${esc(tx(p,'title'))}</b><small>${esc(tx(tradeOf(p),'title'))}</small></a>`).join('')}</div></section>`:''}
 <p style="margin-top:22px"><a class="ons" href="#about">${t('about')}</a></p>${devs()}`};
const dock={home:'estate',news:'news',directory:'directory',prayer:'mosque',emergency:'siren'};
tabs=()=>view==='plumbers'?prosTabs():['home','plumbers','directory','prayer','emergency'].filter(k=>!cfg.hide?.includes(k)).map(k=>`<a href="#${k}"${view===k?' aria-current="page"':''}>${k==='home'?LOGO:pimg({plumbers:'plumbers',directory:'directory',prayer:'mosque',emergency:'siren'}[k],'dk')}<span>${t(k)}</span></a>`).join('');
after=paintSky;setInterval(()=>{const e=$('#hm');if(e)e.textContent=hm(new Date())},1000);
addEventListener('scroll',()=>document.body.classList.toggle('scr',scrollY>140),{passive:true});boot();
