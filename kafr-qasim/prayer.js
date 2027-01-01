// أوقات الصلاة لكفر قاسم: من تقويم المساجد (prayer-table.js)، أو حساب فلكي إذا الأدمن اختار method:'calc'.
const TZ='Asia/Jerusalem',LAT=32.1151,LON=34.9751,NAMES=['fajr','sunrise','dhuhr','asr','maghrib','isha'];
const FMT={},fmt=(l,o)=>FMT[l+JSON.stringify(o)]||=new Intl.DateTimeFormat(l,o); // عمل المنسّق بطيء، فمنحفظه
const F_DAY=fmt('en-CA',{timeZone:TZ,year:'numeric',month:'2-digit',day:'2-digit'}),F_HM=fmt('en-GB',{timeZone:TZ,hour:'2-digit',minute:'2-digit',hour12:false});
const ymd=(d=new Date())=>F_DAY.format(d);
const addDays=(s,n)=>{const d=new Date(s+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const hm=d=>F_HM.format(d);
const RAD=Math.PI/180,S=x=>Math.sin(x*RAD),C=x=>Math.cos(x*RAD);
function sun(ms){const D=ms/864e5+2440587.5-2451545,g=357.529+.98560028*D,q=280.459+.98564736*D,L=q+1.915*S(g)+.02*S(2*g),e=23.439-3.6e-7*D;
 let eq=(q-Math.atan2(C(e)*S(L),C(L))/RAD)%360;if(eq>180)eq-=360;if(eq<-180)eq+=360;return{dec:Math.asin(S(e)*S(L))/RAD,eq}} // eq بالدرجات
function prayerTimes(day,adj={}){
 const t0=Date.parse(day+'T00:00:00Z');
 if(adj.method!=='calc'){const o={},d=PRAYER_TABLE[Math.round((Date.parse('2028'+day.slice(4)+'T00:00:00Z')-Date.UTC(2028,0,1))/864e5)];NAMES.forEach((k,i)=>o[k]=new Date(t0+(d[i]-120+(+adj[k]||0))*6e4));return o} // 2028 سنة كبيسة
 const at=(side,alt)=>{let h=9.7;for(let i=0;i<3;i++){const{dec,eq}=sun(t0+h*36e5),a=typeof alt==='function'?alt(dec):alt;h=12-LON/15-eq/15+(side?side*Math.acos((S(a)-S(dec)*S(LAT))/(C(dec)*C(LAT)))/RAD/15:0)}return h};
 const h={fajr:at(-1,-18),sunrise:at(-1,-.833),dhuhr:at(0),asr:at(1,d=>Math.atan(1/(1+Math.tan(Math.abs(LAT-d)*RAD)))/RAD),maghrib:at(1,-.833),isha:at(1,-17)};
 const o={};for(const k of NAMES)o[k]=new Date(Math.round((t0+h[k]*36e5)/6e4)*6e4+(+adj[k]||0)*6e4);
 return o}
const QIBLA=(()=>{const f=21.4225,d=39.8262-LON;return(Math.atan2(S(d)*C(f),C(LAT)*S(f)-S(LAT)*C(f)*C(d))/RAD+360)%360})();
function sunPos(now=new Date()){const{dec,eq}=sun(+now),H=((+now%864e5)/36e5-12)*15+LON+eq;
 return{alt:Math.asin(S(LAT)*S(dec)+C(LAT)*C(dec)*C(H))/RAD,az:(Math.atan2(S(H),C(H)*S(LAT)-Math.tan(dec*RAD)*C(LAT))/RAD+540)%360}}
function nextPrayer(adj,now=new Date()){
 for(const n of[0,1]){const t=prayerTimes(addDays(ymd(now),n),adj);for(const k of NAMES)if(k!=='sunrise'&&t[k]>now)return{k,at:t[k]}}}
