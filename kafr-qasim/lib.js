// أدوات مشتركة بين تطبيق الناس وتطبيق الأدمن
const $=(s,r=document)=>r.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const mem={get(k,d){try{return JSON.parse(localStorage.getItem('kq.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('kq.'+k,JSON.stringify(v))}catch{}}};
let lang=mem.get('lang','ar');
const t=k=>T[lang][k],tx=(o,k)=>lang==='he'&&o[k+'He']||o[k]||o[k+'He']||'',nm=o=>o[lang]||o.ar;
const loc=()=>lang==='he'?'he-IL':'ar-u-nu-latn',fd=(s,o)=>new Intl.DateTimeFormat(loc(),{timeZone:'UTC',...o}).format(new Date(s+'T12:00:00Z'));
const longDay=s=>fd(s,{weekday:'long',day:'numeric',month:'long'}),hijri=(s,shift)=>new Intl.DateTimeFormat(lang==='he'?'he-u-ca-islamic-umalqura-nu-latn':'ar-u-ca-islamic-umalqura-nu-latn',{timeZone:'UTC',day:'numeric',month:'long',year:'numeric'}).format(new Date(addDays(s,shift)+'T12:00:00Z'));
const stamp=ms=>new Intl.DateTimeFormat(loc(),{timeZone:TZ,day:'numeric',month:'long',hour:'2-digit',minute:'2-digit',hour12:false}).format(ms);
const telHref=n=>'tel:'+String(n).replace(/[^\d*+#]/g,'').replace(/#/g,'%23'),wa=n=>{const d=String(n).replace(/\D/g,'');return 'https://wa.me/'+(d[0]==='0'?'972'+d.slice(1):d)};
const callBtn=n=>`<a class="call" href="${esc(telHref(n))}" aria-label="${t('call')} ${esc(n)}">${ico('phone')}<span class="num">${esc(n)}</span></a>`;
const pname=(k,day)=>k==='dhuhr'&&new Date(day+'T12:00:00Z').getUTCDay()===5?t('jumua'):t(k);
let tm;const toast=s=>{const e=$('#toast');e.textContent=s;e.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>e.classList.remove('on'),2600)};
const langBtn=()=>`<button class="lang" data-lang lang="${lang==='ar'?'he':'ar'}">${t('other')}</button>`;
const KINDS=['food','shop','garage','health','pharmacy','school','service','transport','city'];
const KICON={food:'plate',shop:'shop',garage:'car',health:'hospital',pharmacy:'pill',school:'school',service:'bank',transport:'bus',city:'city'};
const BUILTIN={news:'news',plumbers:'worker',directory:'directory',prayer:'mosque',qibla:'kaaba',report:'megaphone',emergency:'siren',history:'scroll'};
const ICONS='worker saw hammer snow window truck plant tv chair ladder chain burger wrap burrito pizza falafel sushi coffee chicken steak icecream bread pasta pot cooking drink salad cake plate grapes books cart shop shirt dress shoe mobile laptop gem barber beauty flowers gift sofa car wheel fuel electric plug light wrench tools toolbox water brick paint house key tooth hospital doctor pill school backpack bank money post bus city phone mosque kaaba ball paw broom megaphone news calendar camera heart baby siren scroll directory briefcase star info'.split(' ');
const BASE=location.pathname.includes('/admin/')?'../':'',img=(k,c='')=>`<img class="i3 ${c}" src="${BASE}icons/i/${ICONS.includes(k)?k:'star'}.webp" alt="" width="56" height="56">`;
const photo=p=>/^data\/img\/[\w.-]+$/.test(p.photo||'')?BASE+p.photo:'';
const pic=p=>photo(p)?`<img class="i3 ph" src="${photo(p)}" alt="" loading="lazy">`:img(p.icon||KICON[p.kind]||'star');
const live=p=>!p.hidden&&(!p.until||p.until>=ymd());
// آخر خانة: كلمات بيكتبها الناس لما يدوّروا على مشكلة
const TRADES=[['plumber','سباك','אינסטלטור','wrench','سباكة مي ميه ماء تسريب حنفية مجاري انسداد حمام سخان بويلر מים נזילה סתימה ברז דוד'],['electric','كهربائي','חשמלאי','electric','كهربا كهرباء ضو اضاءة قصر فيوز لوحة חשמל תאורה קצר'],['paint','دهّان','צבעי','paint','دهان بويا طلاء رطوبة צבע רטיבות'],['build','بنّا','בנאי','brick','بناء باطون ترميم عمار שיפוצים בנייה'],['tiles','بلّاط','רצף','tools','بلاط سيراميك قصارة ריצוף קרמיקה'],['wood','نجّار','נגר','saw','خشب مطبخ خزانة باب נגרות מטבח ארון'],['metal','حدّاد','מסגר','hammer','حديد درابزين بوابة لحام מסגרות שער ברזל'],['alu','ألمنيوم وزجاج','אלומיניום וזכוכית','window','شباك المنيوم زجاج תריס חלון'],['ac','تكييف وتبريد','מיזוג וקירור','snow','مكيف مزجان ثلاجة برودة מזגן מקרר'],['fix','تصليح أجهزة','תיקון מכשירים','tv','غسالة تلفزيون فرن جلاية מכונת כביסה תנור'],['clean','تنظيف','ניקיון','broom','نظافة سجاد ניקוי'],['move','نقل أثاث','הובלות','truck','نقليات عفش הובלה'],['garden','حدائق وزراعة','גינון','plant','شجر عشب حديقة גינה עצים'],['tech','كاميرات وإنترنت','מצלמות ואינטרנט','camera','شبكة انذار كمبيوتر מחשב אזעקה רשת'],['lock','مفاتيح وأقفال','מנעולן','key','مفتاح قفل باب מפתח מנעול דלת']].map(([id,title,titleHe,icon,words])=>({id,title,titleHe,icon,words}));
T.ar.days7=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];T.he.days7=['ראשון','שני','שלישי','רביעי','חמישי','שישי','שבת'];
