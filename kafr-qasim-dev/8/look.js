// نسخة 8، المحادثة: التطبيق بيسأل وبيجاوب برسائل. كل الأجوبة من محتوى التطبيق نفسه.
Object.assign(T.ar,{hi1:'أهلًا! أنا تطبيق كفر قاسم.',hi2:'اكتبلي شو بدك، أو اختار من تحت.',nx8:'الصلاة الجاية',cw:'اكتب: سباك، صيدلية، كراج…',send:'ابعت',opn:'افتح القسم',wh:'شو بدك بالزبط؟',whk:'عن شو بتدوّر؟',whr:'شو المشكلة؟',whw:'وين بالزبط؟ اكتبلي اسم الشارع أو قريب من شو.',rdy:'البلاغ جاهز. التطبيق ما ببعته لحاله: اتصل واقرأه، أو انسخه.',sos8:'اتصل هلأ. اكبس على الرقم:',fnd:'هاي اللي لقيته:',nf:'ما لقيت إشي بهاي الكلمة. جرّب كلمة ثانية، أو اختار من هون:',q157:'القبلة من كفر قاسم على 157° من الشمال، يعني جنوب شرق ومايل للجنوب.',np:'لسا ما في حدا بهاي المهنة.',clr:'محادثة جديدة',wlc:'أهلًا وسهلًا! شو بدك؟',few:'هدول أول كم واحد:',lst8:'آخر الأخبار:',hst8:'من تاريخ البلد:',any8:'بدك إشي ثاني؟',me8:'إنت',app8:'التطبيق'});
Object.assign(T.he,{hi1:'שלום! אני האפליקציה של כפר קאסם.',hi2:'כתבו מה אתם צריכים, או בחרו מלמטה.',nx8:'התפילה הבאה',cw:'כתבו: אינסטלטור, בית מרקחת…',send:'שליחה',opn:'פתיחת המדור',wh:'מה בדיוק צריך?',whk:'מה מחפשים?',whr:'מה הבעיה?',whw:'איפה בדיוק? כתבו שם רחוב או ליד מה.',rdy:'הפנייה מוכנה. האפליקציה לא שולחת אותה: התקשרו והקריאו, או העתיקו.',sos8:'התקשרו עכשיו. לחצו על המספר:',fnd:'זה מה שמצאתי:',nf:'לא מצאתי כלום. נסו מילה אחרת, או בחרו מכאן:',q157:'הקיבלה מכפר קאסם היא 157° מהצפון, דרום־מזרח.',np:'אין עדיין אף אחד במקצוע הזה.',clr:'שיחה חדשה',wlc:'אהלן! מה צריך?',few:'הנה הראשונים:',lst8:'חדשות אחרונות:',hst8:'מתולדות העיר:',any8:'צריך עוד משהו?',me8:'אתם',app8:'האפליקציה'});
let log8=[],pend='';
const say=(x,c='')=>`<div class="bb ${c}">${x}</div>`,chip8=(k,l,ph='')=>`<button data-ask="${esc(k)}">${ph?pimg(ph):''}${esc(l)}</button>`,chips8=x=>`<div class="ch8">${x}</div>`;
const menu8=()=>chips8(shown().map(s=>chip8(s.id,s.name,phk(secIcon(s.id)))).join('')),open8=(h,l)=>`<a class="op8" href="${h}">${l||t('opn')}${ico('back')}</a>`;
const label8=k=>{const[a,b]=k.split(':');if(!b)return shown().find(s=>s.id===a)?.name||k;if(a==='g')return tx(GROUPS.find(g=>g.id===b),'title');if(a==='t')return tx(trades().find(r=>r.id===b)||{},'title');return t(b)};
function reply(e){const k=e.k;if(e.at){return say(t('whw'))}
 if(k==='@where')return say(t('rdy'))+say(esc([t('report1'),`${t('type')}: ${t(e.kind)}`,`${t('place')}: ${e.q}`].join('\n')),'pre')+`<div class="acts"><a class="btn main" href="tel:*3595">${ico('phone')}${t('callcity')}</a><button class="btn" data-copy>${ico('copy')}${t('copy')}</button></div>`;
 if(k==='@find'){const h=find8(e.q);return h.startsWith('<p class="empty"')?say(t('nf'))+menu8():say(t('fnd'))+`<div class="cd8">${h}</div>`}
 if(k==='@hi')return say(t('wlc'))+menu8();
 const[a,b]=k.split(':');
 if(a==='g')return say(t('wh'))+chips8(inG(b).map(r=>chip8('t:'+r.id,tx(r,'title'),tph(r))).join(''));
 if(a==='t'){const l=pros().filter(p=>p.trade===b);return l.length?say(t('fnd'))+`<div class="cd8">${l.slice(0,4).map(pcard).join('')}</div>${open8('#plumbers/t/'+encodeURIComponent(b),label8(k))}`:say(t('np'))}
 if(a==='k'){const l=places.filter(p=>p.kind===b);return say(t(l.length?'few':'nothing'))+`<div class="cd8">${l.slice(0,4).map(own).map(row).join('')}</div>${l.length>4?`<a class="op8" href="#directory" data-go="${b}">${t('all')} (${l.length})${ico('back')}</a>`:''}`}
 if(a==='r')return say(t('whw'));
 if(k==='prayer'){const n=nextPrayer(cfg),nd=ymd(n.at),pt=prayerTimes(nd,cfg);return say(`${t('nx8')}: <b>${pname(n.k,nd)} <span class="num">${hm(n.at)}</span></b>`)+`<div class="bb pt8">${NAMES.map(x=>`<div${x===n.k?' class="on"':''}><span>${pname(x,nd)}</span><b class="num">${hm(pt[x])}</b></div>`).join('')}</div>`+open8('#prayer')}
 if(k==='plumbers')return say(t('wh'))+chips8(GROUPS.map(g=>chip8('g:'+g.id,tx(g,'title'),GPH[g.id])).join(''))+open8('#plumbers');
 if(k==='directory')return say(t('whk'))+chips8(KINDS.filter(x=>places.some(p=>p.kind===x)).map(x=>chip8('k:'+x,t(x),phk(KICON[x]))).join(''))+open8('#directory');
 if(k==='emergency')return say(t('sos8'))+`<div class="sosgrid">${SOS.map(s=>`<a href="tel:${s[0]}">${pimg(s[3],'')}<b class="num">${s[0]}</b>${s[lang==='he'?2:1]}</a>`).join('')}</div>`+open8('#emergency');
 if(k==='report')return say(t('whr'))+chips8(['pothole','light','trash','sewage','animal','otherp'].map(x=>chip8('r:'+x,t(x))).join(''));
 if(k==='qibla')return say(t('q157'))+open8('#qibla',t('live'));
 if(k==='history'){const i=Math.floor(Date.now()/864e5)%HISTORY.length,h=HISTORY[i];return say(t('hst8'))+say(`<b class="num">${h[lang==='he'?1:0]}</b><br>${h[lang==='he'?3:2]}`)+open8('#history')}
 return (k==='news'?say(t('lst8')):'')+`<div class="cd8">${feed(k,3)}</div>`+open8('#'+k)}
// "وين في صيدلية قريبة؟": منجرّب الجملة، بعدها بدون كلام زايد، بعدها كلمة كلمة
const STOP8='وين في فيه بدي بدنا شو عندي عندكم لازم متى كيف رقم رقمك محل اقرب قريب قريبه هلا مفتوح لو سمحت ممكن الي هون مين بعرف عن على من יש לי אני צריך צריכה איפה מספר של קרוב פתוח'.split(' ');
function find8(q){const w=norm(q).replace(/[؟?!.,،]/g,' ').split(' ').filter(Boolean),c=w.filter(x=>x.length>2&&!STOP8.includes(x)),no='<p class="empty"';let h=no;for(const x of[q,c.join(' '),...c.slice().sort((a,b)=>b.length-a.length).flatMap(x=>x.startsWith('ال')?[x,x.slice(2)]:[x])]){if(!norm(x))continue;hq=x;h=homeFind();if(!h.startsWith(no))break}hq='';return h}
const turn8=(e,i)=>`<div class="me8" data-i="${i}"><span class="vh">${t('me8')}: </span>${esc(e.k[0]==='@'?e.q:label8(e.k))}</div><div class="bot8">${reply(e)}</div>`;
const hello8=()=>{const n=nextPrayer(cfg),nd=ymd(n.at);return `<div class="bot8">${say(`<b>${t('hi1')}</b> ${t('hi2')}`)}${say(`${t('nx8')}: <b>${pname(n.k,nd)} <span class="num">${hm(n.at)}</span></b><small id="left"></small>`)}${menu8()}</div>`};
homeMain=()=>hello8()+log8.map(turn8).join('')+(log8.length?`<div class="bot8">${say(t('any8'))}${menu8()}</div>`:'');
V.home=()=>`<header class="h8"><div class="wrap"><div class="top">${LOGO}<b>${t('app')}</b>${langBtn()}</div></div></header><div class="wrap"><div id="hbody" class="log8">${homeMain()}</div><p class="ft8">${log8.length?`<button data-clr>${t('clr')}</button>`:''}<a href="#about">${t('about')}</a></p>${devs()}</div><form class="cmp" id="cf"><input id="cq" autocomplete="off" enterkeyhint="send" placeholder="${t('cw')}" aria-label="${t('cw')}"><button aria-label="${t('send')}"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 5l-7 7 7 7"/></svg></button></form>`;
function add8(e){log8.push(e);const v=$('#cq')?.value||'';draw();if(v&&$('#cq'))$('#cq').value='';const m=document.querySelectorAll('.me8');m[m.length-1].scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});const l=$('#say8');l.textContent='';setTimeout(()=>l.textContent=m[m.length-1].nextElementSibling.innerText.slice(0,160),60)}
const has8=(s,l)=>l.some(x=>s.includes(norm(x)));
function ask8(txt){const s=norm(txt);if(!s)return;
 if(pend){rep.kind=pend;rep.where=txt;rep.details='';mem.set('report',rep);const kind=pend;pend='';return add8({k:'@where',q:txt,kind})}
 const sec=shown().find(x=>s===norm(x.name)||s===norm(x.name).replace(/^ال/,''));let k=sec?.id;
 if(!k&&has8(s,['اسعاف','شرطه','اطفاء','حريق','حريقه','نجده','אמבולנס','משטרה','כיבוי','שריפה']))k='emergency';
 if(!k&&has8(s,['صلاه','اذان','الفجر','الظهر','العصر','المغرب','العشاء','תפילה']))k='prayer';
 if(!k&&has8(s,['قبله','קיבלה']))k='qibla';if(!k&&has8(s,['حفره','ضو شارع','نفايات','بلاغ','זבל','בור בכביש']))k='report';
 if(!k&&has8(s,['اخبار','חדשות']))k='news';if(k&&!shown().some(x=>x.id===k))k='';
 if(!k){const r=trades().find(r=>norm(r.title)===s||norm(r.titleHe||'')===s);if(r&&!cfg.hide?.includes('plumbers'))k='t:'+r.id}
 if(!k&&/^(مرحبا|اهلا|هلا|سلام|السلام|صباح|مسا|שלום|היי|בוקר)/.test(s))k='@hi';
 add8(k&&k!=='@hi'?{k}:{k:k||'@find',q:txt})}
document.addEventListener('submit',e=>{if(e.target.id==='cf')ask8($('#cq').value.trim())});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if('ask'in b.dataset){const k=b.dataset.ask;pend=k.startsWith('r:')?k.slice(2):'';add8({k})}else if('clr'in b.dataset){log8=[];pend='';draw();scrollTo(0,0)}});
document.body.insertAdjacentHTML('beforeend','<div id="say8" class="vh" aria-live="polite"></div>');
// ما منمسح كلام حدا عم يكتب
const rf=refresh;refresh=()=>{if(view==='home'){$('#hbody').innerHTML=homeMain();left()}else rf()};
bar=(k,sub,cls='')=>`<header class="h8 in8 ${cls}"><div class="wrap"><div class="top"><a class="back" href="#home">${ico('back')}<span class="vh">${t('home')}</span></a>${img(secIcon(k))}<h1>${t(k)}</h1>${langBtn()}</div></div></header><div class="wrap"><p class="bb sb8">${t(sub)}</p></div>`;
boot();
