/* ===== صباحيات: شريط التنقل المشترك ومحوّل التاريخ ===== */
(()=>{
const APP_PAGE=document.body.dataset.app||"cards";
const AR="٠١٢٣٤٥٦٧٨٩",nm=n=>String(n).replace(/\d/g,d=>AR[d]);
const HM=["محرم","صفر","ربيع الأول","ربيع الآخر","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"];
const GM=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const WD=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
let CAL="islamic-umalqura";try{new Intl.DateTimeFormat("en-u-ca-"+CAL).format(new Date())}catch(e){CAL="islamic"}
const HF=new Intl.DateTimeFormat("en-u-ca-"+CAL+"-nu-latn",{day:"numeric",month:"numeric",year:"numeric",timeZone:"UTC"});

/* ---------- الحساب ---------- */
const G=(y,m,d)=>new Date(Date.UTC(y,m-1,d,12));
const hj=d=>{const o={};for(const p of HF.formatToParts(d))if(p.type==="day"||p.type==="month"||p.type==="year")o[p.type]=parseInt(p.value,10);return o};
const key=h=>h.year*400+h.month*32+h.day;
function h2g(y,m,d){
 const tg=key({year:y,month:m,day:1});
 let g=new Date(Date.UTC(622,6,16,12)+((y-1)*354.36707+(m-1)*29.530589)*864e5);g=new Date(Date.UTC(g.getUTCFullYear(),g.getUTCMonth(),g.getUTCDate(),12));
 for(let i=0;i<10;i++){const h=hj(g),df=Math.round((h.year-y)*354.367+(h.month-m)*29.5306+(h.day-1));if(!df)break;g=new Date(g.getTime()-df*864e5)}
 for(let i=0;i<6&&key(hj(g))!==tg;i++)g=new Date(g.getTime()+(key(hj(g))>tg?-1:1)*864e5);
 if(key(hj(g))!==tg)return null;
 const r=new Date(g.getTime()+(d-1)*864e5),h=hj(r);return h.year===y&&h.month===m&&h.day===d?r:null}
const mlen=(y,m)=>{const a=h2g(y,m,1),b=h2g(m===12?y+1:y,m===12?1:m+1,1);return a&&b?Math.round((b-a)/864e5):30};
const fH=h=>nm(h.day)+" "+HM[h.month-1]+" "+nm(h.year)+"هـ";
const fG=d=>nm(d.getUTCDate())+" "+GM[d.getUTCMonth()]+" "+nm(d.getUTCFullYear())+"م";
const wd=d=>WD[d.getUTCDay()];
const today=()=>{const n=new Date();return G(n.getFullYear(),n.getMonth()+1,n.getDate())};
function gdiff(a,b){let y=b.getUTCFullYear()-a.getUTCFullYear(),m=b.getUTCMonth()-a.getUTCMonth(),d=b.getUTCDate()-a.getUTCDate();if(d<0){m--;d+=new Date(Date.UTC(b.getUTCFullYear(),b.getUTCMonth(),0)).getUTCDate()}if(m<0){y--;m+=12}return[y,m,d]}
function hdiff(a,b){const A=hj(a),B=hj(b);let y=B.year-A.year,m=B.month-A.month,d=B.day-A.day;if(d<0){m--;const pm=B.month===1?12:B.month-1,py=B.month===1?B.year-1:B.year;d+=mlen(py,pm)}if(m<0){y--;m+=12}return[y,m,d]}
function nextH(b,t){const H=hj(b),T=hj(t);for(let y=T.year;y<=T.year+2;y++){let g=h2g(y,H.month,H.day)||h2g(y,H.month,H.day-1);if(g&&g>=t)return g}return null}
function nextG(b,t){for(let y=t.getUTCFullYear();y<=t.getUTCFullYear()+1;y++){let g=G(y,b.getUTCMonth()+1,b.getUTCDate());if(g.getUTCMonth()!==b.getUTCMonth())g=G(y,3,1);if(g>=t)return g}return null}
const ymd=([y,m,d])=>nm(y)+" سنة"+(m?" و"+nm(m)+" شهرًا":"")+(d?" و"+nm(d)+" يومًا":"");
const days=n=>nm(n)+(n===1?" يوم":n===2?" يومان":n<=10?" أيام":" يومًا");

/* ---------- الأنماط ---------- */
const css=`
:root{color-scheme:light dark}:root[data-theme=light],:root[data-theme=sepia],:root[data-theme=blue],:root[data-theme=gold]{color-scheme:light}:root[data-theme=dark],:root[data-theme=night]{color-scheme:dark}
:root{--nvbg:light-dark(#ffffff,#121816);--nvink:light-dark(#4d5a55,#a9b5af);--nvact:light-dark(#134e40,#86cfb1);--nvline:light-dark(#e3e0d6,#26342f);--navh:calc(60px + env(safe-area-inset-bottom,0px))}
body{padding-bottom:var(--navh)}
#appnav{position:fixed;left:0;right:0;bottom:0;z-index:14;display:flex;background:var(--nvbg);border-top:1px solid var(--nvline);padding-bottom:env(safe-area-inset-bottom,0px);box-shadow:0 -4px 18px rgba(0,0,0,.06);direction:rtl}
#appnav a,#appnav button{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;height:60px;border:0;background:none;color:var(--nvink);font:600 12px Tajawal,Tahoma,sans-serif;text-decoration:none;cursor:pointer;padding:0;border-radius:0}
#appnav svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#appnav .on{color:var(--nvact)}
#appnav .on svg{stroke-width:2.3}
#appnav :focus-visible{outline:3px solid var(--nvact);outline-offset:-4px}
#pbar{bottom:var(--navh)!important;padding-bottom:8px!important}
#dtw{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.4);display:flex;align-items:flex-end;justify-content:center}
#dtw[hidden]{display:none}
#dtw .dsh{background:var(--nvbg);color:light-dark(#17241f,#eee8dc);width:100%;max-width:640px;max-height:90vh;overflow:auto;border-radius:18px 18px 0 0;padding:14px 16px calc(18px + env(safe-area-inset-bottom,0px));box-shadow:0 -10px 40px rgba(0,0,0,.25);direction:rtl}
.dtl{font:16px/1.6 Tajawal,Tahoma,sans-serif;color:light-dark(#17241f,#eee8dc)}
.dtl .dh{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
.dtl .dh b{font-size:19px}
.dtl .seg{display:flex;background:light-dark(#eef1eb,#1c2824);border-radius:999px;padding:4px;gap:4px;margin-bottom:12px}
.dtl .seg button{flex:1;min-height:42px;border:0;border-radius:999px;background:none;color:inherit;font:700 14px Tajawal,Tahoma,sans-serif;cursor:pointer}
.dtl .seg button.on{background:var(--nvact);color:light-dark(#fff,#0e1513)}
.dtl .fl{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.5fr) minmax(0,1fr);gap:8px}
.dtl label{display:block;font-size:13px;color:var(--nvink);margin-bottom:4px}
.dtl select{width:100%;min-height:46px;font:16px Tajawal,Tahoma,sans-serif;border-radius:12px;border:1px solid var(--nvline);background:light-dark(#fbfaf6,#0e1513);color:inherit;padding:6px 8px}
.dtl .ck{display:flex;align-items:center;gap:8px;margin:12px 0 4px;font-size:15px;min-height:40px}
.dtl .ck input{width:22px;height:22px;accent-color:var(--nvact)}
.dtl .res{margin-top:12px;border:1px solid var(--nvline);border-radius:16px;padding:14px;background:light-dark(#fbfaf6,#0e1513)}
.dtl .big{font:700 26px/1.3 "El Messiri",Amiri,serif;color:var(--nvact);margin:2px 0 6px;text-wrap:balance}
.dtl .sm{color:var(--nvink);font-size:14px}
.dtl .rows{margin-top:10px;display:grid;gap:8px}
.dtl .rw{display:flex;justify-content:space-between;gap:10px;border-top:1px dashed var(--nvline);padding-top:8px;font-size:15px}
.dtl .rw span{color:var(--nvink)}
.dtl .rw b{text-align:left}
.dtl .err{color:#b3261e;font-weight:700}
.dtl .acts{display:flex;gap:8px;margin-top:12px}
.dtl .acts button,.dtl .x{min-height:44px;padding:6px 16px;border-radius:12px;border:1px solid var(--nvline);background:light-dark(#eef1eb,#1c2824);color:inherit;font:700 14px Tajawal,Tahoma,sans-serif;cursor:pointer}
.dtl .acts button{flex:1}
.dtl .note{font-size:12px;color:var(--nvink);margin-top:10px}
`;
const st=document.createElement("style");st.textContent=css;document.head.append(st);

/* ---------- محوّل التاريخ ---------- */
let D={mode:"g",bd:true,g:null,h:null};try{Object.assign(D,JSON.parse(localStorage.getItem("app.date")||"{}"))}catch(e){}
const saveD=()=>{try{localStorage.setItem("app.date",JSON.stringify(D))}catch(e){}};
const opt=(a,v)=>a.map(([val,t])=>'<option value="'+val+'"'+(String(val)===String(v)?" selected":"")+">"+t+"</option>").join("");
function render(box){
 const t=today(),T=hj(t);
 if(!D.g){D.g=[t.getUTCFullYear()-30,t.getUTCMonth()+1,t.getUTCDate()]}
 if(!D.h){D.h=[T.year-30,T.month,T.day]}
 box.classList.add("dtl");
 const g=D.mode==="g",cur=g?D.g:D.h,yNow=g?t.getUTCFullYear():T.year;
 const ys=[];for(let y=yNow+5;y>=(g?1900:1318);y--)ys.push([y,nm(y)]);
 const ms=(g?GM:HM).map((n,i)=>[i+1,nm(i+1)+" – "+n]),ds=Array.from({length:g?31:30},(_,i)=>[i+1,nm(i+1)]);
 box.innerHTML='<div class="seg" role="tablist"><button role="tab" data-m="g" class="'+(g?"on":"")+'">ميلادي ← هجري</button><button role="tab" data-m="h" class="'+(g?"":"on")+'">هجري ← ميلادي</button></div>'+
  '<div class="fl"><div><label for="dd">اليوم</label><select id="dd">'+opt(ds,cur[2])+'</select></div><div><label for="dm">الشهر</label><select id="dm">'+opt(ms,cur[1])+'</select></div><div><label for="dy">السنة</label><select id="dy">'+opt(ys,cur[0])+'</select></div></div>'+
  '<label class="ck"><input type="checkbox" id="dbd"'+(D.bd?" checked":"")+'> هذا تاريخ ميلادي (احسب العمر وعيد الميلاد)</label><div class="res" id="dres" aria-live="polite"></div>'+
  '<div class="acts"><button id="dcp">نسخ النتيجة</button><button id="dsh">مشاركة</button><button id="dtd">اليوم</button></div><div class="note">التحويل حسب تقويم أم القرى، وقد يختلف يومًا عن رؤية الهلال في بعض البلدان.</div>';
 const q=s=>box.querySelector(s);let text="";
 const calc=()=>{
  const y=+q("#dy").value,m=+q("#dm").value,d=+q("#dd").value;if(g)D.g=[y,m,d];else D.h=[y,m,d];D.bd=q("#dbd").checked;saveD();
  let gd,hd;
  if(g){gd=G(y,m,d);if(gd.getUTCMonth()!==m-1){q("#dres").innerHTML='<div class="err">شهر '+GM[m-1]+' سنة '+nm(y)+' لا يحتوي على اليوم '+nm(d)+'.</div>';text="";return}hd=hj(gd)}
  else{gd=h2g(y,m,d);if(!gd){q("#dres").innerHTML='<div class="err">شهر '+HM[m-1]+' سنة '+nm(y)+'هـ عدد أيامه ٢٩ يومًا فقط.</div>';text="";return}hd={year:y,month:m,day:d}}
  const from=g?wd(gd)+" "+fG(gd):wd(gd)+" "+fH(hd),to=g?fH(hd):fG(gd);
  let rows=[];
  if(D.bd&&gd<=t){
   const ga=gdiff(gd,t),ha=hdiff(gd,t),lived=Math.round((t-gd)/864e5),nh=nextH(gd,t),ng=nextG(gd,t);
   rows.push(["العمر بالهجري",ymd(ha)],["العمر بالميلادي",ymd(ga)],["عدد الأيام التي عشتها",days(lived)]);
   if(nh){const k=Math.round((nh-t)/864e5);rows.push(["عيد ميلادك الهجري القادم",k?"بعد "+days(k)+" · "+fG(nh):"اليوم، كل عام وأنت بخير"])}
   if(ng){const k=Math.round((ng-t)/864e5);rows.push(["عيد ميلادك الميلادي القادم",k?"بعد "+days(k)+" · "+fH(hj(ng)):"اليوم، كل عام وأنت بخير"])}
  }else if(D.bd&&gd>t){rows.push(["",'التاريخ في المستقبل: بعد '+days(Math.round((gd-t)/864e5))])}
  q("#dres").innerHTML='<div class="sm">'+from+'</div><div class="sm">يوافق</div><div class="big">'+to+'</div><div class="rows">'+rows.map(([a,b])=>'<div class="rw"><span>'+a+'</span><b>'+b+'</b></div>').join("")+"</div>";
  text=(D.bd?"🎂 تاريخ الميلاد: ":"📅 ")+from+"\n= "+to+(rows.length?"\n"+rows.map(([a,b])=>(a?a+": ":"")+b).join("\n"):"");
 };
 box.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{D.mode=b.dataset.m;saveD();render(box)});
 ["#dy","#dm","#dd","#dbd"].forEach(s=>q(s).onchange=calc);
 q("#dtd").onclick=()=>{if(g)D.g=[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()];else D.h=[T.year,T.month,T.day];D.bd=false;saveD();render(box)};
 q("#dcp").onclick=async()=>{if(!text)return;try{await navigator.clipboard.writeText(text);flash(q("#dcp"),"تم النسخ ✓")}catch(e){flash(q("#dcp"),"تعذّر النسخ")}};
 q("#dsh").onclick=async()=>{if(!text)return;try{if(navigator.share){await navigator.share({text});return}}catch(e){if(e&&e.name==="AbortError")return}try{await navigator.clipboard.writeText(text);flash(q("#dsh"),"نُسخت")}catch(e){}};
 calc();
}
function flash(b,t){const o=b.textContent;b.textContent=t;setTimeout(()=>b.textContent=o,1600)}
let wrapEl=null;
function openDate(){
 if(!wrapEl){wrapEl=document.createElement("div");wrapEl.id="dtw";wrapEl.innerHTML='<div class="dsh" role="dialog" aria-modal="true" aria-labelledby="dtt"><div class="dtl"><div class="dh"><b id="dtt">محوّل التاريخ</b><button class="x" id="dtx">إغلاق</button></div><div id="dtb"></div></div></div>';document.body.append(wrapEl);
  wrapEl.onclick=e=>{if(e.target===wrapEl)closeDate()};wrapEl.querySelector("#dtx").onclick=closeDate;document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!wrapEl.hidden)closeDate()})}
 wrapEl.hidden=false;render(wrapEl.querySelector("#dtb"));wrapEl.querySelector("#dtx").focus()}
function closeDate(){if(wrapEl)wrapEl.hidden=true}

/* ---------- شريط التنقل ---------- */
const I={
 cards:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="16.5" cy="9" r="2"/><path d="M3 17l5.5-5.5 4 4 2.5-2.5L21 19"/></svg>',
 quran:'<svg viewBox="0 0 24 24"><path d="M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5z"/><path d="M12 6v14"/></svg>',
 date:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M15.5 13.2a2.6 2.6 0 1 0 0 4.6 3.2 3.2 0 1 1 0-4.6z"/></svg>',
 more:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/></svg>'};
const nav=document.createElement("nav");nav.id="appnav";nav.setAttribute("aria-label","التنقل");
nav.innerHTML=(APP_PAGE==="cards"?'<button class="on" aria-current="page" id="nvc">'+I.cards+'البطاقات</button>':'<a href="index.html" id="nvc">'+I.cards+'البطاقات</a>')+
 (APP_PAGE==="quran"?'<button class="on" aria-current="page" id="nvq">'+I.quran+'المصحف</button>':'<a href="quran.html" id="nvq">'+I.quran+'المصحف</a>')+
 '<button id="nvd">'+I.date+'التاريخ</button>'+
 (APP_PAGE==="quran"?'<button id="nvm">'+I.more+'المزيد</button>':'<a href="quran.html#more" id="nvm">'+I.more+'المزيد</a>');
document.body.append(nav);
nav.querySelector("#nvd").onclick=openDate;
if(APP_PAGE==="cards")nav.querySelector("#nvc").onclick=()=>scrollTo({top:0,behavior:"smooth"});
if(APP_PAGE==="quran"){
 nav.querySelector("#nvq").onclick=()=>{try{closeAll();if(window.MUS&&!MUS.on())MUS.setView(true)}catch(e){}};
 nav.querySelector("#nvm").onclick=()=>{try{openSheet("sh-m")}catch(e){}};
}
window.APPX={openDate,renderDate:render,h2g,hj};
})();
