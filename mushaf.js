/* ===== المصحف بصفحات مصحف المدينة النبوية — خط QCF4 (مجمّع الملك فهد، عثمان طه) ===== */
(()=>{
const CDN=window.QCF_BASE||"https://cdn.jsdelivr.net/npm/quran-qcf4@1.1.0/";
const VD={"SP":[1,2,50,77,106,128,151,177,187,208,221,235,249,255,262,267,282,293,305,312,322,332,342,350,359,367,377,385,396,404,411,415,418,428,434,440,446,453,458,467,477,483,489,496,499,502,507,511,515,518,520,523,526,528,531,534,537,542,545,549,551,553,554,556,558,560,562,564,566,568,570,572,574,575,577,578,580,582,583,585,586,587,587,589,590,591,591,592,593,594,595,595,596,596,597,597,598,598,599,599,600,600,601,601,601,602,602,602,603,603,603,604,604,604],"BR":[[],[6,17,25,30,38,49,58,62,70,77,84,89,94,102,106,113,120,127,135,142,146,154,164,170,177,182,187,191,197,203,211,216,220,225,231,234,238,246,249,253,257,260,265,270,275,282,283],[10,16,23,30,38,46,53,62,71,78,84,92,101,109,116,122,133,141,149,154,158,166,174,181,187,195],[7,12,15,20,24,27,34,38,45,52,60,66,75,80,87,92,95,102,106,114,122,128,135,141,148,155,163,171,176],[3,6,10,14,18,24,32,37,42,46,51,58,65,71,78,84,91,96,104,109,114],[9,19,28,36,45,53,60,69,74,82,91,95,102,111,119,125,131,138,143,147,152,158],[12,23,31,38,44,52,58,68,74,82,88,96,105,121,131,138,144,150,156,160,164,171,179,188,196],[9,17,26,34,41,46,53,62,70],[7,14,21,27,32,37,41,48,55,62,69,73,80,87,94,100,107,112,118,123],[7,15,21,26,34,43,54,62,71,79,89,98,107],[6,13,20,29,38,46,54,63,72,82,89,98,109,118],[5,15,23,31,38,44,53,64,70,79,87,96,104],[6,14,19,29,35,43],[6,11,19,25,34,43],[16,32,52,71,91],[7,15,27,35,43,55,65,73,80,88,94,103,111,119],[8,18,28,39,50,59,67,76,87,97,105],[5,16,21,28,35,46,54,62,75,84,98],[12,26,39,52,65,77,96],[13,38,52,65,77,88,99,114,126],[11,25,36,45,58,73,82,91,102],[6,16,24,31,39,47,56,65,73],[18,28,43,60,75,90,105],[11,21,28,32,37,44,54,59,62],[3,12,21,33,44,56,68],[20,40,61,84,112,137,160,184,207],[14,23,36,45,56,64,77,89],[6,14,22,29,36,44,51,60,71,78,85],[7,15,24,31,39,46,53,64],[6,16,25,33,42,51],[12,20,29],[12,21],[7,16,23,31,36,44,51,55,63],[8,15,23,32,40,49],[4,12,19,31,39,45],[13,28,41,55,71],[25,52,77,103,127,154],[17,27,43,62,84],[6,11,22,32,41,48,57,68,75],[8,17,26,34,41,50,59,67,78],[12,21,30,39,47],[11,16,23,32,45,52],[11,23,34,48,61,74],[19,40],[14,23,33],[6,15,21,29],[12,20,30],[10,16,24,29],[5,12],[16,36],[7,31,52],[15,32],[27,45],[7,28,50],[19,42,70],[17,51,77],[4,12,19,25],[7,12,22],[4,10,17],[6,12],[6],[9],[5],[10],[6],[8],[13,27],[17,43],[9,36],[11,41],[11],[14],[20],[19,48],[20],[6,26],[20],[31],[17],[41],[],[],[5,34],[25],[],[],[11],[23],[23],[19],[],[10],[],[3],[],[13],[],[6],[],[6],[],[],[],[],[],[],[],[],[],[],[],[],[],[]]};
const JZ=[1,22,42,62,82,102,121,142,162,182,201,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582];
const NP=604,KW=16.6;
const p3=n=>String(n).padStart(3,"0"),AR="٠١٢٣٤٥٦٧٨٩",nm=n=>String(n).replace(/\d/g,d=>AR[d]);
const pageOf=(s,k)=>{let n=0;for(const x of VD.BR[s-1]){if(x<=k)n++;else break}return VD.SP[s-1]+n};
const juzOf=p=>{let j=0;while(j<29&&JZ[j+1]<=p)j++;return j+1};
const surahAt=p=>{let s=1;while(s<114&&VD.SP[s]<=p)s++;return s};
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};

/* ---------- التحميل مع التخزين للقراءة دون إنترنت ---------- */
const CN="qcf4-1.1.0";
async function cget(u){try{const c=await caches.open(CN);let r=await c.match(u);if(!r){r=await fetch(u);if(r.ok)await c.put(u,r.clone())}return r}catch(e){return fetch(u)}}
const FL={};
function font(n){if(!FL[n])FL[n]=(async()=>{const r=await cget(CDN+"fonts-woff2/"+(n==="QCF4_QBSML"?n:n+"_W")+".woff2");if(!r.ok)throw new Error(n);const f=new FontFace(n,await r.arrayBuffer(),{display:"block"});await f.load();document.fonts.add(f)})().catch(e=>{delete FL[n];throw e});return FL[n]}
const PC=new Map();
function pdata(p){if(!PC.has(p))PC.set(p,cget(CDN+"pages/"+p3(p)+".json").then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{PC.delete(p);throw e}));return PC.get(p)}

/* ---------- الأنماط ---------- */
const css=`
#mus{position:fixed;left:0;right:0;top:56px;bottom:60px;z-index:3;display:flex;flex-direction:column;background:var(--mbg)}
#mus[hidden]{display:none}
body.mv main{display:none}
body.mv{overflow:hidden}
:root{--mbg:#efe7d2;--mpage:#fffcf2;--mink:#141414;--mgold:#a8843f;--mgold2:#d9c088;--mteal:#2f6b5e;--mband:#f6edd2}
:root[data-theme=dark],:root[data-theme=night]{--mbg:#0d0f10;--mpage:#191a1b;--mink:#ece6d6;--mgold:#b8954a;--mgold2:#5c4a26;--mteal:#5fa894;--mband:#24211b}
@media (prefers-color-scheme:dark){:root:not([data-theme]){--mbg:#0d0f10;--mpage:#191a1b;--mink:#ece6d6;--mgold:#b8954a;--mgold2:#5c4a26;--mteal:#5fa894;--mband:#24211b}}
:root[data-theme=sepia],:root[data-theme=gold]{--mbg:#e6d6b0;--mpage:#f8eccd}
#msc{flex:1;display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior:contain}
#msc::-webkit-scrollbar{display:none}
.msl{flex:0 0 100%;height:100%;scroll-snap-align:center;scroll-snap-stop:always;display:flex;align-items:center;justify-content:center;position:relative}
.mpg{position:relative;background:var(--mband);border:1.5px solid var(--mgold);border-radius:6px;box-shadow:0 6px 24px rgba(60,40,10,.18);padding:6px;
 background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16'%3E%3Cpath d='M8 1l1.8 4.2L14 7l-4.2 1.8L8 13l-1.8-4.2L2 7l4.2-1.8z' fill='%23a8843f' fill-opacity='.35'/%3E%3C/svg%3E")}
.mfr{position:relative;height:100%;background:var(--mpage);border:1.5px solid var(--mgold);outline:1px solid var(--mgold2);outline-offset:-5px;border-radius:3px;display:flex;flex-direction:column;align-items:center}
.mpg::before,.mpg::after{content:"";position:absolute;width:22px;height:22px;background:radial-gradient(circle,var(--mgold) 0 3px,transparent 3.5px),conic-gradient(from 45deg,var(--mteal) 0 25%,transparent 0 50%,var(--mteal) 0 75%,transparent 0);border-radius:50%;opacity:.9}
.mpg::before{top:-6px;right:-6px}.mpg::after{bottom:-6px;left:-6px}
.mhd{display:flex;justify-content:space-between;align-items:center;width:100%;color:var(--mink);direction:rtl;padding:0 6%;box-sizing:border-box}
.mhd span{font-family:QCF4_QBSML;white-space:nowrap;line-height:1}
.mls{display:flex;flex-direction:column;justify-content:center;direction:rtl;color:var(--mink)}
.ln{display:flex;justify-content:space-between;align-items:center;white-space:nowrap}
.ln.c{justify-content:center}
.ln span{cursor:pointer;border-radius:4px}
.w.sel{background:rgba(212,160,23,.28)}
.w.pl{background:rgba(47,107,94,.22)}
.w.h{color:transparent}
.w.fl{animation:mfl 2.4s}
@keyframes mfl{0%,60%{background:rgba(212,160,23,.45)}100%{background:transparent}}
.ln.sh{justify-content:center;position:relative}
.bnr{display:flex;align-items:stretch;width:100%;height:88%}
.bnr i{flex:none;aspect-ratio:1.15/1;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 46 40'%3E%3Cpath d='M46 4H20C10 4 2 12 2 20s8 16 18 16h26' fill='%23f3e6bf' stroke='%23a8843f' stroke-width='2'/%3E%3Cpath d='M46 8H21c-7 0-13 5.4-13 12s6 12 13 12h25' fill='none' stroke='%23a8843f' stroke-width='1'/%3E%3Ccircle cx='21' cy='20' r='6.5' fill='%232f6b5e'/%3E%3Ccircle cx='21' cy='20' r='3' fill='%23f3e6bf'/%3E%3Cpath d='M30 20l4-4 4 4-4 4z' fill='%23a8843f'/%3E%3C/svg%3E") center/100% 100% no-repeat}
.bnr i:last-child{transform:scaleX(-1)}
.bnr b{flex:1;display:flex;align-items:center;justify-content:center;background:#f3e6bf;border-top:2px solid #a8843f;border-bottom:2px solid #a8843f;box-shadow:inset 0 3px 0 -1px #f3e6bf,inset 0 4px 0 -1px #a8843f,inset 0 -3px 0 -1px #f3e6bf,inset 0 -4px 0 -1px #a8843f;color:#1d1a12;font-family:QCF4_QBSML;font-weight:normal;line-height:1;margin:0 -1px}
.ln.bs{justify-content:center}
.mft{display:flex;justify-content:center;align-items:center}
.mno{display:flex;align-items:center;justify-content:center;font-family:AmiriQ,Amiri,serif;color:var(--mink);background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 32'%3E%3Cpath d='M10 16C10 8 16 4 30 4s20 4 20 12-6 12-20 12S10 24 10 16z' fill='none' stroke='%23a8843f' stroke-width='1.5'/%3E%3Cpath d='M2 16h7M51 16h7' stroke='%23a8843f' stroke-width='1.5'/%3E%3Ccircle cx='3' cy='16' r='2' fill='%232f6b5e'/%3E%3Ccircle cx='57' cy='16' r='2' fill='%232f6b5e'/%3E%3C/svg%3E") center/contain no-repeat}
.mld,.mer{color:var(--mute,#888);font-family:Tahoma,sans-serif;font-size:14px;text-align:center;padding:20px}
.mer button{margin-top:10px}
#mib{display:flex;align-items:center;gap:6px;padding:5px 8px;background:var(--card);border-top:1px solid var(--line);font-size:13px;direction:rtl}
#mib .t{flex:1;min-width:0;text-align:center;color:var(--fg);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#mib button{padding:6px 10px;font-size:13px}
#mact{position:fixed;left:8px;right:8px;z-index:16;background:var(--card);border:1px solid var(--line);border-radius:14px;box-shadow:0 8px 28px rgba(0,0,0,.25);padding:8px 10px;direction:rtl}
#mact[hidden]{display:none}
#mact .h{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:14px}
#mact .h b{color:var(--green)}
#mact .r{display:flex;gap:6px;flex-wrap:wrap}
#mact .r button{flex:1 1 auto;font-size:13px;padding:9px 6px}
#mgo .gg2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
#mgo .jz{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px;margin-top:8px}
#mgo .jz button{padding:8px 0}

.bar{overflow-x:auto;scrollbar-width:none}.bar::-webkit-scrollbar{display:none}.bar>*{flex-shrink:0}.bar #sura{flex:1 1 auto;min-width:84px}.bar button:not(#toggle){padding:8px 6px}body.mv #rnd{display:none}
#mvt.on{background:var(--green);color:#fff;border-color:var(--green)}
`;
document.head.append(el("style","",css));

/* ---------- الهيكل ---------- */
const mus=el("section");mus.id="mus";mus.hidden=true;mus.setAttribute("aria-label","المصحف");
mus.innerHTML='<div id="msc" dir="rtl"></div><div id="mib"><button id="mpv" title="الصفحة السابقة">→</button><div class="t" id="mit"></div><button id="mgob">⌗ انتقال</button><button id="mgm" title="الألعاب والمسابقات">🎮</button><button id="mnx" title="الصفحة التالية">←</button></div>';
document.body.append(mus);
const sc=mus.querySelector("#msc");
const slots=[];for(let p=1;p<=NP;p++){const s=el("div","msl");s.dataset.p=p;slots.push(s)}sc.append(...slots);
const pop=el("div");pop.id="mact";pop.hidden=true;document.body.append(pop);
const gos=el("section","sheet",'<div class="hd"><b>الانتقال في المصحف</b><button class="x">✕</button></div><div class="gg2"><label>رقم الصفحة <input type="number" id="mgp" min="1" max="604" inputmode="numeric"></label><button id="mgpb">اذهب</button></div><label>السورة <select id="mgs"></select></label><b style="display:block;margin-top:8px;font-size:14px">الأجزاء</b><div class="jz" id="mgj"></div>');
gos.id="mgo";document.body.append(gos);gos.querySelector(".x").onclick=()=>closeAll();

/* زر التبديل بين المصحف ووضع الحفظ */
const vt=el("button");vt.id="mvt";document.querySelector(".bar").insertBefore(vt,$("toggle"));

let cur=+S.mp||1,on=false,lay={},sel=null,io;

/* ---------- المقاسات ---------- */
function geom(){
 const W=sc.clientWidth,H=sc.clientHeight;if(!W||!H)return null;
 const pad=6,ow=W-2*8,oh=H-2*6,bh=oh,bw=Math.min(ow,bh*.72),fw=bw-2*(pad+2),fh=bh-2*(pad+2);
 const hdr=fh*.055,ftr=fh*.06,lh=(fh-hdr-ftr-8)/15,fs=Math.max(8,Math.min((fw*.9)/KW,lh/1.55));
 return{W,H,bw,bh,fs,lh,hdr,ftr,tw:fs*KW}
}
function sizePage(slot){
 const g=lay,pg=slot.querySelector(".mpg");if(!pg||!g.fs)return;
 const p=+slot.dataset.p,first=p<=2,fs=first?g.fs*1.18:g.fs;
 pg.style.width=g.bw+"px";pg.style.height=g.bh+"px";
 const hd=pg.querySelector(".mhd");hd.style.height=g.hdr+"px";hd.style.fontSize=(g.fs*.95)+"px";hd.style.marginTop="4px";hd.firstChild.style.fontSize=(g.fs*1.5)+"px";
 pg.querySelector(".mft").style.height=g.ftr+"px";const no=pg.querySelector(".mno");no.style.fontSize=(g.fs*.8)+"px";no.style.width=(g.fs*3.6)+"px";no.style.height=(g.fs*1.9)+"px";
 const ls=pg.querySelector(".mls");ls.style.flex="1";ls.style.width=g.tw+"px";ls.style.fontSize=fs+"px";
 ls.querySelectorAll(".ln").forEach(r=>{r.style.height=(first?g.lh*1.25:g.lh)+"px";r.style.width=(first?g.tw*.78:g.tw)+"px";r.style.alignSelf="center"});
 ls.querySelectorAll(".bnr b").forEach(b=>b.style.fontSize=(g.fs*1.05)+"px");
 ls.querySelectorAll(".ln.w8").forEach(r=>{r.classList.add("c");const sp=r.children;if(!sp.length)return;let a=Infinity,b=-Infinity;for(const s of sp){const q=s.getBoundingClientRect();a=Math.min(a,q.left);b=Math.max(b,q.right)}
  if(!(b-a<r.clientWidth*.8||first))r.classList.remove("c")});
}

/* ---------- رسم الصفحة ---------- */
async function render(slot){
 if(slot.dataset.r)return;slot.dataset.r="1";const p=+slot.dataset.p;
 slot.innerHTML='<div class="mld">جارٍ تحميل الصفحة '+nm(p)+'…</div>';
 try{
  const d=await pdata(p);await Promise.all([font(d.font),font("QCF4_QBSML"),font("QCF4_Hafs_01")]);
  if(!slot.dataset.r)return;
  const s0=d.surahs&&d.surahs[0]?d.surahs[0].id:surahAt(p),j=juzOf(p);
  const pg=el("div","mpg"),fr=el("div","mfr"),hd=el("div","mhd"),ls=el("div","mls"),ft=el("div","mft");
  const jz=el("span");jz.textContent=String.fromCodePoint(0xF1D8+j-1);const su=el("span");su.textContent=String.fromCodePoint(0xF100+s0-1);
  hd.append(jz,su);
  for(const l of d.lines){
   const w0=l.words[0];let r;
   if(w0.type==="surah_header"){r=el("div","ln sh");const b=el("div","bnr");const t=el("b");t.textContent=w0.char;b.append(el("i"),t,el("i"));r.append(b)}
   else if(w0.type==="bismillah"){r=el("div","ln bs");const s=el("span");s.style.fontFamily=w0.font;s.textContent=w0.char;r.append(s)}
   else{r=el("div","ln w8");for(const w of l.words){const s=el("span",w.type==="end"?"w e":w.type==="quarter"?"w q":"w");s.style.fontFamily=w.font;s.textContent=w.char;if(w.verse_key){s.dataset.v=w.verse_key;if(w.type==="word")s.dataset.n=w.position}r.append(s)}}
   ls.append(r)}
  const no=el("span","mno");no.textContent=nm(p);ft.append(no);
  fr.append(hd,ls,ft);pg.append(fr);slot.innerHTML="";slot.append(pg);
  sizePage(slot);applyHide(slot);markPlaying(slot);
 }catch(e){slot.dataset.r="";slot.innerHTML='<div class="mer">تعذّر تحميل الصفحة '+nm(p)+'.<br>تحتاج اتصالًا بالإنترنت أول مرة، وبعدها تُحفظ للقراءة دون اتصال.<br><button>إعادة المحاولة</button></div>';slot.querySelector("button").onclick=()=>render(slot)}
}
function unrender(slot){if(slot.dataset.r){slot.dataset.r="";slot.innerHTML=""}}

/* ---------- الإخفاء للحفظ ---------- */
function applyHide(slot){
 const hid=S.hidden,keep=S.keep||2;
 slot.querySelectorAll(".w[data-n]").forEach(s=>s.classList.toggle("h",hid&&+s.dataset.n>keep));
}
function revealNext(key){
 const all=[...document.querySelectorAll('#msc .w[data-v="'+key+'"][data-n]')];const h=all.filter(s=>s.classList.contains("h"));
 if(h.length){h.sort((a,b)=>a.dataset.n-b.dataset.n)[0].classList.remove("h")}else all.forEach(s=>s.classList.toggle("h",+s.dataset.n>(S.keep||2)));
}

/* ---------- التنقل ---------- */
function near(p){for(const s of slots){const q=+s.dataset.p;if(Math.abs(q-p)<=1)render(s);else if(Math.abs(q-p)>3)unrender(s)}if(p+2<=NP)pdata(p+2).catch(()=>{})}
function setCur(p){
 if(p===cur&&$("mit").textContent)return;cur=p;S.mp=p;save();near(p);
 const s=surahAt(p);$("mit").textContent="صفحة "+nm(p)+" · الجزء "+nm(juzOf(p))+" · سورة "+(Q[s-1]?Q[s-1].n:"");
 if(!playing()&&S.s!==s-1){S.s=s-1;save();const se=$("sura");if(se)se.value=S.s}
}
const playing=()=>{try{return window.__aAct&&window.__aAct()}catch(e){return false}};
function goPage(p,smooth){p=Math.max(1,Math.min(NP,p|0));const s=slots[p-1];near(p);s.scrollIntoView({inline:"center",block:"nearest",behavior:smooth?"smooth":"instant"});setCur(p)}
function flash(key){setTimeout(()=>document.querySelectorAll('#msc .w[data-v="'+key+'"]').forEach(x=>{x.classList.remove("fl");void x.offsetWidth;x.classList.add("fl")}),450)}
function jumpVerse(s,k,fl){const p=pageOf(s,k);goPage(p,Math.abs(p-cur)<3);if(fl)flash(s+":"+k)}

io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting&&e.intersectionRatio>.55)setCur(+e.target.dataset.p)},{root:sc,threshold:[.56]});
slots.forEach(s=>io.observe(s));

/* ---------- الضغط على الآيات ---------- */
const vtext=(s,k)=>Q[s-1]&&Q[s-1].v[k-1]||"";
function clearSel(){document.querySelectorAll("#msc .w.sel").forEach(x=>x.classList.remove("sel"));sel=null;pop.hidden=true}
function showAct(key){
 const [s,k]=key.split(":").map(Number),bk=(s-1)+":"+k,bon=S.bm.includes(bk);
 pop.innerHTML='<div class="h"><b>سورة '+Q[s-1].n+' · الآية '+nm(k)+'</b><button class="x2">✕</button></div><div class="r"><button data-a="p">▶ استماع من هنا</button><button data-a="b">'+(bon?"★ إزالة العلامة":"☆ علامة")+'</button><button data-a="c">📋 نسخ</button><button data-a="m">🧠 احفظها</button></div>';
 pop.style.bottom=(innerHeight-mus.getBoundingClientRect().bottom+46)+"px";pop.hidden=false;
 pop.querySelector(".x2").onclick=clearSel;
 pop.querySelector(".r").onclick=async e=>{const a=e.target.dataset.a;if(!a)return;
  if(a==="p"){playFrom(s,k);clearSel()}
  if(a==="b"){const i=S.bm.indexOf(bk);i<0?S.bm.push(bk):S.bm.splice(i,1);save();showAct(key)}
  if(a==="c"){const t=vtext(s,k)+" ﴿"+nm(k)+"﴾\n[سورة "+Q[s-1].n+"]";try{await navigator.clipboard.writeText(t);tipM("تم نسخ الآية")}catch(x){tipM("تعذّر النسخ")}}
  if(a==="m"){clearSel();setView(false);go(s-1,k)}};
}
function tipM(t){const e=el("div","tst",t);document.body.append(e);setTimeout(()=>e.remove(),2200)}
sc.addEventListener("click",e=>{
 const w=e.target.closest(".w[data-v]");if(!w){clearSel();return}
 const key=w.dataset.v;
 if(S.hidden){revealNext(key);return}
 if(sel===key){clearSel();return}
 clearSel();sel=key;document.querySelectorAll('#msc .w[data-v="'+key+'"]').forEach(x=>x.classList.add("sel"));showAct(key);
});

/* ---------- الاستماع ---------- */
function playFrom(s,k){
 if(S.s!==s-1||!window.__aAct()){try{stopA()}catch(e){}S.s=s-1;rf=1;rt=999;save();fill()}
 $("pbar").classList.add("show");document.body.classList.add("ap");fit();playV(k)}
function markPlaying(slot){
 const k=window.__aCur?window.__aCur():0;(slot||document).querySelectorAll("#msc .w.pl").forEach(x=>x.classList.remove("pl"));
 if(!k)return;const key=(S.s+1)+":"+k;(slot||document).querySelectorAll('#msc .w[data-v="'+key+'"]').forEach(x=>x.classList.add("pl"))}
const m0=mark;
mark=function(k,ns){m0(k,ns);document.querySelectorAll("#msc .w.pl").forEach(x=>x.classList.remove("pl"));if(!k)return;
 const key=(S.s+1)+":"+k;document.querySelectorAll('#msc .w[data-v="'+key+'"]').forEach(x=>x.classList.add("pl"));
 if(on&&!ns){const p=pageOf(S.s+1,k);if(p!==cur)goPage(p,Math.abs(p-cur)<3)}};

/* ---------- ربط بقية التطبيق ---------- */
const g0=go;
go=function(si,k){if(!on)return g0(si,k);try{stopA()}catch(e){}S.s=si;rf=1;rt=999;save();fill();closeAll();jumpVerse(si+1,k||1,!!k)};
const b1=build;
build=function(){b1.apply(this,arguments);$("toggle").textContent=S.hidden?"إظهار الآيات":"إخفاء للحفظ";slots.forEach(s=>{if(s.dataset.r)applyHide(s)})};
const r0=$("rnd").onclick;
$("rnd").onclick=()=>{if(!on)return r0();if(!S.hidden){S.hidden=true;save();build()}const s=Q[S.s],k=1+Math.floor(Math.random()*s.v.length);jumpVerse(S.s+1,k,true)};

/* ---------- عرض/إخفاء ---------- */
function fit(){
 const bar=document.querySelector(".bar"),nav=document.getElementById("appnav"),pb=$("pbar");
 const top=bar?bar.getBoundingClientRect().bottom:0,nb=nav?nav.getBoundingClientRect().height:0,pbh=pb&&pb.classList.contains("show")?pb.getBoundingClientRect().height:0;
 mus.style.top=Math.max(0,top)+"px";mus.style.bottom=(nb+pbh)+"px";
 if(!on)return;const g=geom();if(!g)return;const ch=!lay.W||g.W!==lay.W||g.H!==lay.H;lay=g;
 if(ch){slots.forEach(s=>{if(s.dataset.r)sizePage(s)});slots[cur-1].scrollIntoView({inline:"center",block:"nearest",behavior:"instant"})}}
function setView(m){on=m;S.mv=m?"m":"t";save();mus.hidden=!m;document.body.classList.toggle("mv",m);vt.textContent=m?"📝":"📖";vt.classList.toggle("on",!m);vt.title=m?"التبديل إلى وضع النص (للحفظ)":"عرض صفحات المصحف";
 $("toggle").textContent=S.hidden?"إظهار الآيات":"إخفاء للحفظ";clearSel();if(m){fit();goPage(cur,false);requestAnimationFrame(fit)}else{window.scrollTo(0,0)}}
vt.onclick=()=>setView(!on);
$("mgm").onclick=()=>openSheet("sh-gm");
addEventListener("resize",()=>{clearTimeout(fit.t);fit.t=setTimeout(fit,120)});
new MutationObserver(()=>fit()).observe($("pbar"),{attributes:true,attributeFilter:["class"]});
$("mpv").onclick=()=>goPage(cur-1,true);$("mnx").onclick=()=>goPage(cur+1,true);
addEventListener("keydown",e=>{if(!on||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;if(e.key==="ArrowLeft")goPage(cur+1,true);if(e.key==="ArrowRight")goPage(cur-1,true)});

/* ---------- لوحة الانتقال ---------- */
$("mgs").innerHTML=Q.map((s,i)=>'<option value="'+(i+1)+'">'+nm(i+1)+" – "+s.n+" (ص "+nm(VD.SP[i])+")</option>").join("");
$("mgj").innerHTML=JZ.map((p,i)=>'<button data-p="'+p+'">'+nm(i+1)+"</button>").join("");
$("mgob").onclick=()=>{$("mgp").value=cur;$("mgs").value=surahAt(cur);openSheet("mgo")};
$("mgpb").onclick=()=>{closeAll();goPage(+$("mgp").value||1,false)};
$("mgs").onchange=e=>{closeAll();goPage(VD.SP[+e.target.value-1],false)};
$("mgj").onclick=e=>{const p=+e.target.dataset.p;if(p){closeAll();goPage(p,false)}};

/* ---------- تحميل المصحف كاملاً للقراءة دون إنترنت ---------- */
const dl=el("div","xc",'<b>📥 المصحف دون إنترنت</b><small>تُحفظ كل صفحة تفتحها تلقائيًا. ولحفظ المصحف كاملًا مرة واحدة (حوالي ٥٥ ميغابايت):</small><div class="row"><button id="mdl">تحميل المصحف كاملًا</button></div><div id="mdp" class="hint"></div>');
$("st").before(dl);
$("mdl").onclick=async()=>{const b=$("mdl"),pr=$("mdp");b.disabled=true;let n=0,bad=0;const fonts=["QCF4_QBSML"];for(let i=1;i<=47;i++)fonts.push("QCF4_Hafs_"+String(i).padStart(2,"0"));
 const jobs=[...fonts.map(f=>CDN+"fonts-woff2/"+(f==="QCF4_QBSML"?f:f+"_W")+".woff2"),...Array.from({length:NP},(_,i)=>CDN+"pages/"+p3(i+1)+".json")];
 let i=0;const worker=async()=>{while(i<jobs.length){const u=jobs[i++];try{const r=await cget(u);if(!r.ok)bad++}catch(e){bad++}n++;pr.textContent="جارٍ التحميل: "+nm(Math.round(n*100/jobs.length))+"٪"}};
 await Promise.all([worker(),worker(),worker(),worker()]);
 pr.textContent=bad?"اكتمل مع "+nm(bad)+" ملفات لم تُحمَّل — أعد المحاولة لاحقًا":"✅ تم حفظ المصحف كاملًا، ويمكنك القراءة دون إنترنت";b.disabled=false};

/* ---------- البدء ---------- */
window.MUS={goPage,jumpVerse,setView,pageOf,on:()=>on};
setView(S.mv!=="t");
})();
