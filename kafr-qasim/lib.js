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
const KINDS=['food','shop','pro','health','pharmacy','school','service','transport','city'];
