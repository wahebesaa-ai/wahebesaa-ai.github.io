{
let view='home',state='loading',posts=[],places=[],cfg={},dayOff=0,cat='all',sunUp=false,q='';
let rep=mem.get('report',{kind:'pothole',where:'',details:''}),mapsQ=s=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s+' כפר קאסם');
const VIEWS=['home','news','jobs','directory','prayer','qibla','report','emergency','history','about'];
const bar=(k,sub,cls='')=>`<header class="bar ${cls}"><div class="wrap"><div class="top"><a class="back" href="#home">${ico('back')}${t('home')}</a>${langBtn()}</div><h1>${t(k)}</h1><p>${t(sub)}</p></div></header>`;
const head=(k,to)=>`<div class="head"><h2>${t(k)}</h2><a href="#${to}">${t('all')}</a></div>`;

function post(p){
 const ttl=tx(p,'title'),body=tx(p,'body'),msg=[ttl,p.addr,body,p.phone].filter(Boolean).join('\n');
 return `<article class="post"><div class="meta">${p.urgent?`<span class="tag urgent">${t('urgent')}</span>`:''}<span>${stamp(p.at)}</span></div><h3>${esc(ttl)}</h3>${body?`<p>${esc(body)}</p>`:''}${p.addr?`<p>${esc(p.addr)}</p>`:''}<div class="acts">${p.phone?callBtn(p.phone):''}${p.phone&&p.type==='jobs'&&/^0?5|^9725/.test(p.phone.replace(/\D/g,''))?`<a class="btn" href="${esc(wa(p.phone))}">${ico('chat')}${t('wa')}</a>`:''}${p.addr?`<a class="btn" href="${esc(mapsQ(p.addr))}">${ico('map')}${t('map')}</a>`:''}<a class="btn" href="https://wa.me/?text=${encodeURIComponent(msg)}">${ico('chat')}${t('share')}</a></div></article>`}
function feed(type,n){
 if(state==='loading')return `<p class="empty">${t('loading')}</p>`;
 if(state==='off')return `<p class="empty">${t('offline')}</p>`;
 return posts.filter(p=>p.type===type).slice(0,n||200).map(post).join('')||`<p class="empty">${t('nothing')}</p>`}
const links=l=>l.map(s=>`<p><a style="display:inline-block;padding:9px 0" href="${s[2]}">${s[lang==='he'?1:0]}</a></p>`).join('');
const V={
home(){const now=new Date(),day=ymd(now),pt=prayerTimes(day,cfg),n=nextPrayer(cfg,now),nd=ymd(n.at);
 return `<header class="hero">${scene(pt,now)}<div class="in"><div class="top">${LOGO}<b>${t('app')}</b>${langBtn()}</div><div class="next"><p>${t('nextp')}: ${pname(n.k,nd)}</p><strong class="num">${hm(n.at)}</strong><p id="left"></p></div></div></header>
 <div class="prayers"><ol>${NAMES.filter(k=>k!=='sunrise').map(k=>`<li${k===n.k?' class="on"':''}>${pname(k,nd)}<b class="num">${hm(prayerTimes(nd,cfg)[k])}</b></li>`).join('')}</ol></div>
 <div class="wrap"><section style="margin-top:20px"><div class="tiles">${['news','jobs','directory','prayer','qibla','report','emergency','history'].map(k=>`<a href="#${k}"${k==='emergency'?' class="sos"':''}>${ico(k)}${t(k)}</a>`).join('')}</div></section>
 <section>${head('lastnews','news')}${feed('news',3)}</section>${posts.some(p=>p.type==='jobs')?`<section>${head('jobs','jobs')}${feed('jobs',3)}</section>`:''}<p style="margin-top:26px"><a href="#about" style="display:inline-block;padding:10px 0">${t('about')}</a></p></div>`},
news:()=>bar('news','newsSub')+`<div class="wrap"><section>${feed('news')}</section><section><h2>${t('sites')}</h2>${links(SITES)}</section></div>`,
jobs:()=>bar('jobs','jobsSub')+`<div class="wrap"><section>${feed('jobs')}</section></div>`,
directory:()=>bar('directory','dirSub')+`<div class="wrap" style="padding-top:18px"><input class="search" id="q" type="search" value="${esc(q)}" placeholder="${t('search')}" aria-label="${t('search')}"><div class="chips">${['all',...KINDS].map(k=>`<button data-cat="${k}" aria-pressed="${cat===k}">${k==='all'?t('everything'):t(k)}</button>`).join('')}</div><div id="list">${dir()}</div><p class="note">${t('verify')}</p></div>`,
prayer(){const now=new Date(),day=addDays(ymd(now),dayOff),pt=prayerTimes(day,cfg),n=nextPrayer(cfg,now);
 return bar('prayer','prayerSub')+`<div class="wrap" style="padding-top:18px"><div class="day"><button class="btn" data-day="-1">${t('prev')}</button><div><h2>${dayOff?longDay(day):t('today')}</h2><small>${dayOff?'':longDay(day)+'<br>'}${hijri(day,+cfg.hijri||0)}</small></div><button class="btn" data-day="1">${t('nextd')}</button></div><dl class="ptimes">${NAMES.map(k=>`<div class="${k==='sunrise'?'sun':k===n.k&&+pt[k]===+n.at?'on':''}"><dt>${pname(k,day)}</dt><dd><b class="num">${hm(pt[k])}</b></dd></div>`).join('')}</dl><p class="note">${t('pnote')}</p><p style="margin-top:18px"><a class="btn main" style="width:100%" href="#qibla">${ico('qibla')}${t('qibla')}</a></p></div>`},
qibla(){const s=sunPos(),up=s.alt>4,rot=sunUp&&up?-s.az:0,pt=(deg,R)=>{const x=(deg+rot)*Math.PI/180;return[(150+R*Math.sin(x)).toFixed(1),(150-R*Math.cos(x)).toFixed(1)]},df=((QIBLA-s.az+540)%360)-180;
 const lbl=(k,deg)=>{const[x,y]=pt(deg,112);return `<text x="${x}" y="${y}" dy="7" text-anchor="middle">${t(k)}</text>`},[sx,sy]=pt(s.az,86);
 return bar('qibla','qiblaSub')+`<div class="wrap" style="padding-top:20px"><div class="dialbox"><i class="tip"></i><svg class="dial" viewBox="0 0 300 300" role="img" aria-label="${t('qibla')} 157° ${t('qdir')}"><g id="dial"><circle cx="150" cy="150" r="142" class="d0"/><g class="d1">${Array.from({length:36},(_,i)=>{const A=pt(i*10,136),B=pt(i*10,i%9?129:124);return `<path d="M${A}L${B}"/>`}).join('')}</g>${lbl('N',0)+lbl('E',90)+lbl('S',180)+lbl('W',270)}<g transform="rotate(${QIBLA+rot} 150 150)"><path class="d2" d="M150 40l17 118q-17-10-34 0z"/><rect x="137" y="12" width="26" height="26" rx="3" class="d3"/><path d="M137 20h26" stroke="#ffd36b" stroke-width="3.5"/></g>${up?`<circle cx="${sx}" cy="${sy}" r="11" class="d4"/><text class="sm" x="${sx}" y="${sy}" dy="27" text-anchor="middle">${t('sun')}</text>`:''}<circle cx="150" cy="150" r="7" class="d5"/></g></svg></div>
 <div class="deg"><strong class="num" id="deg">157°</strong><p id="qsay" aria-live="polite">${t('qdir')}</p></div>
 <div id="live" style="margin-top:16px"><button class="btn main" style="width:100%" data-live>${ico('qibla')}${t('live')}</button></div>
 <section><h2>${t('byphone')}</h2><p style="margin-top:6px">${t('byphoneB')}</p></section><section><h2>${t('bysun')}</h2>${up?`<p style="margin-top:6px">${t(df<0?'sunL':'sunR')}<b class="num">${Math.round(Math.abs(df))}°</b></p><p class="note" style="margin:6px 0 12px">${t('sunon')}</p><button class="btn main" data-sun>${t(sunUp?'northbtn':'sunbtn')}</button>`:`<p style="margin-top:6px">${t('nosun')}</p>`}</section></div>`},
report:()=>bar('report','reportSub')+`<div class="wrap" style="padding-top:20px"><form id="rf"><fieldset><legend>${t('what')}</legend><div class="chips" style="margin:0">${['pothole','light','trash','sewage','animal','otherp'].map(k=>`<button type="button" data-rk="${k}" aria-pressed="${rep.kind===k}">${t(k)}</button>`).join('')}</div></fieldset><label>${t('where')}<input id="r-where" value="${esc(rep.where)}" placeholder="${t('whereph')}"></label><label>${t('details')}<textarea id="r-details" rows="3" placeholder="${t('detailsph')}">${esc(rep.details)}</textarea></label></form><section style="margin-top:24px"><h2 style="margin-bottom:10px">${t('preview')}</h2><div class="msg" id="msg">${esc(repText())}</div><div class="acts"><a class="btn main" href="tel:*3595">${ico('phone')}${t('callcity')} <span class="num">*3595</span></a><button class="btn" data-copy>${ico('copy')}${t('copy')}</button></div><p class="note">${t('rnote')}</p><p class="note" style="color:var(--redtext);font-weight:500">${t('danger')}</p></section></div>`,
history:()=>bar('history','historySub')+`<div class="wrap"><ol class="tl">${HISTORY.map(h=>`<li${h[4]?' class="mark"':''}><b class="num">${h[lang==='he'?1:0]}</b><p>${h[lang==='he'?3:2]}</p></li>`).join('')}</ol><section><h2>${t('srcs')}</h2>${links(HSRC)}</section></div>`,
emergency:()=>bar('emergency','sosSub','red')+`<div class="wrap"><section style="margin-top:20px"><div class="sosgrid">${SOS.map(s=>`<a href="tel:${s[0]}"><b class="num">${s[0]}</b>${s[lang==='he'?2:1]}</a>`).join('')}</div></section><section><h2>${t('more')}</h2>${LINES.map(row).join('')}</section><section><h2>${t('near')}</h2>${PLACES.filter(p=>p.k==='health'||p.k==='pharmacy'||p.tel==='*3595').filter(p=>p.tel).map(row).join('')}</section></div>`,
about:()=>`<header class="bar"><div class="wrap"><div class="top"><a class="back" href="#home">${ico('back')}${t('home')}</a>${langBtn()}</div><h1>${t('app')}</h1><p>${t('aboutT')}</p></div></header><div class="wrap"><section><p>${t('aboutB')}</p></section><section><h2>${t('homeT')}</h2><p style="margin-top:6px">${t('homeB')}</p></section><section><h2>${t('srcT')}</h2><p class="note" style="margin-top:6px">${t('verify')}</p>${links(SOURCES)}<p class="note">${t('pnote')}</p></section></div>`,
};
function row(p){const a=p.addr&&(Array.isArray(p.addr)?p.addr[lang==='he'?1:0]:p.addr);
 return `<div class="row"><div><b>${esc(nm(p))}</b>${p.note||p.noteL?`<small>${esc(p.note||p.noteL[lang==='he'?1:0])}</small>`:''}${p.check?`<small><span class="tag chk">${t('check')}</span></small>`:''}${a?`<small>${/^(كفر قاسم|כפר קאסם)$/.test(a)?esc(a):`<a href="${esc(mapsQ(Array.isArray(p.addr)?p.addr[1]:a))}">${esc(a)}</a>`}</small>`:''}${p.ext?`<small>${t('ext')} <span class="num">${p.ext}</span></small>`:''}${p.tel||p.nocall?'':`<small>${t('nophone')}</small>`}</div>${p.tel?callBtn(p.tel):''}</div>`}
const norm=s=>String(s).toLowerCase().replace(/[\u064b-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[-\s]+/g,' ').trim();
function dir(){
 const own=places.map(p=>({k:p.kind,ar:p.title||p.titleHe,he:p.titleHe||p.title,addr:p.addr,tel:p.phone,note:tx(p,'body'),check:p.check})),s=norm(q),w=s?s.split(' '):[];
 const l=[...own,...PLACES,...TRANSPORT].filter(p=>(cat==='all'||p.k===cat)&&w.every(x=>norm([p.ar,p.he,p.note,p.noteL,p.tel,p.addr,T.ar[p.k],T.he[p.k]].flat(2).join(' ')).includes(x)));
 if(!l.length)return `<p class="empty" style="margin-top:18px">${q?t('nores'):t('nothing')}</p>`;
 return KINDS.map(k=>[k,l.filter(p=>p.k===k)]).filter(x=>x[1].length).map(([k,x])=>`<div class="group"><h2>${t(k)}</h2>${x.map(row).join('')}</div>`).join('')}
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

function left(){const e=$('#left');if(!e)return;const n=nextPrayer(cfg),m=Math.ceil((n.at-Date.now())/6e4),h=m/60|0;e.textContent=`${t('after')} ${h?h+' '+t('h')+' ':''}${m%60?m%60+' '+t('m'):''}`}
function draw(){
 document.documentElement.lang=lang;document.documentElement.dir='rtl';
 $('#view').innerHTML=V[view]();
 $('#tabs').innerHTML=['home','news','directory','prayer','emergency'].map(k=>`<a href="#${k}"${k==='emergency'?' class="sos"':''}${view===k?' aria-current="page"':''}>${ico(k)}${t(k)}</a>`).join('');left()}
function route(){const h=location.hash.slice(1);const n=VIEWS.includes(h)?h:'home',ch=n!==view;view=n;if(ch){dayOff=0;sunUp=false;stopLive()}draw();if(ch)scrollTo(0,0)}
// بيانات جديدة وصلت: ما منلمس فورم حدا عم يكتب فيه
function refresh(){if(view==='directory'){if($('#list'))$('#list').innerHTML=dir()}else if(view!=='report')draw()}

document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if('lang'in d){lang=lang==='ar'?'he':'ar';mem.set('lang',lang);draw()}
 else if(d.cat){cat=d.cat;press(b);$('#list').innerHTML=dir()}
 else if('sun'in d){stopLive();sunUp=!sunUp;draw()}
 else if('live'in d)startLive();

 else if(d.day){dayOff=Math.max(-30,Math.min(365,dayOff+ +d.day));draw();$(`[data-day="${d.day}"]`).focus()}
 else if(d.rk){rep.kind=d.rk;press(b);saveRep()}
 else if('copy'in d){try{await navigator.clipboard.writeText(repText());toast(t('copied'))}catch{toast(t('nocopy'))}}
});
const press=b=>b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
const saveRep=()=>{mem.set('report',rep);$('#msg').textContent=repText()};
document.addEventListener('input',e=>{const x=e.target;
 if(x.id==='q'){q=x.value;$('#list').innerHTML=dir()}
 else if(x.id==='r-where'||x.id==='r-details'){rep[x.id.slice(2)]=x.value;saveRep()}});
document.addEventListener('submit',e=>e.preventDefault());
addEventListener('hashchange',route);route();
let lastKey='',tick=0;setInterval(()=>{left();const k=ymd()+nextPrayer(cfg).k;if(lastKey&&k!==lastKey&&(view==='home'||view==='prayer'))draw();else if(view==='qibla'&&!sunUp&&!heard&&++tick%20===0)draw();lastKey=k},15000);

// المحتوى كله في data/content.json، وتطبيق الأدمن هو اللي بيكتب عليه.
let raw='';
function use(txt){if(txt===raw)return;const c=JSON.parse(txt);raw=txt;posts=(c.posts||[]).sort((a,b)=>b.at-a.at);places=c.places||[];cfg=c.config||{};state='on';mem.set('content',txt);refresh()}
async function load(){try{const x=await fetch('data/content.json?t='+Math.floor(Date.now()/3e4),{cache:'no-store'});if(!x.ok)throw 0;use(await x.text())}catch{if(state==='loading'){state='off';refresh()}}}
try{const c=mem.get('content');if(c)use(c)}catch{}
load();setInterval(load,3e5);document.addEventListener('visibilitychange',()=>document.hidden||load());
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
