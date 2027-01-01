// أدوات مشتركة بين تطبيق الناس وتطبيق الأدمن
const $=(s,r=document)=>r.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const mem={get(k,d){try{return JSON.parse(localStorage.getItem('kq.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('kq.'+k,JSON.stringify(v))}catch{}}};
let lang=mem.get('lang','ar');
const t=k=>T[lang][k],tx=(o,k)=>lang==='he'&&o[k+'He']||o[k]||o[k+'He']||'',nm=o=>o[lang]||o.ar;
const loc=()=>lang==='he'?'he-IL':'ar-u-nu-latn',fd=(s,o)=>fmt(loc(),{timeZone:'UTC',...o}).format(new Date(s+'T12:00:00Z'));
const longDay=s=>fd(s,{weekday:'long',day:'numeric',month:'long'}),hijri=(s,shift)=>fmt(lang==='he'?'he-u-ca-islamic-umalqura-nu-latn':'ar-u-ca-islamic-umalqura-nu-latn',{timeZone:'UTC',day:'numeric',month:'long',year:'numeric'}).format(new Date(addDays(s,shift)+'T12:00:00Z'));
const stamp=ms=>fmt(loc(),{timeZone:TZ,day:'numeric',month:'long',hour:'2-digit',minute:'2-digit',hour12:false}).format(ms);
// أرقام عربية (٠١٢) بتصير عادية عشان الاتصال يشتغل
const dig=s=>String(s??'').replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776);
const telHref=n=>'tel:'+dig(n).replace(/[^\d*+#]/g,'').replace(/#/g,'%23'),wa=n=>{const d=dig(n).replace(/\D/g,'');return 'https://wa.me/'+(d[0]==='0'?'972'+d.slice(1):d)};
const callBtn=n=>`<a class="call" href="${esc(telHref(n))}" aria-label="${t('call')} ${esc(n)}">${ico('phone')}<span class="num">${esc(n)}</span></a>`;
const pname=(k,day)=>k==='dhuhr'&&new Date(day+'T12:00:00Z').getUTCDay()===5?t('jumua'):t(k);
let tm;const toast=s=>{const e=$('#toast');e.textContent=s;e.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>e.classList.remove('on'),2600)};
const LOGO='<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#c9e7d3" d="M24 1l6.7 6.800H40V17l7 7-7 7v9.200h-9.300L24 47l-6.7-6.800H8V31l-7-7 7-7V7.800h9.300z"/><path fill="#2f6f4c" d="M11 36V22h7.500V13h11v6H37v17z"/><path fill="#ffffff" d="M13.500 25h2.500v3h-2.500zM13.500 30.500h2.500v3h-2.500zM21 16h2.500v3H21zM25 16h2.500v3H25zM21 21.500h2.500v3H21zM25 21.500h2.500v3H25zM22 36v-6h4.500v6zM32 22h2.500v3H32zM32 27.500h2.500v3H32z"/></svg>';
const li=k=>`<span class="li"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${LI[k]||LI.star}</svg></span>`;
const langBtn=()=>`<button class="lang" data-look aria-label="${t('look')}"><svg class="ico sun" viewBox="0 0 24 24" aria-hidden="true">${LI.sun}</svg><svg class="ico moon" viewBox="0 0 24 24" aria-hidden="true">${LI.moon}</svg></button><button class="lang" data-lang lang="${lang==='ar'?'he':'ar'}">${t('other')}</button>`;
// فاتح أو داكن بكبسة. لحد أول كبسة منمشي مع إعداد التلفون.
T.ar.look='فاتح أو داكن';T.he.look='בהיר או כהה';
const isDark=()=>{const m=mem.get('look',{}).mode;return m?m==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
function applyLook(){document.documentElement.dataset.theme=isDark()?'dark':'light';const m=$('meta[name=theme-color]');if(m)m.content=getComputedStyle(document.body).backgroundColor}
document.addEventListener('click',e=>{if(e.target.closest('[data-look]')){mem.set('look',{mode:isDark()?'light':'dark'});applyLook()}});
applyLook();matchMedia('(prefers-color-scheme:dark)').addEventListener('change',applyLook);
const KINDS=['food','shop','garage','health','pharmacy','school','service','transport','city'];
const KICON={food:'plate',shop:'shop',garage:'car',health:'hospital',pharmacy:'pill',school:'school',service:'bank',transport:'bus',city:'city'};
const BUILTIN={news:'news',plumbers:'briefcase',directory:'directory',prayer:'mosque',qibla:'kaaba',report:'megaphone',emergency:'siren',history:'scroll'};
const ICONS='worker saw hammer snow window truck plant tv chair ladder chain burger wrap burrito pizza falafel sushi coffee chicken steak icecream bread pasta pot cooking drink salad cake plate grapes books cart shop shirt dress shoe mobile laptop gem barber beauty flowers gift sofa car wheel fuel electric plug light wrench tools toolbox water brick paint house key tooth hospital doctor pill school backpack bank money post bus city phone mosque kaaba ball paw broom megaphone news calendar camera heart baby siren scroll directory briefcase star info'.split(' ');
// أيقونات مجسّمة بـicons/k (Fluent Emoji من Microsoft، رخصة MIT)، والأسماء القديمة بتوصل لأقرب أيقونة
const PH=new Set('plumber electric paint build contractor tiles gypsum wood metal alu ac roof solar fix clean garden lock lawyer accountant tax bookkeep mortgage insure estate notary engineer architect survey interior appraise physio psych diet speecht ot nurse elder vet tutor driving coach translate babysit dev graphic market photo pc tech print barber beauty catering cake sew music flowers mechanic carwash tow driver move plumbers news mosque kaaba siren report history directory city bank hospital pharmacy school books tooth garage bus shop wrap burrito burger coffee chicken drink pot plate pasta falafel icecream steak pizza bread sushi shoe gem gift ball calendar cart star shirt dress heart phone water power police fire chair ladder chain salad grapes mobile wheel fuel light tools house doctor backpack money post baby info tv'.split(' ')),PA={"worker":"contractor","saw":"wood","hammer":"metal","snow":"ac","window":"alu","truck":"move","plant":"garden","sofa":"interior","cooking":"catering","food2":"diet","laptop":"dev","car":"garage","plug":"electric","wrench":"plumber","toolbox":"plumbers","briefcase":"plumbers","brick":"build","key":"lock","pill":"pharmacy","broom":"clean","camera":"photo","scroll":"history","megaphone":"report","paw":"vet","arch":"architect","law":"lawyer"};
const BASE=location.pathname.includes('/admin/')?'../':'',phk=k=>PH.has(k)?k:PH.has(PA[k])?PA[k]:'',pimg=(n,c='i3 pc',big)=>`<img class="${c}" src="${BASE}icons/${big?'k':'s'}/${n}.webp" alt="" width="300" height="300">`,img=(k,c='')=>phk(k)?pimg(phk(k),'i3 pc '+c):`<img class="i3 ${c}" src="${BASE}icons/i/${ICONS.includes(k)?k:'star'}.webp" alt="" width="56" height="56">`;
const onePic=p=>p.photo||p.cover||p.photos?.[0]||'',photo=p=>/^data\/img\/[\w.-]+$/.test(onePic(p))?BASE+onePic(p):''; // صورة وحدة لكل محل أو مهني
const pic=p=>photo(p)?`<img class="i3 ph" src="${photo(p)}" alt="" loading="lazy">`:img(p.icon||DTYPES.find(x=>x.id===p.trade)?.icon||KICON[p.kind]||'star');
// أنواع المحلات بالدليل: [قسم، معرّف، عربي، عبري، أيقونة، كلمات للبحث]
const DTYPES=[["food", "restaurant", "مطعم", "מסעדה", "plate", "اكل أكل غدا عشا אוכל"],
["food", "shawarma", "شاورما وفلافل", "שווארמה ופלאפל", "wrap", "ساندويش حمص חומוס"],
["food", "burger", "برغر", "המבורגר", "burger", "همبرغر"],
["food", "pizza", "بيتزا", "פיצה", "pizza", ""],
["food", "grill", "مشاوي", "על האש", "steak", "كباب لحمة شواء בשרים"],
["food", "coffee", "كافيه", "בית קפה", "coffee", "قهوة مقهى קפה"],
["food", "sweets", "حلويات", "ממתקים", "cake", "كنافة بقلاوة كعك עוגות כנאפה"],
["food", "bakery", "مخبز", "מאפייה", "bread", "خبز فرن معجنات לחם"],
["food", "icecream", "بوظة وعصير", "גלידה ומיצים", "icecream", "ايسكريم كوكتيل"],
["shop", "super", "سوبرماركت", "סופרמרקט", "cart", "بقالة دكانة מכולת"],
["shop", "butcher", "ملحمة", "אטליז", "steak", "لحمة دجاج جزار בשר"],
["shop", "veg", "خضار وفواكه", "ירקות ופירות", "grapes", "خضرة"],
["shop", "clothes", "ملابس", "בגדים", "dress", "اواعي فساتين ازياء אופנה"],
["shop", "shoes", "أحذية", "נעליים", "shoe", "كنادر بوابيج"],
["shop", "phones", "تلفونات", "טלפונים", "mobile", "جوالات خلوي סלולר"],
["shop", "furniture", "أثاث وبيت", "רהיטים ובית", "sofa", "كنب موبيليا مفروشات"],
["shop", "hardware", "عدد ومواد بناء", "כלי עבודה וחומרי בניין", "tools", "دهان حديد"],
["shop", "gifts", "هدايا وألعاب", "מתנות וצעצועים", "gift", ""],
["shop", "jewel", "ذهب ومجوهرات", "תכשיטים", "gem", "صايغ זהב"],
["shop", "stationery", "قرطاسية وكتب", "ספרים וכלי כתיבה", "books", "مكتبة دفاتر"],
["garage", "fix", "كراج تصليح", "מוסך", "garage", "ميكانيكي سيارات"],
["garage", "tires", "بناشر وعجال", "צמיגים", "wheel", "بنشر פנצ׳ר"],
["garage", "autoelec", "كهربا سيارات", "חשמל רכב", "electric", "بطارية"],
["garage", "parts", "قطع غيار", "חלפים", "tools", ""],
["garage", "wash", "غسيل سيارات", "שטיפת רכב", "carwash", ""],
["garage", "gas", "محطة وقود", "תחנת דלק", "fuel", "بنزين سولار"],
["health", "clinic", "عيادة وصندوق مرضى", "מרפאה וקופת חולים", "hospital", "كلاليت مكابي مئوحيدت لئوميت כללית מכבי"],
["health", "dentist", "أسنان", "רופא שיניים", "tooth", "دكتور سنان"],
["health", "doctor", "طبيب خاص", "רופא פרטי", "doctor", "دكتور اخصائي"],
["health", "mother", "أم وطفل", "טיפת חלב", "baby", "تطعيم"],
["school", "kinder", "روضات وحضانات", "גנים ומעונות", "baby", "بستان"],
["school", "primary", "مدرسة ابتدائية", "בית ספר יסודי", "school", ""],
["school", "high", "إعدادي وثانوي", "חטיבה ותיכון", "backpack", "مدرسة"],
["school", "center", "مركز تعليمي", "מרכז לימודים", "books", "دورات قران معهد קורסים"],
["service", "banks", "بنك", "בנק", "bank", "صراف"],
["service", "postal", "بريد", "דואר", "post", "طرود חבילות"],
["service", "gym", "رياضة ونادي", "חדר כושר וספורט", "ball", "جيم"],
["service", "hall", "قاعة أفراح", "אולם אירועים", "music", "عرس مناسبات"],
["transport", "buses", "باصات", "אוטובוסים", "bus", ""],
["transport", "taxi", "تكسي", "מונית", "driver", "تاكسي سيارة اجرة"],
["transport", "rent", "تأجير سيارات", "השכרת רכב", "key", "השכרה"],
["city", "dept", "أقسام البلدية", "מחלקות העירייה", "city", "بلدية עירייה"],
["city", "welfare", "رفاه وخدمات اجتماعية", "רווחה", "heart", ""],
["city", "mosques", "مساجد", "מסגדים", "mosque", "جامع"],
["city", "culture", "ثقافة ومكتبة عامة", "תרבות וספרייה", "books", "مركز جماهيري מתנ״ס"]].map(([g,id,title,titleHe,icon,words])=>({g,id:'d-'+id,title,titleHe,icon,words}));
const live=p=>!p.hidden&&(!p.until||p.until>=ymd());
// مجموعات المهن، وبعدها المهن: [مجموعة، معرّف، عربي، عبري، أيقونة، كلمات بيكتبها الناس بالبحث]
const GROUPS=[["home", "بيت وبناء", "בית ובנייה", "house"],
["law", "قانون ومال", "משפט וכספים", "law"],
["eng", "هندسة وتصميم", "הנדסה ועיצוב", "arch"],
["health", "صحة وعلاج", "בריאות וטיפול", "nurse"],
["edu", "تعليم وتدريب", "הוראה והדרכה", "tutor"],
["digital", "كمبيوتر وإعلام", "מחשבים ומדיה", "laptop"],
["event", "جمال ومناسبات", "יופי ואירועים", "barber"],
["auto", "سيارات ونقل", "רכב והובלה", "car"]].map(([id,title,titleHe,icon])=>({id,title,titleHe,icon}));
const TRADES=[["home", "plumber", "سباك", "אינסטלטור", "wrench", "سباكة مي ميه ماء تسريب حنفية مجاري انسداد حمام سخان بويلر מים נזילה סתימה ברז דוד"],
["home", "electric", "كهربائي", "חשמלאי", "electric", "كهربا كهرباء ضو اضاءة قصر فيوز لوحة חשמל תאורה קצר"],
["home", "paint", "دهّان", "צבעי", "paint", "دهان بويا طلاء رطوبة צבע רטיבות"],
["home", "build", "بنّا", "בנאי", "brick", "بناء باطون ترميم عمار קבלן שיפוצים בנייה"],
["home", "contractor", "مقاول", "קבלן", "worker", "مقاولات عمار ترميم بناء שיפוצים"],
["home", "tiles", "بلّاط", "רצף", "tiles", "بلاط سيراميك ריצוף קרמיקה"],
["home", "gypsum", "جبص وقصارة", "גבס וטיח", "tools", "جبس ديكور سقف قصير طراشة תקרה"],
["home", "wood", "نجّار", "נגר", "saw", "خشب مطبخ خزانة باب נגרות מטבח ארון"],
["home", "metal", "حدّاد", "מסגר", "hammer", "حديد درابزين بوابة لحام מסגרות שער ברזל"],
["home", "alu", "ألمنيوم وزجاج", "אלומיניום וזכוכית", "window", "شباك المنيوم زجاج תריס חלון"],
["home", "ac", "تكييف وتبريد", "מיזוג וקירור", "snow", "مكيف مزجان ثلاجة برودة מזגן מקרר"],
["home", "roof", "عزل وأسطح", "איטום וגגות", "roof", "عزل زفتة سطح دلف زقت מים גג"],
["home", "solar", "طاقة شمسية", "אנרגיה סולארית", "sun", "سولار لوحات شمسي סולארי"],
["home", "fix", "تصليح أجهزة", "תיקון מכשירים", "tv", "غسالة تلفزيون فرن جلاية מכונת כביסה תנור"],
["home", "clean", "تنظيف", "ניקיון", "broom", "نظافة سجاد ניקוי"],
["home", "garden", "حدائق وزراعة", "גינון", "plant", "شجر عشب حديقة גינה עצים"],
["home", "lock", "مفاتيح وأقفال", "מנעולן", "key", "مفتاح قفل باب מפתח מנעול דלת"],
["law", "lawyer", "محامي", "עורך דין", "law", "محاماة محكمة قضية عقد طلاق حادث משפט חוזה תביעה"],
["law", "accountant", "محاسب", "רואה חשבון", "calc", "محاسبة حسابات مصلحة ضريبة حساب רו\"ח חשבונות"],
["law", "tax", "مستشار ضريبي", "יועץ מס", "tax", "ضريبة دخل ارجاع ضريبي معاش החזר מס הכנסה"],
["law", "bookkeep", "مسك دفاتر ومعاشات", "הנהלת חשבונות ושכר", "contract", "دفاتر معاشات تلوش שכר תלוש"],
["law", "mortgage", "مستشار مشكنتا وقروض", "יועץ משכנתאות", "loan", "مشكنتا قرض بنك تمويل משכנתא הלוואה"],
["law", "insure", "وكيل تأمين", "סוכן ביטוח", "shield", "تأمين سيارة بيت حياة ביטוח"],
["law", "estate", "وسيط عقارات", "מתווך נדל\"ן", "estate", "دلال بيت ارض شقة ايجار דירה מגרש"],
["law", "notary", "كاتب عدل", "נוטריון", "notary", "نوتريون توكيل تصديق ייפוי כוח"],
["eng", "engineer", "مهندس بناء", "מהנדס בניין", "worker", "هندسة مخطط ترخيص קונסטרוקציה היתר"],
["eng", "architect", "مهندس معماري", "אדריכל", "arch", "تخطيط تصميم خرائط رخصة תכנון תוכנית"],
["eng", "survey", "مسّاح", "מודד", "survey", "مساحة ارض طابو קרקע מדידה"],
["eng", "interior", "مصمم داخلي", "מעצב פנים", "sofa", "ديكور تصميم بيت עיצוב"],
["eng", "appraise", "مخمّن عقارات", "שמאי מקרקעין", "ruler", "تخمين تثمين ارض שמאות"],
["health", "physio", "علاج طبيعي", "פיזיותרפיה", "physio", "فيزيوترابيا ظهر رقبة مساج גב"],
["health", "psych", "معالج نفسي", "פסיכולוג", "mind", "نفسي استشارة עזרה נפשית"],
["health", "diet", "أخصائي تغذية", "דיאטנית", "food2", "رجيم دايت وزن דיאטה"],
["health", "speecht", "علاج نطق", "קלינאית תקשורת", "speech", "نطق لغة اطفال דיבור"],
["health", "ot", "علاج وظيفي", "ריפוי בעיסוק", "heart", "وظائفي اطفال עיסוק"],
["health", "nurse", "تمريض بيتي", "אחות עד הבית", "nurse", "ممرض ممرضة ابرة ضغط אח"],
["health", "elder", "رعاية كبار السن", "טיפול בקשישים", "elder", "ختيار مسن סיעוד"],
["health", "vet", "طبيب بيطري", "וטרינר", "paw", "حيوانات قطة كلب חיות"],
["edu", "tutor", "معلم خصوصي", "מורה פרטי", "tutor", "دروس رياضيات انجليزي بجروت שיעורים בגרות"],
["edu", "driving", "معلم سواقة", "מורה נהיגה", "drive", "سياقة تستات رخصة נהיגה טסט"],
["edu", "coach", "مدرب رياضة", "מאמן כושר", "gym", "لياقة جيم كوتش אימון"],
["edu", "translate", "مترجم", "מתרגם", "lang", "ترجمة عبري انجليزي תרגום"],
["edu", "babysit", "حضانة ورعاية أطفال", "מטפלת וגן ילדים", "baby", "حاضنة بيبي روضة ילדים"],
["digital", "dev", "مواقع وتطبيقات", "אתרים ואפליקציות", "code", "مبرمج برمجة موقع تطبيق תכנות"],
["digital", "graphic", "تصميم غرافيك", "עיצוב גרפי", "design", "شعار لوغو مصمم לוגו"],
["digital", "market", "تسويق رقمي", "שיווק דיגיטלי", "market", "سوشيال فيسبوك انستغرام اعلانات פרסום"],
["digital", "photo", "تصوير", "צילום", "camera", "مصور عرس فيديو צלם חתונה"],
["digital", "pc", "تصليح كمبيوتر وتلفونات", "תיקון מחשבים וטלפונים", "pc", "موبايل شاشة لابتوب מסך נייד"],
["digital", "tech", "كاميرات وإنترنت", "מצלמות ואינטרנט", "camera", "شبكة انذار مراقبة אזעקה רשת"],
["digital", "print", "طباعة ولافتات", "דפוס ושילוט", "print", "يافطة كروت مطبعة שלט"],
["event", "barber", "حلاق", "ספר", "barber", "حلاقة شعر لحية תספורת"],
["event", "beauty", "كوافير ومكياج", "שיער ואיפור", "beauty", "عروس اظافر مناكير صالون כלה ציפורניים"],
["event", "catering", "ضيافة وطبخ", "קייטרינג", "plate", "اكل كيترنغ عزومة حلويات אוכל"],
["event", "cake", "حلويات وكيك", "עוגות וקינוחים", "cake", "كعك عيد ميلاد יום הולדת"],
["event", "sew", "خياط", "תופר", "shirt", "خياطة تقصير فستان תפירה"],
["event", "music", "موسيقى وصوت", "מוזיקה והגברה", "music", "دي جي سماعات عرس תקליטן"],
["event", "flowers", "ورد وتنسيق", "פרחים ועיצוב", "flowers", "زهور باقة عرس זר"],
["auto", "mechanic", "ميكانيكي", "מכונאי רכב", "mech", "سيارة موتور كراج מוסך מנוע"],
["auto", "carwash", "غسيل سيارات", "שטיפת רכב", "wash", "بوليش تنظيف سيارة ניקוי"],
["auto", "tow", "سحب سيارات", "גרירה", "tow", "ونش جرار تعطلت גרר"],
["auto", "driver", "سائق وتوصيل", "נהג ומשלוחים", "bus", "تاكسي مواصلات توصيلة הסעות מונית"],
["auto", "move", "نقل أثاث", "הובלות", "truck", "نقليات عفش הובלה"]].map(([g,id,title,titleHe,icon,words])=>({g,id,title,titleHe,icon,words}));
T.ar.days7=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];T.he.days7=['ראשון','שני','שלישי','רביעי','חמישי','שישי','שבת'];

// شريط فوق القائمة: ما في إنترنت، أو في نسخة جديدة
Object.assign(T.ar,{net1:'ما في اتصال بالإنترنت',net2:'تأكد من الشبكة وحاول مرة ثانية. اللي انفتح قبل بيضل شغال.',net3:'حاول مرة ثانية',net4:'عم نجرّب…',net5:'رجع الاتصال',net6:'لسا ما في اتصال',new1:'في نسخة جديدة من التطبيق',new2:'حدّث'});
Object.assign(T.he,{net1:'אין חיבור לאינטרנט',net2:'בדקו את הרשת ונסו שוב. מה שכבר נפתח ימשיך לעבוד.',net3:'ניסיון חוזר',net4:'מנסים…',net5:'החיבור חזר',net6:'עדיין אין חיבור',new1:'יש גרסה חדשה של האפליקציה',new2:'עדכון'});
let netOff=false,hasNew=false,retryNet=async()=>navigator.onLine;
function netBar(){let e=$('#net');if(!netOff&&!hasNew){e?.remove();return}if(!e){e=document.createElement('div');e.id='net';e.setAttribute('role','alert');document.body.append(e)}
 e.className=netOff?'off':'';e.innerHTML=netOff?`<div><b>${t('net1')}</b><small>${t('net2')}</small></div><button data-net>${t('net3')}</button>`:`<div><b>${t('new1')}</b></div><button data-newver>${t('new2')}</button>`}
function setOff(x){if(netOff===x)return;netOff=x;netBar();if(!x)toast(t('net5'))}
addEventListener('offline',()=>setOff(true));addEventListener('online',()=>retryNet());
document.addEventListener('click',async e=>{const b=e.target.closest('#net button');if(!b)return;if('newver'in b.dataset)return location.reload();b.disabled=true;b.textContent=t('net4');await Promise.all([retryNet(),new Promise(r=>setTimeout(r,500))]);if(netOff){netBar();toast(t('net6'))}});
document.addEventListener('touchstart',()=>{},{passive:true}); // آيفون ما بيبيّن الكبسة بدونها
if(!navigator.onLine)setOff(true);
