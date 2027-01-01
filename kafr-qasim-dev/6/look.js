// نسخة 6، التطريز: نقشات الثوب، كل غرزة مرسومة X مثل الغرزة الفلاحية.
const CR='#d3213f',CG='#ee8a4a',CY='#f3c35b';
// f(x,y) بترجّع لون الغرزة أو فاضي
const sew=(w,h,f,u=4)=>{const by={};for(let y=0;y<h;y++)for(let x=0;x<w;x++){const c=f(x,y);if(c)(by[c]??=[]).push(`M${x*u+.5} ${y*u+.5}l${u-1} ${u-1}m0-${u-1}l-${u-1} ${u-1}`)}return `<svg xmlns="http://www.w3.org/2000/svg" width="${w*u}" height="${h*u}" viewBox="0 0 ${w*u} ${h*u}">${Object.entries(by).map(([c,d])=>`<path d="${d.join('')}" stroke="${c}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`).join('')}</svg>`};
const uri=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`,A=Math.abs;
// النجمة: ثماني أوراق حوالين النص
const star=(x,y,c=7,a=CR,b=CG)=>{const r=A(y-c),d=A(x-c),p=(r,d)=>r>=2&&r<=6&&d>=Math.max(1,r-3)&&d<=Math.min(r-1,3);return p(r,d)?a:p(d,r)?b:!r&&!d?CY:''};
const starTile=sew(20,20,(x,y)=>{const s=star(x,y,9);if(s)return s;const m=A((x+1)%20-0)+A((y+1)%20-0),n=Math.min(x+1,19-x)+Math.min(y+1,19-y);return n<=3?(n<=1?CY:CR):''});
// السرو: شجرة مدرّجة وبينها معيّن صغير
const TR=[0,0,1,1,0,1,2,1,2,3,0,0];
const cyp=sew(14,14,(x,y)=>{if(y===13)return x%2?CR:'';const d=A(x-6);if(y<12&&d<=TR[y])return y>9?CY:d===0&&y>2?CG:CR;const e=Math.min(A(x-13),x+1)+A(y-4);return e===2?CG:e===0?CY:''});
const zig=sew(8,7,(x,y)=>{const z=A(x-4);return y===z+1||y===z+2?CR:y===z+4&&y<7?CG:y===0&&x===4?CY:''});
const fr=sew(15,15,(x,y)=>{const m=Math.min(x,y,14-x,14-y);if(m>2)return'';const h=y<3||y>11,s=h?x:y,d=h?Math.min(y,14-y):Math.min(x,14-x);if(A(d-1)+A(s%3-1)>1)return'';return CR});
const st=document.createElement('style');st.textContent=`:root{--star:${uri(starTile)};--cyp:${uri(cyp)};--zig:${uri(zig)};--fr:${uri(fr)}}`;document.head.append(st);
const band=(k='zig')=>`<div class="bd ${k}" aria-hidden="true"></div>`;
V.home=()=>{const now=new Date(),n=nextPrayer(cfg,now),nd=ymd(n.at),pt=prayerTimes(nd,cfg);
 return `<header class="qb"><div class="wrap"><div class="top"><b>${t('app')}</b>${langBtn()}</div></div><a class="chest" href="#prayer"><div><span>${t('nextp')}</span><b>${pname(n.k,nd)}</b><strong class="num">${hm(n.at)}</strong><small id="left"></small></div></a>${band()}<div class="wrap"><ol class="p6">${NAMES.filter(k=>k!=='sunrise').map(k=>`<li${k===n.k?' class="on"':''}>${pname(k,nd)}<b class="num">${hm(pt[k])}</b></li>`).join('')}</ol></div></header>
 <div class="wrap"><label class="find">${MAG}<input id="hq" type="search" value="${esc(hq)}" placeholder="${t('hsearch')}" aria-label="${t('search')}"></label><div id="hbody">${homeMain()}</div></div>`};
homeMain=()=>{if(norm(hq))return homeFind();const l=shown().filter(s=>s.id!=='prayer'),c=s=>`<a href="#${esc(s.id)}"><span class="fr">${pic3(s)}</span><b>${esc(s.name)}</b></a>`,k=(l.length-2)%3?4:2,a=l.slice(0,k),b=l.slice(k);
 return `<nav class="m6 two">${a.map(c).join('')}</nav>${band('cyp')}<nav class="m6">${b.map(c).join('')}</nav>${band()}${cfg.hide?.includes('news')?'':`<section>${head('lastnews','news')}${feed('news',3)}</section>`}<p style="margin-top:22px"><a href="#about">${t('about')}</a></p>${devs()}`};
bar=(k,sub,cls='')=>`<header class="bar v6 ${cls}"><div class="wrap"><div class="top"><a class="back" href="#home">${ico('back')}${t('home')}</a>${langBtn()}</div><div class="ttl"><div><h1>${t(k)}</h1><p>${t(sub)}</p></div><span class="fr">${img(secIcon(k))}</span></div></div>${band()}</header>`;
hd=(ph,ttl)=>`<div class="ttl"><div><h1>${esc(ttl)}</h1></div><span class="fr">${pimg(ph)}</span></div>`;
after=()=>{const h=$('.phead');if(h)h.insertAdjacentHTML('beforeend',band(psub[0]?'zig':'cyp'));const s=$('.sky');if(s)s.insertAdjacentHTML('beforeend',band('cyp'));const tl=$('.tl');if(tl)tl.insertAdjacentHTML('afterend',band('cyp'))};
boot();
