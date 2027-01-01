// نسخة 11، الدفتر: ورق مسطّر، صور ملزّقة، وملاحظات بخط الإيد. بالداكن بيصير لوح طبشور.
Object.assign(T.ar,{my11:'ملاحظاتي',myp:'مثلًا: أجيب خبز، أحكي مع السباك…',mys:'بتضل على تلفونك بس، وما حدا بشوفها.',pr11:'صلاة اليوم'});Object.assign(T.he,{my11:'הפתקים שלי',myp:'למשל: לקנות לחם, להתקשר לאינסטלטור…',mys:'נשמר רק בטלפון שלכם. אף אחד לא רואה.',pr11:'התפילות היום'});
const line11='<svg class="scr" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true"><path d="M3 7C40 2 70 10 104 6s62-3 93 1"/></svg>';
V.home=()=>{const now=new Date(),n=nextPrayer(cfg,now),nd=ymd(n.at),pt=prayerTimes(nd,cfg);return `<header class="h11"><div class="wrap"><div class="top"><span class="dt">${longDay(ymd(now))}</span>${langBtn()}</div><h1>${t('app')}</h1>${line11}<a class="stk ye" href="#prayer"><span>${t('nextp')}</span><b>${pname(n.k,nd)} <span class="num">${hm(n.at)}</span></b><small id="left"></small><ol>${NAMES.filter(k=>k!=='sunrise').map(k=>`<li${k===n.k?' class="on"':''}>${pname(k,nd)}<b class="num">${hm(pt[k])}</b></li>`).join('')}</ol></a></div></header>
 <div class="wrap"><label class="find">${MAG}<input id="hq" type="search" value="${esc(hq)}" placeholder="${t('hsearch')}" aria-label="${t('search')}"></label><div id="hbody">${homeMain()}</div></div>`};
homeMain=()=>{if(norm(hq))return homeFind();return `<nav class="pol">${shown().filter(s=>s.id!=='prayer').map(s=>`<a href="#${esc(s.id)}">${pic3(s)}<b>${esc(s.name)}</b></a>`).join('')}</nav>
 <section class="stk pk"><h2><label for="my11">${t('my11')}</label></h2><textarea id="my11" rows="4" placeholder="${t('myp')}">${esc(mem.get('notes',''))}</textarea><small>${t('mys')}</small></section>
 ${cfg.hide?.includes('news')?'':`<section>${head('lastnews','news')}${feed('news',3)}</section>`}<p style="margin-top:22px"><a href="#about">${t('about')}</a></p>${devs()}`};
document.addEventListener('input',e=>{if(e.target.id==='my11')mem.set('notes',e.target.value)});
const rf=refresh;refresh=()=>{if(document.activeElement?.id!=='my11')rf()};
bar=(k,sub,cls='')=>`<header class="bar v11 ${cls}"><div class="wrap"><div class="top"><a class="back" href="#home">${ico('back')}${t('home')}</a>${langBtn()}</div><div class="ttl"><div><h1><mark>${t(k)}</mark></h1><p>${t(sub)}</p></div><span class="pl1">${img(secIcon(k))}</span></div></div></header>`;
hd=(ph,ttl)=>`<div class="ttl"><div><h1><mark>${esc(ttl)}</mark></h1></div><span class="pl1">${pimg(ph)}</span></div>`;
after=()=>{const h=$('.phead.big h1');if(h)h.innerHTML=`<mark>${h.textContent}</mark>`};
boot();
