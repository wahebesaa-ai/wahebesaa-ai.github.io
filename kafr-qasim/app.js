let view='home',state='loading',posts=[],places=[],secs=[],cfg={},dayOff=0,sunUp=false,hq='';
let rep=mem.get('report',{kind:'pothole',where:'',details:''}),mapsQ=s=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s+' כפר קאסם');
const VIEWS=['home','news','plumbers','directory','prayer','qibla','report','emergency','history','settings','about'];
const bar=(k,sub,cls='')=>`<header class="bar ${cls}"><div class="wrap"><div class="top"><a class="back" href="#home">${ico('back')}${t('home')}</a>${langBtn()}</div><div class="ttl"><div><h1>${t(k)}</h1><p>${t(sub)}</p></div>${img(secIcon(k),'hp')}</div></div></header>`;
const head=(k,to)=>`<div class="head"><h2>${t(k)}</h2><a href="#${to}">${t('all')}</a></div>`;

const https=s=>/^https:\/\//i.test(s||'')?s:'';
function post(p){
 const ttl=tx(p,'title'),body=tx(p,'body'),msg=[ttl,p.price,p.addr,body,p.phone,https(p.link)].filter(Boolean).join('\n'),news=p.type==='news';
 return `<article class="post">${photo(p)?`<img class="big" src="${photo(p)}" alt="" loading="lazy">`:''}<div class="ph-h">${!news&&!photo(p)?img(p.icon||secIcon(p.type)):''}<div><div class="meta">${p.urgent?`<span class="tag urgent">${t('urgent')}</span>`:''}${p.ad?`<span class="tag">${t('ad')}</span>`:''}${news?`<span>${stamp(p.at)}</span>`:''}</div><h3>${esc(ttl)}</h3>${p.price?`<b class="price">${esc(p.price)}</b>`:''}</div></div>${body?`<p>${esc(body)}</p>`:''}${p.addr?`<p>${esc(p.addr)}</p>`:''}<div class="acts">${p.phone?callBtn(p.phone):''}${p.phone&&/^0?5|^9725/.test(dig(p.phone).replace(/\D/g,''))?`<a class="btn" href="${esc(wa(p.phone))}">${ico('chat')}${t('wa')}</a>`:''}${https(p.link)?`<a class="btn" href="${esc(p.link)}" target="_blank" rel="noopener">${t('link')}</a>`:''}${p.addr?`<a class="btn" href="${esc(mapsQ(p.addr))}">${ico('map')}${t('map')}</a>`:''}<a class="btn" href="https://wa.me/?text=${encodeURIComponent(msg)}">${ico('chat')}${t('share')}</a></div></article>`}
const secIcon=k=>BUILTIN[k]||secs.find(s=>s.id===k)?.icon||'star',shown=()=>[...Object.keys(BUILTIN).filter(k=>!cfg.hide?.includes(k)).map(k=>({id:k,name:t(k)})),...secs.filter(s=>!s.hidden).map(s=>({id:s.id,name:tx(s,'title')}))];
function feed(type,n){
 if(state==='loading')return `<p class="empty">${t('loading')}</p>`;
 if(state==='off')return `<p class="empty">${t('offline')}</p>`;
 return posts.filter(p=>p.type===type).slice(0,n||200).map(post).join('')||`<p class="empty">${t('nothing')}</p>`}
const links=l=>l.map(s=>`<p><a style="display:inline-block;padding:9px 0" href="${s[2]}">${s[lang==='he'?1:0]}</a></p>`).join('');
// ساعة 24: الظهر فوق ونص الليل تحت، والأخضر الغامق هو النهار
const mins=d=>{const[h,m]=hm(d).split(':');return h*60+ +m},ang=m=>(m-720)/4,polar=(m,R)=>{const x=ang(m)*Math.PI/180;return[(195+R*Math.sin(x)).toFixed(1),(172-R*Math.cos(x)).toFixed(1)]};
const arc=(m1,m2,R)=>`M${polar(m1,R)}A${R} ${R} 0 ${(m2-m1+1440)%1440>720?1:0} 1 ${polar(m2,R)}`;
function dial(pt,now,on){const m=Object.fromEntries(NAMES.map(k=>[k,mins(pt[k])])),seg=(a,b,c)=>`<path d="${arc(m[a],m[b],R)}" class="${c}"/>`,R=104;
 return `<svg viewBox="0 0 390 344" aria-hidden="true"><g fill="none" stroke-width="13">${seg('isha','fajr','r0')+seg('fajr','sunrise','r1')+seg('sunrise','maghrib','r2')+seg('maghrib','isha','r1')}</g>
 <g class="tick" stroke-linecap="round">${Array.from({length:24},(_,i)=>`<path d="M${polar(i*60,93)}L${polar(i*60,i%6?90:86)}" stroke-width="${i%6?1.2:2.4}"/>`).join('')}</g>
 ${now?'<path id="togo" fill="none" stroke-width="3" stroke-linecap="round"/>':''}
 ${NAMES.map(k=>{const[x,y]=polar(m[k],R),[u,v]=polar(m[k],150);return `<circle cx="${x}" cy="${y}" r="4.500" class="dot"/><g class="pill${now&&on(k)?' on':''}" transform="translate(${u} ${v})"><rect x="-35" y="-21" width="70" height="42" rx="13"/><text y="-4">${pname(k,ymd(pt[k]))}</text><text class="tm" y="14">${hm(pt[k])}</text></g>`}).join('')}
 ${now?`<g id="hand"><circle cx="195" cy="68" r="13"/>${now>pt.sunrise&&now<pt.maghrib?'<circle cx="195" cy="68" r="6.500" class="m"/>':'<path d="M197 60a8.500 8.500 0 1 0 6.500 11.500 7 7 0 0 1-6.500-11.500z" class="m"/>'}</g>`:''}</svg>`}
Object.assign(T.ar,{settings:'الإعدادات',langT:'اللغة',dark:'داكن',light1:'فاتح',verT:'رقم النسخة',verOld:'النسخ اللي قبل'});Object.assign(T.he,{settings:'הגדרות',langT:'שפה',dark:'כהה',light1:'בהיר',verT:'מספר גרסה',verOld:'גרסאות קודמות'});
const verLi=l=>l.map(v=>`<li><b class="num">${v[0]}</b><div>${esc(v[lang==='he'?3:2])}<small><span class="num">${v[1]}</span></small></div></li>`).join('');
const MAG='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21"/></svg>';
const BIG=['plumbers','directory'],pic3=s=>img(secIcon(s.id)),tile=s=>`<a href="#${esc(s.id)}">${pic3(s)}<span>${esc(s.name)}</span></a>`;
// البحث بالرئيسية: مهن، مهنيين، محلات وأرقام سوا
function homeFind(){const w=norm(hq).split(' ').filter(Boolean),old=pq,pb=pbase;pq=hq;pbase='plumbers';const pros1=cfg.hide?.includes('plumbers')?[]:found(pros()),tr=cfg.hide?.includes('plumbers')?[]:tradeHits().slice(0,4),l=pros(),
 prosH=pros1.slice(0,5).map(pcard).join(''),trH=tr.map(x=>trow(x,l)).join('');
 pbase='directory';const dl=cfg.hide?.includes('directory')?[]:pros(),dt=tradeHits().filter(x=>nIn(dl,[x.id])).slice(0,3).map(x=>trow(x,dl)).join(''),pl=w.length?found(dl).slice(0,20).map(pcard).join(''):'';
 const h=`${tr.length?`<section><h2>${t('trades')}</h2><div class="lst">${trH}</div></section>`:''}${pros1.length?`<section><h2>${t('plumbers')}</h2>${prosH}</section>`:''}${dt||pl?`<section><h2>${t('directory')}</h2>${dt?`<div class="lst" style="margin-top:10px">${dt}</div>`:''}${pl}</section>`:''}`;pq=old;pbase=pb;return h||`<p class="empty" style="margin-top:18px">${t('nores')}</p>`}
// البحث بيظهر بس لما يكون في محلات أو مهنيين
const hasFind=()=>!!hq||places.length>0||pros().length>0;
function homeMain(){if(norm(hq))return homeFind();const s=shown(),b=s.filter(x=>BIG.includes(x.id)).sort((x,y)=>BIG.indexOf(x.id)-BIG.indexOf(y.id));
 return `${b.length?`<div class="big2">${b.map(x=>`<a href="#${x.id}">${pic3(x)}<div><b>${esc(x.name)}</b><small>${t('sub_'+x.id)}</small></div></a>`).join('')}</div>`:''}<div class="tiles">${s.filter(x=>!BIG.includes(x.id)).map(tile).join('')}</div>${cfg.hide?.includes('news')||!posts.some(p=>p.type==='news')?'':`<section>${head('lastnews','news')}${feed('news',3)}</section>`}<p style="margin-top:26px"><a href="#settings" style="display:inline-block;padding:10px 0">${t('settings')}</a> <span class="note">· ${verLine()}</span></p>`}
const V={
home(){const now=new Date(),day=ymd(now),pt=prayerTimes(day,cfg),n=nextPrayer(cfg,now),nd=ymd(n.at);
 return `<header class="hero"><div class="pic">${scene(pt,now)}<div class="in"><div class="top">${LOGO}<b>${t('app')}</b>${langBtn()}</div><div class="next"><p>${t('nextp')}: ${pname(n.k,nd)}</p><strong class="num">${hm(n.at)}</strong><p id="left" role="timer"></p></div></div></div><div class="prayers"><ol>${NAMES.filter(k=>k!=='sunrise').map(k=>`<li${k===n.k?' class="on"':''}>${pname(k,nd)}<b class="num">${hm(prayerTimes(nd,cfg)[k])}</b></li>`).join('')}</ol></div></header>
 <div class="wrap">${hasFind()?`<label class="find">${MAG}<input id="hq" type="search" value="${esc(hq)}" placeholder="${t('hsearch')}" aria-label="${t('search')}"></label>`:''}<div id="hbody">${homeMain()}</div></div>`},
news:()=>bar('news','newsSub')+`<div class="wrap"><section>${feed('news')}</section><section><h2>${t('sites')}</h2>${links(SITES)}</section></div>`,
plumbers:()=>prosView(),
custom(){const s=secs.find(x=>x.id===view);return `<header class="bar"><div class="wrap"><div class="top"><a class="back" href="#home">${ico('back')}${t('home')}</a>${langBtn()}</div><div class="ttl"><div><h1>${esc(tx(s,'title'))}</h1>${tx(s,'body')?`<p>${esc(tx(s,'body'))}</p>`:''}</div></div></div></header><div class="wrap"><section>${feed(s.id)}</section></div>`},
directory:()=>prosView(),
prayer(){const now=new Date(),day=addDays(ymd(now),dayOff),pt=prayerTimes(day,cfg),n=nextPrayer(cfg,now),on=k=>k===n.k&&+pt[k]===+n.at;if(!dayOff&&n.at>pt.isha)pt.fajr=n.at; // بعد العشاء منعرض فجر بكرا
 return `<header class="sky"><div class="wrap"><div class="top"><a class="back" href="#home">${ico('back')}${t('home')}</a>${langBtn()}</div><h1 class="vh">${t('prayer')}</h1>
 <div class="day"><button data-day="-1" aria-label="${t('prev')}">${ico('back')}</button><div><b>${dayOff?'':t('today')+'، '}${longDay(day)}</b><small>${hijri(day,+cfg.hijri||0)}</small></div><button data-day="1" aria-label="${t('nextd')}">${ico('back')}</button></div>
 <div class="clock24">${dial(pt,dayOff?null:now,on)}<div class="mid">${dayOff?`<strong class="num">${hm(pt.dhuhr)}</strong><span>${pname('dhuhr',day)}</span>`:`<span>${pname(n.k,ymd(n.at))} ${t('after')}</span><strong class="num" id="cd" role="timer"></strong><span>${t('nowt')} <b class="num" id="clock"></b></span>`}</div></div></div></header>
 <div class="wrap"><dl class="ptimes">${NAMES.map(k=>`<div class="${k==='sunrise'?'sun':on(k)?'on':''}"><dt>${pname(k,day)}</dt><dd><b class="num">${hm(pt[k])}</b></dd></div>`).join('')}</dl><p class="note">${t(cfg.method==='calc'?'calcnote':'pnote')}</p><p style="margin-top:18px"><a class="btn main" style="width:100%" href="#qibla">${ico('qibla')}${t('qibla')}</a></p></div>`},
qibla(){const s=sunPos(),up=s.alt>4,rot=sunUp&&up?-s.az:0,pt=(deg,R)=>{const x=(deg+rot)*Math.PI/180;return[(150+R*Math.sin(x)).toFixed(1),(150-R*Math.cos(x)).toFixed(1)]},df=((QIBLA-s.az+540)%360)-180;
 const lbl=(k,deg)=>{const[x,y]=pt(deg,112);return `<text x="${x}" y="${y}" dy="7" text-anchor="middle">${t(k)}</text>`},[sx,sy]=pt(s.az,86);
 return bar('qibla','qiblaSub')+`<div class="wrap" style="padding-top:20px"><div class="dialbox"><i class="tip"></i><svg class="dial" viewBox="0 0 300 300" role="img" aria-label="${t('qibla')} 157° ${t('qdir')}"><g id="dial"><circle cx="150" cy="150" r="142" class="d0"/><g class="d1">${Array.from({length:36},(_,i)=>{const A=pt(i*10,136),B=pt(i*10,i%9?129:124);return `<path d="M${A}L${B}"/>`}).join('')}</g>${lbl('N',0)+lbl('E',90)+lbl('S',180)+lbl('W',270)}<g transform="rotate(${QIBLA+rot} 150 150)"><path class="d2" d="M150 40l17 118q-17-10-34 0z"/><rect x="137" y="12" width="26" height="26" rx="3" class="d3"/><path d="M137 20h26" stroke="#ffd36b" stroke-width="3.5"/></g>${up?`<circle cx="${sx}" cy="${sy}" r="11" class="d4"/><text class="sm" x="${sx}" y="${sy}" dy="27" text-anchor="middle">${t('sun')}</text>`:''}<circle cx="150" cy="150" r="7" class="d5"/></g></svg></div>
 <div class="deg"><strong class="num" id="deg">157°</strong><p id="qsay" aria-live="polite">${t('qdir')}</p></div>
 <div id="live" style="margin-top:16px"><button class="btn main" style="width:100%" data-live>${ico('qibla')}${t('live')}</button></div>
 <section><h2>${t('byphone')}</h2><p style="margin-top:6px">${t('byphoneB')}</p></section><section><h2>${t('bysun')}</h2>${up?`<p style="margin-top:6px">${t(df<0?'sunL':'sunR')}<b class="num">${Math.round(Math.abs(df))}°</b></p><p class="note" style="margin:6px 0 12px">${t('sunon')}</p><button class="btn main" data-sun>${t(sunUp?'northbtn':'sunbtn')}</button>`:`<p style="margin-top:6px">${t('nosun')}</p>`}</section></div>`},
report:()=>bar('report','reportSub')+`<div class="wrap" style="padding-top:20px"><form id="rf"><fieldset><legend>${t('what')}</legend><div class="chips" style="margin:0">${['pothole','light','trash','sewage','animal','otherp'].map(k=>`<button type="button" data-rk="${k}" aria-pressed="${rep.kind===k}">${t(k)}</button>`).join('')}</div></fieldset><label>${t('where')}<input id="r-where" value="${esc(rep.where)}" placeholder="${t('whereph')}"></label><label>${t('details')}<textarea id="r-details" rows="3" placeholder="${t('detailsph')}">${esc(rep.details)}</textarea></label></form><section style="margin-top:24px"><h2 style="margin-bottom:10px">${t('preview')}</h2><div class="msg" id="msg">${esc(repText())}</div><div class="acts"><a class="btn main" href="tel:*3595">${ico('phone')}${t('callcity')} <span class="num">*3595</span></a><button class="btn" data-copy>${ico('copy')}${t('copy')}</button></div><p class="note">${t('rnote')}</p><p class="note" style="color:var(--redtext);font-weight:500">${t('danger')}</p></section></div>`,
history:()=>bar('history','historySub')+`<div class="wrap"><ol class="tl">${HISTORY.map(h=>`<li${h[4]?' class="mark"':''}><b class="num">${h[lang==='he'?1:0]}</b><p>${h[lang==='he'?3:2]}</p></li>`).join('')}</ol><section><h2>${t('srcs')}</h2>${links(HSRC)}</section></div>`,
emergency:()=>bar('emergency','sosSub','red')+`<div class="wrap"><section style="margin-top:20px"><div class="sosgrid">${SOS.map(s=>`<a href="tel:${s[0]}">${pimg(s[3],'')}<b class="num">${s[0]}</b>${s[lang==='he'?2:1]}</a>`).join('')}</div></section><section><h2>${t('more')}</h2>${LINES.map(x=>row({...x,pic:pimg(x.ph)})).join('')}</section>${places.some(p=>p.em&&p.phone)?`<section><h2>${t('near')}</h2>${places.filter(p=>p.em&&p.phone).map(own).map(row).join('')}</section>`:''}</div>`,
settings:()=>`<header class="bar"><div class="wrap"><div class="top"><a class="back" href="#home">${ico('back')}${t('home')}</a>${langBtn()}</div><h1>${t('settings')}</h1><p>${t('app')}</p></div></header><div class="wrap"><section style="margin-top:14px"><button class="row set" data-look><div><b>${t('look')}</b></div><span class="tag">${t(isDark()?'dark':'light1')}</span></button><button class="row set" data-lang><div><b>${t('langT')}</b></div><span class="tag">${t('other')}</span></button></section>
 <section><h2>${t('verT')}</h2><div class="row" style="display:block"><h3 style="font-size:18px">${verLine()}</h3><ol class="vers">${verLi(VERSIONS.slice(0,3))}</ol><details><summary>${t('verOld')}</summary><ol class="vers" style="margin:0">${verLi(VERSIONS.slice(3))}</ol></details></div></section>
 <section><h2>${t('about')}</h2><p style="margin-top:6px"><b>${t('aboutT')}</b></p><p>${t('aboutB')}</p></section><section><h2>${t('homeT')}</h2><p style="margin-top:6px">${t('homeB')}</p></section><section><h2>${t('srcT')}</h2>${places.some(p=>p.check)?`<p class="note" style="margin-top:6px">${t('verify')}</p>`:''}${links(SOURCES)}<p class="note">${t('pnote')}</p></section></div>`,
about:()=>V.settings(),
};
const own=p=>({k:p.kind,ar:p.title||p.titleHe,he:p.titleHe||p.title,addr:tx(p,'addr'),map:p.addrHe||p.addr,tel:p.phone,ext:p.ext,note:tx(p,'body'),check:p.check,ad:p.ad,link:https(p.link),info:p.info,pic:pic(p)});
function row(p){
 return `<div class="row">${p.pic||''}<div><b>${p.link?`<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(nm(p))}</a>`:esc(nm(p))}</b>${p.tel?`<small><span class="num tel">${esc(p.tel)}</span></small>`:''}${p.note?`<small>${esc(p.note)}</small>`:''}${p.addr?`<small>${/^(كفر قاسم|כפר קאסם)$/.test(p.addr)?esc(p.addr):`<a href="${esc(mapsQ(p.map))}">${esc(p.addr)}</a>`}</small>`:''}${p.ext?`<small>${t('ext')} <span class="num">${esc(p.ext)}</span></small>`:''}${p.tel||p.info?'':`<small>${t('nophone')}</small>`}${p.ad||p.check?`<small>${p.ad?`<span class="tag">${t('ad')}</span> `:''}${p.check?`<span class="tag chk">${t('check')}</span>`:''}</small>`:''}</div>${p.tel?`<a class="rcall" href="${esc(telHref(p.tel))}" aria-label="${t('call')} ${esc(nm(p))}">${ico('phone')}</a>`:''}</div>`}
const norm=s=>dig(s).toLowerCase().replace(/[\u064b-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[-\s]+/g,' ').trim();
const repText=()=>[t('report1'),`${t('type')}: ${t(rep.kind)}`,`${t('place')}: ${rep.where||'…'}`,rep.details].filter(Boolean).join('\n');

// بوصلة حية: بتشتغل بالمتصفح. آيفون بيطلب إذن بعد كبسة الزر.
const MAGNETIC=5; // الانحراف المغناطيسي في المنطقة، بالدرجات
let heard=0,smooth=null,wait=0,listening=false;
function onTurn(e){
 let h=typeof e.webkitCompassHeading==='number'&&e.webkitCompassHeading>=0?e.webkitCompassHeading:e.absolute&&e.alpha!=null?360-e.alpha:null;
 if(h===null)return;const el=$('#dial');if(!el)return;
 h=(h+MAGNETIC+(screen.orientation?.angle||0)+360)%360;
 if(!heard){heard=1;clearTimeout(wait);if(sunUp){sunUp=false;draw()}$('#live').innerHTML=`<p class="note" style="margin:0;text-align:center">${t('flat')}</p>`}
 smooth=smooth===null?h:smooth+(((h-smooth+540)%360)-180)*.25;
 $('#dial').setAttribute('transform',`rotate(${-smooth} 150 150)`);
 const df=((QIBLA-smooth)%360+540)%360-180,on=Math.abs(df)<4;
 $('.dialbox').classList.toggle('on',on);$('#deg').textContent=Math.round(Math.abs(df))+'°';
 const say=t(on?'found':df>0?'turnR':'turnL');if($('#qsay').textContent!==say)$('#qsay').textContent=say}
function stopLive(){if(listening)for(const n of['deviceorientation','deviceorientationabsolute'])removeEventListener(n,onTurn);listening=false;heard=0;smooth=null;clearTimeout(wait)}
const noLive=()=>{if(heard)return;stopLive();const b=$('#live');if(b)b.innerHTML=`<div class="empty"><p>${t('nolive')}</p></div>`};
async function startLive(){
 const D=window.DeviceOrientationEvent;if(!D)return noLive();
 let ok=true;if(D.requestPermission){try{ok=await D.requestPermission()==='granted'}catch{ok=false}}
 if(!ok)return noLive();
 stopLive();listening=true;for(const n of['deviceorientation','deviceorientationabsolute'])addEventListener(n,onTurn);wait=setTimeout(noLive,2500)}

const clock=()=>fmt('en-GB',{timeZone:TZ,hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date());
function left(){const c=$('#clock'),z=$('#cd');if(c)c.textContent=clock();const e=$('#left');if(!e&&!z)return;const n=nextPrayer(cfg),x=Math.max(0,Math.ceil((n.at-Date.now())/1e3)),h=x/3600|0,m=(x%3600)/60|0;
 if(z){z.textContent=`${h}:${String(m).padStart(2,'0')}:${String(x%60).padStart(2,'0')}`;const w=mins(new Date());$('#hand').setAttribute('transform',`rotate(${ang(w)} 195 172)`);$('#togo').setAttribute('d',arc(w,mins(n.at),117));return}
 e.innerHTML=`${pname(n.k,ymd(n.at))} ${t('after')} <span class="num">${h?h+':'+String(m).padStart(2,'0'):m}:${String(x%60).padStart(2,'0')}</span>`}
function draw(){
 document.documentElement.lang=lang;document.documentElement.dir='rtl';
 $('#view').innerHTML=(V[view]||V.custom)();
 const mini=view==='plumbers'||view==='directory';document.body.classList.toggle('pros',mini);$('#tabs').innerHTML=mini?prosTabs():['home','news','directory','prayer','emergency'].filter(k=>!cfg.hide?.includes(k)).map(k=>`<a href="#${k}"${k==='emergency'?' class="sos"':''}${view===k?' aria-current="page"':''}><span>${ico(k)}</span>${t(k)}</a>`).join('');left()}
// كل صفحة بتتذكر وين كنت فيها: رجوع بيوصلك لنفس المكان، وصفحة جديدة بتبدأ من فوق
history.scrollRestoration='manual';const trail=[],spot=[];let at=-1;
function step(){if(at>=0)spot[at]=scrollY;const i=history.state?.i;if(i>=0&&i<trail.length&&i!==at){at=i;return spot[i]||0}if(i!==at||i===undefined){at++;trail.length=spot.length=at;history.replaceState({i:at},'')}trail[at]=location.hash||'#home';return 0}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute('href');if(h===(location.hash||'#home')){e.preventDefault();scrollTo({top:0,behavior:'smooth'})}else if(a.classList.contains('back')&&trail[at-1]===h){e.preventDefault();history.back()}});
function route(){const y=step();let h=location.hash.slice(1);const prev=view+'/'+psub.join('/'),parts=h.split('/').map(x=>{try{return decodeURIComponent(x)}catch{return x}});psub=[];
 if(['plumbers','demo','directory'].includes(parts[0])){const k=parts[1]||'';if(pbase!==parts[0]){pq='';ponly=false}pbase=parts[0];psub=k?parts.slice(1):[];ponly=ponly&&['all','t','g'].includes(k);h=parts[0]==='directory'?'directory':'plumbers'}
 const n=(VIEWS.includes(h)&&!cfg.hide?.includes(h))||secs.some(s=>s.id===h&&!s.hidden)?h:'home',ch=n+'/'+psub.join('/')!==prev;if(n!==view){pq='';hq=''}view=n;if(ch){dayOff=0;sunUp=false;stopLive()}draw();if(ch)scrollTo(0,y)}
// بيانات جديدة وصلت: ما منلمس فورم حدا عم يكتب فيه
function refresh(){if(document.activeElement?.id==='hq'&&hasFind()){$('#hbody').innerHTML=homeMain();return}if(document.activeElement?.id==='pq')prosUpdate();else if(view!=='report')draw()}

document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if('lang'in d){lang=lang==='ar'?'he':'ar';mem.set('lang',lang);draw()}
 else if('sun'in d){stopLive();sunUp=!sunUp;draw()}
 else if('live'in d)startLive();

 else if(d.day){dayOff=Math.max(-30,Math.min(365,dayOff+ +d.day));draw();$(`[data-day="${d.day}"]`).focus()}
 else if(d.rk){rep.kind=d.rk;press(b);saveRep()}
 else if('copy'in d){try{await navigator.clipboard.writeText(repText());toast(t('copied'))}catch{toast(t('nocopy'))}}
});
const press=b=>b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
const saveRep=()=>{mem.set('report',rep);$('#msg').textContent=repText()};
document.addEventListener('input',e=>{const x=e.target;
 if(x.id==='hq'){hq=x.value;$('#hbody').innerHTML=homeMain()}
 else if(x.id==='r-where'||x.id==='r-details'){rep[x.id.slice(2)]=x.value;saveRep()}});
document.addEventListener('submit',e=>e.preventDefault());
document.addEventListener('click',e=>{if(e.target.closest('[data-look]')&&['settings','about'].includes(view))draw()});
addEventListener('hashchange',route);route();
let lastKey='',tick=0;setInterval(left,1000);setInterval(()=>{const k=ymd()+nextPrayer(cfg).k;if(lastKey&&k!==lastKey&&(view==='home'&&!hq||view==='prayer'))draw();else if(view==='qibla'&&!sunUp&&!heard&&++tick%20===0)draw();lastKey=k},15000);

// المحتوى كله في data/content.json، وتطبيق الأدمن هو اللي بيكتب عليه.
let raw='';const ORIG={ar:{...T.ar},he:{...T.he}};
function use(txt){if(txt===raw)return;const c=JSON.parse(txt);raw=txt;posts=(c.posts||[]).filter(live).sort((a,b)=>b.at-a.at);places=(c.places||[]).filter(live);secs=c.sections||[];cfg=c.config||{};state='on';mem.set('content',txt);
 for(const l of['ar','he'])for(const k in BUILTIN)T[l][k]=cfg.titles?.[k]?.[l]||ORIG[l][k];
 const want=location.hash.slice(1);if(view!==want&&secs.some(s=>s.id===want))route();else if(!VIEWS.includes(view)&&!secs.some(s=>s.id===view&&!s.hidden)||cfg.hide?.includes(view)){location.hash='home';route()}else refresh()}
let loading=null;
const load=()=>loading||=(async()=>{try{const x=await fetch('data/content.json?t='+Math.floor(Date.now()/3e4),{cache:'no-store',signal:AbortSignal.timeout?.(12000)});setOff(false);if(!x.ok)throw 0;use(await x.text())}catch(e){if(e)setOff(true);if(state==='loading'){state='off';refresh()}}finally{loading=null}})();
retryNet=load;
try{const c=mem.get('content');if(c)use(c)}catch{}
load();setInterval(()=>document.hidden||load(),3e5);
// منجهّز الأيقونات بالخلفية، عشان الصفحات تفتح كاملة على طول
const warm=[];async function warmUp(){const first=[...Object.values(BUILTIN),...Object.values(GPH),...Object.values(KICON)].map(phk).filter(Boolean),l=[...new Set([...first,...PH])];let i=0,box=null;try{box=await caches.open('kq-img-1')}catch{}
 const go=async()=>{for(let n;n=l[i++];){const u='icons/s/'+n+'.webp';try{if(i<=40){const im=new Image();im.src=u;warm.push(im);await im.decode()}if(box&&!await box.match(u))await box.add(u)}catch{}}};go();go();go()}
addEventListener('load',()=>setTimeout(warmUp,600));
if('serviceWorker'in navigator){const S=navigator.serviceWorker,had=!!S.controller;let reg;S.register('sw.js').then(r=>reg=r).catch(()=>{});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){load();reg?.update().catch(()=>{})}});
 // نسخة جديدة: إذا التطبيق لسا فاتح بنحدّث لحالنا، وإلا منعرض زر
 S.addEventListener('controllerchange',()=>{if(!had)return;if(document.hidden||performance.now()<8000&&scrollY<60&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName))location.reload();else{hasNew=true;netBar()}})}
