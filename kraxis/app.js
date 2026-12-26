'use strict';
const VERSION='202612262044',TEST=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const store={get(k,d){try{return JSON.parse(localStorage.getItem('kx.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('kx.'+k,JSON.stringify(v))}catch{}},wipe(){try{Object.keys(localStorage).filter(k=>k.startsWith('kx.')).forEach(k=>localStorage.removeItem(k))}catch{}}};
let act=store.get('act'),D=store.get('leads'),P=store.get('pack'),over=store.get('posts',{}),off=false,busy=false,lastSync=0,locked=store.get('locked');
let flt={q:'',st:'',rep:''},rq={text:'',res:null,lead:''},form=null,installer=null,shown=60;

/* ---------- small helpers ---------- */
const I={today:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',clients:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 4a4 4 0 0 1 0 8M18 15c2.500 .7 4 2.600 4 6"/>',ask:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',projects:'<path d="M4 21V5l8-3v19M12 9l8 2v10M2 21h20M8 8v.01M8 12v.01M8 16v.01M16 15v.01"/>',posts:'<path d="M3 11l16-7v16L3 13zM7 13v5a2 2 0 0 0 4 0v-3"/>',team:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',tel:'<path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/>',wa:'<path d="M3 21l1.700-4.600A8.500 8.500 0 1 1 8 19.500z"/><path d="M8.500 9.500c.5 3 3 5.500 6 6"/>'};
const svg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const btn=(a,t,c='',x='')=>`<button type="button" class="btn ${c}" data-a="${a}" ${x}>${t}</button>`;
const opts=(l,v)=>l.map(x=>{const[a,b]=Array.isArray(x)?x:[x,x];return`<option value="${esc(a)}" ${a===v?'selected':''}>${esc(b)}</option>`}).join('');
const empty=(t,p,b='')=>`<div class="card empty"><h2>${t}</h2><p>${p}</p>${b}</div>`;
let tt;function toast(m,no){const e=$('#toast');e.textContent=m;e.className='on'+(no?' no':'');clearTimeout(tt);tt=setTimeout(()=>e.className='',no?5200:2600)}
const dig=s=>String(s||'').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/\D/g,'');
function intl(p){let d=dig(p);if(d.startsWith('00'))d=d.slice(2);if(d.length===11&&d.startsWith('01'))d='2'+d;else if(d.length===10&&d[0]==='1')d='20'+d;return d}
const tel=p=>'tel:+'+intl(p),wa=(p,t)=>'https://wa.me/'+intl(p)+(t?'?text='+encodeURIComponent(t):'');
const cairo=(d,o)=>new Intl.DateTimeFormat('ar-EG-u-nu-latn',{timeZone:'Africa/Cairo',...o}).format(d);
const iso=(n=0)=>new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo'}).format(new Date(Date.now()+n*864e5));
const day=s=>{if(!s)return'';const t=iso();if(s===t)return'النهارده';if(s===iso(1))return'بكرة';if(s===iso(-1))return'امبارح';return cairo(new Date(s+'T12:00:00Z'),{day:'numeric',month:'long',...(s.slice(0,4)!==t.slice(0,4)&&{year:'numeric'})})};
const when=ms=>ms?cairo(new Date(ms),{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}):'';
const norm=s=>String(s||'').toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
const closed=s=>/مش مهتم|low ?budget|رقم غلط/i.test(s);
const stag=s=>s?`<span class="tag ${/✅|حجز/.test(s)?'ok':/معاد|زار|(^|[^ش] )🔥|^🔥/.test(s)?'hot':closed(s)||/⛔/.test(s)?'no':/📵/.test(s)?'wait':''}">${esc(s)}</span>`:'<span class="tag wait">من غير حالة</span>';
const L=()=>D?.leads||[],lead=id=>L().find(x=>x.id===id),mgr=()=>!!D?.manager;
const db=()=>P?.db||{projects:[],groups:[],posts:[],reps:[],settings:{}};
const projects=()=>(db().projects||[]).filter(p=>!p.stopped&&!p.hidden);
const posts=()=>(db().posts||[]).map(p=>over[p.id]&&over[p.id].updatedAt>(p.repAt||0)?{...p,...over[p.id]}:p);
const waiting=()=>posts().filter(p=>p.status==='pending'&&p.date<=iso());
const due=()=>L().filter(x=>x.due).sort((a,b)=>a.due-b.due||cls(a)-cls(b)||a.sent-b.sent);
const cls=x=>{const i=['🔥','🌤','❔','🧊'].findIndex(e=>x.cls.startsWith(e));return i<0?4:i};

/* ---------- server ---------- */
const okURL=u=>/^https:\/\/script\.google\.com\/(a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec$/.test(u)||TEST&&/^http:\/\/(localhost|127\.0\.0\.1):\d+\//.test(u);
async function api(op,q={},tries=2){
 let r;try{r=await fetch(act.u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({...q,op,rep:act.r,secret:act.s,version:'app '+VERSION})})}catch{off=true;throw Error('مفيش اتصال بالنت')}
 off=false;let j;try{j=await r.json()}catch{throw Error('السيرفر مش راد دلوقتي. جرب تاني بعد شوية')}
 if(j.revoked){await lock();throw Error('المدير قفل التطبيق على الجهاز ده')}
 if(j.error==='busy'){if(tries>0){await new Promise(f=>setTimeout(f,2500));return api(op,q,tries-1)}throw Error('الشيت مشغول بالمزامنة. جرب كمان دقيقة')}
 if(j.error)throw Error({'not ready':'المدير لسه مابعتش بيانات للتطبيق',server:'حصلت مشكلة في السيرفر. جرب تاني','bad request':'الطلب مش مفهوم','unknown op':'السيرفر محتاج تحديث من المدير'}[j.error]||j.error);
 return j}
async function lock(){try{await caches.delete('kx-id');(await(await navigator.serviceWorker?.getRegistration())?.pushManager?.getSubscription())?.unsubscribe()}catch{}store.wipe();store.set('locked',true);locked=true;act=D=P=null;over={};form=null;try{await caches.delete('kx-img')}catch{}render()}
async function sync(loud){if(!act||busy)return;busy=true;head();
 try{
  if(store.get('unsent')){await api('report',{body:JSON.stringify(Object.values(over))});store.set('unsent',false)}
  const [a,b]=await Promise.all([api('leads',{since:D?.hash}),api('pull',{since:P?.at||0})]);
  if(!a.same){D=a;store.set('leads',D)}
  if(!b.same&&b.data){P=JSON.parse(b.data);store.set('pack',P);const live=new Set((db().posts||[]).map(p=>p.id));for(const k in over)if(!live.has(k))delete over[k];store.set('posts',over)}
  lastSync=Date.now();store.set('at',lastSync);renew();if(loud)toast('اتحدّث')
 }catch(e){if(loud||!D)toast(e.message,1)}
 busy=false;head();const f=document.activeElement;if(!form&&!(f&&/INPUT|TEXTAREA|SELECT/.test(f.tagName)))render()}
function putLead(x){D.leads=L().map(y=>y.id===x.id?x:y);if(!lead(x.id))D.leads.unshift(x);D.hash='';store.set('leads',D)}

/* ---------- notifications ---------- */
const canPush=()=>'serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window;
let bell=store.get('bell',false);
async function subscribe(test){const reg=await navigator.serviceWorker.ready,k=Uint8Array.from(atob(D.vapid.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 let s=await reg.pushManager.getSubscription();
 if(s&&store.get('vapid')!==D.vapid){await s.unsubscribe();s=null}
 s??=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:k});store.set('vapid',D.vapid);
 const c=await caches.open('kx-id'),u='https://id.kraxis.local/act',o=await c.match(u).then(r=>r&&r.json()).catch(()=>null);
 await c.put(u,new Response(JSON.stringify({u:act.u,r:act.r,s:act.s,t:o&&o.r===act.r?o.t:0})));
 await api('sub',{endpoint:s.endpoint,test});store.set('bell',Date.now());bell=Date.now()}
// the address of a phone can change by itself, so it is sent again once a day
async function renew(){if(!D?.vapid||!canPush()||Notification.permission!=='granted'||!bell||Date.now()-bell<864e5)return;try{await subscribe()}catch{}}
function bellCard(){if(!D?.vapid||bell&&(!canPush()||Notification.permission==='granted'))return'';
 if(!canPush())return ios&&!alone()?'<div class="note">علشان توصلك إشعارات، ثبّت التطبيق على الشاشة الرئيسية وافتحه من هناك.</div>':'';
 if(Notification.permission==='denied')return'<div class="note">الإشعارات مقفولة لـ Kraxis من إعدادات الجهاز. افتحها من الإعدادات علشان يوصلك أي ليد جديد.</div>';
 return`<div class="card sec"><h2>فعّل الإشعارات</h2><p class="mute">${mgr()?'يوصلك إشعار أول ما أي سيلز يضيف عميل':'يوصلك إشعار بأي ليد جديد والمتابعات، حتى والتطبيق مقفول'}</p>${btn('bell','فعّل الإشعارات','go wide')}</div>`}

/* ---------- pictures ---------- */
const pics={};let line=Promise.resolve();
async function blobOf(n){const u='https://img.kraxis.local/'+n;let c;try{c=await caches.open('kx-img');const h=await c.match(u);if(h)return h.blob()}catch{}
 const j=await api('getimg',{name:n});if(!j.data)throw Error('الصورة مش موجودة');const b=Uint8Array.from(atob(j.data),x=>x.charCodeAt(0));
 const o=new Blob([b],{type:/\.png$/.test(n)?'image/png':/\.webp$/.test(n)?'image/webp':'image/jpeg'});try{await c?.put(u,new Response(o))}catch{}return o}
function hydrate(){document.querySelectorAll('img[data-n]').forEach(e=>{const n=e.dataset.n;e.removeAttribute('data-n');if(pics[n]){e.src=pics[n];return}line=line.then(async()=>{try{pics[n]??=URL.createObjectURL(await blobOf(n));e.src=pics[n]}catch{e.remove()}})})}
const imgs=l=>l?.length?`<div class="strip">${l.slice(0,8).map(n=>`<img data-n="${esc(n)}" alt="صورة المشروع">`).join('')}</div>`:'';
const pimgs=p=>p.images?.length?imgs(p.images):p.remote?.length?`<div class="strip">${p.remote.slice(0,6).map(u=>/^https:/.test(u)?`<img src="${esc(u)}" alt="صورة المشروع" loading="lazy">`:'').join('')}</div>`:'';
async function sharePics(l,text){toast('بيجهز الصور…');const fs=[];for(const[i,n]of l.entries()){const b=await blobOf(n);fs.push(new File([b],`kraxis-${i+1}.${b.type.split('/')[1].replace('jpeg','jpg')}`,{type:b.type}))}
 if(navigator.canShare?.({files:fs})&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({files:fs,...(text&&{text})})}catch(e){if(e.name!=='AbortError')throw Error('المشاركة مافتحتش. دوس الزرار تاني')}return}
 for(const f of fs){const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();await new Promise(r=>setTimeout(r,250))}toast('الصور نزلت في Downloads')}
async function copy(t,m){try{await navigator.clipboard.writeText(t)}catch{const e=document.createElement('textarea');e.value=t;document.body.append(e);e.select();const ok=document.execCommand('copy');e.remove();if(!ok)throw Error('النسخ مش شغال هنا')}toast(m||'اتنسخ')}

/* ---------- matcher (the same code as the desktop program) ---------- */
let eng;const engine=()=>eng??=(async()=>{await new Promise((ok,no)=>{const s=document.createElement('script');s.src='wasm_exec.js';s.onload=ok;s.onerror=no;document.head.append(s)});const g=new Go(),b=await(await fetch('match.wasm')).arrayBuffer(),w=await WebAssembly.instantiate(b,g.importObject);g.run(w.instance)})().catch(e=>{eng=null;throw Error('محرك الترشيح مانزلش. راجع النت وجرب تاني')});
async function ask(need){await engine();const r=(db().reps||[])[0];const o=JSON.parse(kxMatch(JSON.stringify({text:rq.text,need,projects:projects(),rep:r?{...r,name:r.name}:null,company:db().settings?.company||'Kraxis'})));
 if(!o.need)throw Error('حصلت مشكلة في الترشيح');rq.res=o}

/* ---------- screens ---------- */
const NAV=()=>[['today','النهارده',due().length],['clients','العملاء'],['ask','طلب عميل'],['projects','المشاريع'],mgr()?['team','الفريق']:['posts','البوستات',waiting().length]];
const route=()=>{const[a,b]=location.hash.replace(/^#\/?/,'').split('/');return[a||'today',b?decodeURIComponent(b):'']};
function head(){if(!act)return;const[v]=route();try{const n=due().length;n?navigator.setAppBadge?.(n):navigator.clearAppBadge?.()}catch{}
 $('#top').innerHTML=`<img src="word.png" alt="Kraxis"><span class="who">${esc(D?.name||act.n)}</span><span class="sp"></span>${off?'<span class="off">مفيش نت</span>':''}<button data-a="sync">${busy?'بيتحدث…':'حدّث'}</button>`;
 $('#nav').innerHTML=NAV().map(([k,t,n])=>`<a href="#/${k}" class="${k===v||k==='clients'&&(v==='c'||v==='new')?'on':''}">${svg(k)}${t}${n?`<i>${n}</i>`:''}</a>`).join('')}
const rowOf=(x,why)=>`<div class="li"><a href="#/c/${encodeURIComponent(x.id)}"><b>${esc(x.name||x.phone)}</b><span class="meta">${why&&x.why?`<span class="why">${esc(x.why)}</span>`:stag(x.status)}<span>${esc(x.project==='—'?'':x.project)}</span>${!why&&x.next?`<span>متابعة ${day(x.next)}</span>`:''}${mgr()?`<span>${esc(x.sales||'مش متوزع')}</span>`:''}</span></a><a class="ic" href="${tel(x.phone)}" aria-label="اتصل بـ ${esc(x.name)}">${svg('tel')}</a><a class="ic w" href="${wa(x.phone)}" target="_blank" rel="noreferrer" aria-label="واتساب ${esc(x.name)}">${svg('wa')}</a></div>`;
const V={
today(){const l=due().filter(x=>!flt.rep||x.sales===flt.rep),n=k=>l.filter(x=>k.includes(x.due)).length;
 return`<h1>شغل النهارده</h1><p class="mute">${l.length?`${l.length} عميل، والأهم فوق`:'مفيش حاجة مستنية'}</p>${bellCard()}${mgr()?repPick():''}${n([1])?`<div class="note no">${n([1])} ليد جديد متأخر من غير اتصال</div>`:''}`+
 (l.length?`<div class="list">${l.slice(0,shown).map(x=>rowOf(x,1)).join('')}</div>${more(l)}`:empty('خلصت شغل النهارده','أي متابعة معادها ييجي هتظهر هنا لوحدها.','<a class="btn" href="#/clients">كل العملاء</a>'))},
clients(){const q=norm(flt.q),d=dig(flt.q),l=L().filter(x=>(!flt.rep||x.sales===flt.rep)&&(!flt.st||(flt.st==='-'?!x.status:x.status===flt.st))&&(!q||norm(x.name+' '+x.project+' '+x.fb).includes(q)||d.length>2&&dig(x.phone).includes(d)));
 const c={};L().filter(x=>!flt.rep||x.sales===flt.rep).forEach(x=>c[x.status]=(c[x.status]||0)+1);
 return`<div class="row"><h1 class="grow">العملاء</h1><a class="btn go" href="#/new">عميل جديد</a></div><label class="gap"><input type="search" data-c="q" value="${esc(flt.q)}" placeholder="دور بالاسم أو الرقم أو المشروع" aria-label="بحث"></label>${mgr()?repPick():''}
 <div class="chips">${[['','الكل'],...(c['']?[['-','من غير حالة']]:[]),...(D?.statuses||[]).filter(s=>c[s]).map(s=>[s,s])].map(([v,t])=>`<button class="chip ${flt.st===v?'on':''}" data-a="st" data-v="${esc(v)}">${esc(t)} ${v===''?L().filter(x=>!flt.rep||x.sales===flt.rep).length:v==='-'?c['']:c[v]}</button>`).join('')}</div>`+
 (l.length?`<div class="list">${l.slice(0,shown).map(x=>rowOf(x)).join('')}</div>${more(l)}`:empty('مفيش عملاء هنا',L().length?'غيّر البحث أو الحالة.':'أول ما يتوزع عليك ليد هيظهر هنا.'))},
c(id){const x=lead(id);if(!x)return back('clients')+empty('العميل ده مش عندك','ممكن يكون اتنقل لسيلز تاني.');
 form??={id,set:{},pro:{},called:null};const s=form.set,g=k=>s[k]!==undefined?s[k]:x[k],st=g('status'),cl=closed(st),ls=D.lists||[],pv=k=>form.pro[k]!==undefined?form.pro[k]:x.pro[k];
 const sel=(k,i,t)=>`<label>${t}<select data-c="pro" data-k="${k}">${opts([['','مش محدد'],...new Set([...(ls[i]||[]),...(pv(k)?[pv(k)]:[])])],pv(k))}</select></label>`;
 const ch=Object.keys(s).length||Object.keys(form.pro).length,called=form.called??!!(s.status!==undefined||s.fb!==undefined);
 return back('clients')+`<h1>${esc(x.name||'من غير اسم')}</h1><div class="row sm mute"><bdi>${esc(x.phone)}</bdi>${x.cls?`<span class="tag">${esc(x.cls)}</span>`:''}${x.dup?'<span class="tag wait">مكرر</span>':''}<span>${x.at?'جه يوم '+cairo(new Date(x.at),{day:'numeric',month:'long'}):''}</span></div>
 ${x.why||x.alert?`<div class="note">${esc(x.why||x.alert)}</div>`:''}
 <div class="act"><a class="btn go" href="${tel(x.phone)}">${svg('tel')}اتصل</a><a class="btn wa" href="${wa(x.phone)}" target="_blank" rel="noreferrer">${svg('wa')}واتساب</a></div>
 ${form.clash?`<div class="note no">البيانات دي اتغيرت في الشيت وإنت بتكتب. الموجود دلوقتي: ${esc([form.clash.status,form.clash.next&&'متابعة '+day(form.clash.next),form.clash.fb].filter(Boolean).join(' | '))}. راجعها ودوس حفظ تاني لو عايز كلامك يحل مكانها.</div>`:''}
 <div class="card"><label>الحالة</label><div class="pick">${D.statuses.map(v=>`<button type="button" class="chip ${v===st?'on':''}" data-a="setst" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>
 ${cl?`<div class="gap">${sel(5,4,'سبب الرفض')}</div>`:`<label class="gap">المتابعة الجاية<input type="date" data-c="next" min="${iso()}" value="${esc(g('next'))}"></label><div class="pick">${[[1,'بكرة'],[3,'بعد 3 أيام'],[7,'بعد أسبوع'],[30,'بعد شهر']].map(([n,t])=>`<button type="button" class="chip ${g('next')===iso(n)?'on':''}" data-a="setnext" data-v="${iso(n)}">${t}</button>`).join('')}</div>`}
 <label class="gap">الفيدباك<textarea rows="4" data-c="fb" placeholder="العميل قال إيه؟">${esc(g('fb'))}</textarea></label>
 <label class="chk"><input type="checkbox" data-c="called" ${called?'checked':''}>سجّل إني كلمته دلوقتي</label>${x.call?`<div class="sm mute">آخر مكالمة: ${when(x.call)}</div>`:''}</div>
 <div class="card sec"><h2>طلب العميل</h2><div class="f2"><label class="w">المشروع<select data-c="project">${opts([...new Set([...(D.projects||[]),x.project])],g('project'))}</select></label>${sel(0,0,'المقدم المتاح')}${sel(1,1,'ناوي يحجز إمتى')}${sel(2,2,'الوحدة المطلوبة')}${sel(3,3,'كاش ولا قسط')}<label class="w">سؤال العميل<input data-c="pro" data-k="4" value="${esc(pv(4))}"></label></div>${btn('match','رشّح له مشروع','wide gap')}${x.ans?`<details><summary>إجابات الفورم</summary><pre>${esc(x.ans.split(/\s*\|\s*/).join('\n'))}</pre></details>`:''}</div>
 ${mgr()?`<div class="card sec"><label>السيلز<select data-c="assign">${opts([['','مش متوزع'],...D.team],x.sales)}</select></label></div>`:''}
 <div class="card sec"><details data-hist="${esc(id)}"><summary>سجل المكالمات${x.tries?` (${x.tries})`:''}</summary><div id="hist" class="mute">بيتحمّل…</div></details></div>
 <div class="bar">${btn('save',form.wait?'بيتحفظ…':'حفظ','go wide',(ch||form.called)&&!form.wait?'':'disabled')}</div>`},
new(){const f=form?.neu?form:(form={neu:true,project:'',status:''});
 return back('clients')+`<h1>عميل جديد</h1><p class="mute">بيتسجل في شيت الليدز باسمك</p><form class="card" data-f="add"><label>الاسم<input name="name" required maxlength="80" autocomplete="off" value="${esc(f.name)}"></label><label class="gap">الموبايل<input name="phone" required type="tel" inputmode="tel" class="ltr" maxlength="25" autocomplete="off" value="${esc(f.phone)}" placeholder="01xxxxxxxxx"></label>${mgr()?`<label class="gap">السيلز<select name="sales" required>${opts([['','اختار'],...D.team],f.sales)}</select></label>`:''}
 <div class="f2 gap"><label>المشروع<select name="project">${opts([['','مش محدد'],...(D?.projects||[]).filter(p=>p!=='—')],f.project)}</select></label><label>الحالة<select name="status">${opts([['','لسه متكلمناش'],...(D?.statuses||[])],f.status)}</select></label></div><label class="gap">المتابعة الجاية<input type="date" name="next" min="${iso()}" value="${esc(f.next)}"></label><label class="gap">ملاحظات<textarea name="fb" rows="3">${esc(f.fb)}</textarea></label><button class="btn go wide gap" ${f.wait?'disabled':''}>${f.wait?'بيتسجل، ممكن ياخد نص دقيقة…':'سجّل العميل'}</button></form>`},
ask(){const r=rq.res,x=rq.lead&&lead(rq.lead),n=(k,t)=>`<label>${t}<input inputmode="numeric" class="ltr" data-c="need" data-k="${k}" value="${r.need[k]?Math.round(r.need[k]).toLocaleString('en'):''}"></label>`;
 const ch=(k,bad)=>r.need[k].map(v=>`<button type="button" class="chip" data-a="ndel" data-k="${k}" data-v="${esc(v)}">${bad?'مش عايز ':''}${esc(v)} ✕</button>`).join('');
 return`<h1>طلب عميل</h1><p class="mute">${x?`بترشّح لـ ${esc(x.name)} <button class="chip" data-a="unlead">شيل العميل</button>`:'اكتب طلب العميل زي ما قاله'}</p><form class="card" data-f="ask"><textarea name="text" rows="3" data-c="ask" required aria-label="طلب العميل" placeholder="مثال: عايز شاليه غرفتين في الساحل، معاه 300 ألف مقدم ويقدر يدفع 25 ألف في الشهر">${esc(rq.text)}</textarea><button class="btn go wide gap">هات أنسب المشاريع</button><div class="sm mute gap">بيدور في ${projects().length} مشروع متاح</div></form>`+
 (r?`<details class="card sec"><summary>فهمت الطلب كده، عدّل لو محتاج</summary><div class="f2">${n('budget','الميزانية')}${n('down','المقدم')}${n('monthly','القسط في الشهر')}${n('rooms','الغرف')}${n('area','المساحة')}<label>الاستلام لحد سنة<input inputmode="numeric" class="ltr" data-c="need" data-k="delivery" value="${r.need.delivery||''}"></label></div><div class="pick">${ch('places')}${ch('avoid',1)}${ch('types')}</div><div class="f2 gap"><select data-c="nadd" data-k="places" aria-label="ضيف مكان">${opts([['','+ مكان'],...r.places],'')}</select><select data-c="nadd" data-k="types" aria-label="ضيف نوع">${opts([['','+ نوع الوحدة'],...r.types],'')}</select></div></details>`+
 (r.results.length?(r.results[0].score<55?'<div class="note">مفيش مشروع مطابق. دي أقرب حاجة متاحة، وراجع أسباب الاختلاف قبل ما تبعت.</div>':'')+r.results.map((m,i)=>{const p=projects().find(y=>y.id===m.projectId)||{},c=m.score>=80?'ok':m.score>=55?'wait':'no';
 return`<article class="card sec"><div class="row"><h2 class="grow" style="margin:0">${esc(p.name)}</h2><span class="tag ${c}">${m.score}%</span></div><div class="mute">${esc([p.location,p.developer].filter(Boolean).join('، '))}</div>${pimgs(p)}
 <div class="fit">${m.reasons.map(y=>`<span class="r-${y.ok}">${{yes:'✓',near:'≈',no:'✕',unknown:'؟'}[y.ok]} ${esc(y.text)}</span>`).join('')}</div>${facts(p,m.offer.base?'':[m.offer.types?.join(' '),m.offer.rooms&&m.offer.rooms+' غرف',m.offer.area&&m.offer.area+' م²',m.offer.price&&Math.round(m.offer.price).toLocaleString('en')+' جنيه'].filter(Boolean).join('، '))}
 ${m.plan.lines?.length?`<h2 class="gap">خطة الدفع</h2><dl>${m.plan.lines.map(y=>`<dt>${esc(y.label)}</dt><dd>${esc(y.value)}</dd>`).join('')}</dl>${m.plan.approx?'<p class="sm mute gap">القسط تقريبي. أكده من المطور.</p>':''}`:''}
 <div class="act"><a class="btn wa" target="_blank" rel="noreferrer" href="${x?wa(x.phone,m.message):'https://wa.me/?text='+encodeURIComponent(m.message)}">${svg('wa')}ابعت واتساب</a>${btn('mcopy','انسخ الرسالة','',`data-i="${i}"`)}</div>${p.images?.length?btn('ppics','ابعت الصور','wide',`data-id="${p.id}"`):''}<details><summary>شوف الرسالة</summary><pre>${esc(m.message)}</pre></details></article>`}).join(''):empty(projects().length?'محتاج تفاصيل أكتر':'مفيش مشاريع متاحة',projects().length?'اكتب المكان أو الميزانية أو المقدم والقسط.':'المشاريع بتوصلك من المدير.')):'')},
projects(){const q=norm(flt.pq),l=projects().filter(p=>!q||norm([p.name,p.developer,p.location,p.units].join(' ')).includes(q));
 return`<h1>المشاريع</h1><p class="mute">${projects().length} مشروع متاح، والأسعار بتتحدث من المدير</p>${projects().length>4?`<label><input type="search" data-c="pq" value="${esc(flt.pq)}" placeholder="دور على مشروع أو مكان" aria-label="بحث"></label>`:''}`+
 (l.length?l.map(p=>`<article class="card sec"><h2>${esc(p.name)}</h2><div class="mute">${esc([p.location,p.developer].filter(Boolean).join('، '))}</div>${pimgs(p)}${facts(p)}<div class="row gap">${btn('pcopy','انسخ التفاصيل','',`data-id="${p.id}"`)}${p.images?.length?btn('ppics','ابعت الصور','',`data-id="${p.id}"`):''}</div></article>`).join(''):empty('مفيش مشاريع','أول ما المدير يفعّل مشروع هيظهر هنا.'))},
posts(){const w=waiting(),dn=posts().filter(p=>p.status==='done').sort((a,b)=>b.doneAt-a.doneAt).slice(0,15),g=id=>(db().groups||[]).find(x=>x.id===id)||{},pr=id=>(db().projects||[]).find(x=>x.id===id)||{};
 return`<h1>البوستات</h1><p class="mute">${w.length?`${w.length} بوست مستني النشر`:'مفيش بوستات مستنية'}</p>`+(w.length?w.map(p=>`<article class="card sec"><h2>${esc(g(p.groupId).name)}</h2><div class="mute">${esc(pr(p.projectId).name)}</div>${pr(p.projectId).stopped?'<div class="note no">المشروع ده اتوقف. اسأل المدير قبل النشر.</div>':p.stale?'<div class="note">بيانات المشروع اتغيرت بعد كتابة الكابشن. اسأل المدير قبل النشر.</div>':''}${g(p.groupId).ads==='unknown'?'<div class="note">راجع قوانين الجروب قبل ما تنشر إعلان.</div>':''}${imgs(p.images)}<details><summary>شوف الكابشن</summary><pre>${esc(p.caption)}</pre></details>
 <div class="act">${btn('pimg','1. احفظ الصور','',`data-id="${p.id}" ${p.images?.length?'':'disabled'}`)}${btn('popen','2. انسخ وافتح الجروب','go',`data-id="${p.id}"`)}${btn('pdone','3. اتنشر','',`data-id="${p.id}"`)}${btn('pskip','تخطي','',`data-id="${p.id}"`)}</div></article>`).join(''):empty('مفيش بوستات ليك دلوقتي','أول ما المدير يعمل خطة هتلاقي بوستاتك هنا.'))+
 (dn.length?`<h2 class="sec">اللي اتنشر</h2>${dn.map(p=>`<form class="card sec" data-f="res" data-id="${p.id}"><b>${esc(g(p.groupId).name)}</b><div class="sm mute">${esc(pr(p.projectId).name)}، ${when(p.doneAt)}</div><div class="f2 gap" style="grid-template-columns:repeat(3,1fr)">${[['reactions','تفاعل'],['comments','كومنتات'],['leads','عملاء']].map(([k,t])=>`<label>${t}<input name="${k}" inputmode="numeric" value="${p.tracked?p[k]||0:''}"></label>`).join('')}</div><button class="btn gap">سجّل النتيجة</button></form>`).join('')}`:'')},
team(){if(!mgr())return V.today();const t=[...D.team,''].map(n=>{const l=L().filter(x=>x.sales===n);return{n,l}}).filter(x=>x.n||x.l.length);
 const c=(l,f)=>l.filter(f).length||'';
 return`<h1>الفريق</h1><p class="mute">دوس على اسم السيلز تشوف عملاءه</p><div class="card tbl"><table><tr><th>السيلز</th><th>عملاء</th><th>من غير حالة</th><th>متأخر</th><th>مهتم وزيارة</th><th>حجز</th><th>الإشعارات</th></tr>${t.map(({n,l})=>`<tr><td><a href="#/clients" data-a="frep" data-v="${esc(n)}">${esc(n||'مش متوزع')}</a></td><td>${l.length}</td><td>${c(l,x=>!x.status)}</td><td>${c(l,x=>x.due===1||x.due===3)}</td><td>${c(l,x=>['hot','appt','visit'].includes(x.kind))}</td><td>${c(l,x=>x.kind==='booked')}</td><td>${n?D.bells?.[n]?'<span class="tag ok">شغالة</span>':'<span class="tag">لسه</span>':''}</td></tr>`).join('')}</table></div>`}
};
const back=v=>`<a class="back" href="#/${v}">› رجوع</a>`;
const more=l=>l.length>shown?btn('more',`اعرض كمان (${l.length-shown})`,'wide gap'):'';
const repPick=()=>`<label class="gap"><select data-c="rep" aria-label="السيلز">${opts([['','كل السيلز'],...(D?.team||[])],flt.rep)}</select></label>`;
const facts=(p,u)=>`<dl class="gap">${[['الوحدة المرشحة',u],['السعر',u?'':p.price&&'يبدأ من '+p.price],['المقدم',u!==undefined?'':p.down],['التقسيط',u!==undefined?'':p.years],['الوحدات',p.units],['المساحات',p.area],['الاستلام',p.delivery]].filter(x=>x[1]).map(x=>`<dt>${x[0]}</dt><dd>${esc(x[1])}</dd>`).join('')}</dl>${p.variants&&u===undefined?`<details><summary>أسعار الوحدات</summary><pre>${esc(p.variants)}</pre></details>`:''}${p.features?`<ul>${p.features.split('\n').filter(x=>x.trim()).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}`;
const ptext=p=>['✨ '+p.name,...[['📍',p.location],['🏗️',p.developer],['🏠',p.units],['📐',p.area],['💰',p.price&&'يبدأ من '+p.price],['💵',p.down&&'مقدم '+p.down],['🗓️',p.years],['📦',p.delivery&&'استلام '+p.delivery]].filter(x=>x[1]).map(x=>x.join(' ')),...(p.features||'').split('\n').filter(x=>x.trim()).map(x=>'✔️ '+x)].join('\n');

/* ---------- first run ---------- */
const alone=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,android=/Android/.test(navigator.userAgent);
function readCode(s){const m=String(s).replace(/\s+/g,'').match(/KX1\.([\w-]+)/);if(!m)return null;try{const j=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));return okURL(j.U)&&/^([a-f0-9]{16}|manager)$/.test(j.R)&&j.S?{u:j.U,r:j.R,s:j.S,n:j.N||'',code:m[0]}:null}catch{return null}}
async function start(a){if(act&&act.r!==a.r){store.wipe();D=P=null;over={}}act=a;off=false;const r=await api('leads',{}).catch(e=>{act=null;throw e});locked=false;store.set('locked',false);store.set('act',act);D=r;store.set('leads',D);navigator.storage?.persist?.()}
function gate(){document.body.className='out';
 const steps=ios?`<ol><li>${btn('ccode','انسخ كودك','go')}</li><li>دوس زرار المشاركة في Safari، وبعده «Add to Home Screen» أو «إضافة إلى الشاشة الرئيسية».</li><li>افتح Kraxis من الشاشة الرئيسية والصق الكود مرة واحدة.</li></ol>`:installer?btn('install','ثبّت التطبيق','go wide'):android?'<ol><li>من قايمة Chrome (الثلاث نقط) اختار «Install app» أو «إضافة إلى الشاشة الرئيسية».</li><li>افتح Kraxis من الشاشة الرئيسية.</li></ol>':'<ol><li>افتح اللينك ده من Chrome أو Edge.</li><li>دوس علامة التثبيت في آخر شريط العنوان، أو من القايمة «Install Kraxis».</li></ol>';
 $('#main').innerHTML=`<div class="gate"><img class="mk" src="icon-192.png" alt="">`+(act?`<h1>أهلاً ${esc(act.n)}</h1><p>ثبّت Kraxis على جهازك علشان يفتح زي أي برنامج</p><div class="card">${steps}</div>${btn('skip','كمل من المتصفح','wide gap')}`:
 `<h1>${locked?'التطبيق مقفول':'Kraxis CRM'}</h1><p>${locked?'المدير قفل التطبيق على الجهاز ده. اطلب منه لينك جديد.':'الصق اللينك أو الكود اللي بعته لك المدير'}</p><form class="card" data-f="act"><label>كود الدخول<textarea name="code" class="ltr" rows="3" required autocomplete="off" placeholder="KX1...."></textarea></label><button class="btn go wide gap">ادخل</button></form>`)+'</div>'}
let gated=false;
function render(){if(!act||gated)return gate();document.body.className='';const[v,id]=route();if(v!=='c'&&v!=='new'||form&&(v==='c')!==!form.neu||form&&v==='c'&&form.id!==id)form=null;head();
 if(!D&&v!=='ask'&&v!=='projects'){$('#main').innerHTML=empty(busy?'بيحمّل بياناتك…':'لسه مفيش بيانات',busy?'أول مرة بتاخد ثواني.':'راجع النت ودوس حدّث.');return}
 $('#main').innerHTML=(Object.hasOwn(V,v)?V[v]:V.today)(id);hydrate()}
const keep=()=>{const y=scrollY,o=document.querySelector('[data-hist]')?.open,h=$('#hist')?.innerHTML;render();if(o){const d=document.querySelector('[data-hist]');if(d){$('#hist').innerHTML=h;d.dataset.done=1;d.open=true}}scrollTo(0,y)};

/* ---------- actions ---------- */
const post=id=>posts().find(p=>p.id===id);
function report(id,c){const p=post(id);over[id]={id,status:p.status,doneAt:p.doneAt||0,link:p.link||'',tracked:!!p.tracked,reactions:p.reactions||0,comments:p.comments||0,leads:p.leads||0,...c,updatedAt:Date.now()};store.set('posts',over);store.set('unsent',true);render();sync()}
const A={
async bell(e){e.disabled=true;if(await Notification.requestPermission()!=='granted'){render();throw Error('الإشعارات مااتفعلتش. وافق عليها لما الموبايل يسألك')}
 try{await subscribe(1);toast('اتفعلت. هيوصلك إشعار تجربة خلال نص دقيقة')}catch(x){throw Error(/[\u0600-\u06ff]/.test(x.message)?x.message:'الإشعارات مااشتغلتش على المتصفح ده. جرب من Chrome أو من التطبيق المثبت')}finally{render()}},
sync:()=>sync(1),more(){shown+=80;keep()},st(e){flt.st=e.dataset.v;shown=60;render()},frep(e){flt.rep=e.dataset.v;flt.st=''},
setst(e){const x=lead(form.id),v=e.dataset.v;form.set.status=v;if(v===x.status)delete form.set.status;if(closed(v)){if(x.next)form.set.next='';else delete form.set.next}else if(form.set.next==='')delete form.set.next;keep()},
setnext(e){form.set.next=e.dataset.v;if(e.dataset.v===lead(form.id).next)delete form.set.next;keep()},
async save(){const f=form,x=lead(f.id),set={...f.set};if(Object.keys(f.pro).length)set.pro={...f.pro};if(f.called??!!(set.status!==undefined||set.fb!==undefined))set.called=true;
 const src=f.clash||x,base={};for(const k of['status','next','fb','project'])if(set[k]!==undefined)base[k]=src[k];
 f.wait=true;keep();try{const r=await api('save',{id:f.id,set,base});f.wait=false;if(r.clash){f.clash=r.clash;if(form===f){keep();scrollTo(0,0)}toast('البيانات اتغيرت في الشيت. راجع قبل الحفظ',1);return}
 putLead(r.lead);if(form===f){form=null;render()}toast(r.late?'اتحفظ. خانات طلب العميل سجلها كمان دقايق، الليد لسه جديد':'اتحفظ في الشيت',r.late)}catch(e){f.wait=false;if(form===f)keep();throw e}},
async match(){const x=lead(form.id),p=k=>form.pro[k]??x.pro[k],fb=form.set.fb??x.fb;rq={text:[p(2),p(0)&&'مقدم '+p(0),p(3)==='كاش'?'كاش':'',p(4)].filter(Boolean).join('، '),res:null,lead:x.id};if(Object.keys(form.set).length)toast('احفظ تعديلاتك الأول',1);else location.hash='#/ask'},
unlead(){rq.lead='';render()},ndel(e){const n=rq.res.need;n[e.dataset.k]=n[e.dataset.k].filter(v=>v!==e.dataset.v);return ask(n).then(keep)},
mcopy:e=>copy(rq.res.results[e.dataset.i].message,'الرسالة اتنسخت'),pcopy:e=>copy(ptext(projects().find(p=>p.id===e.dataset.id)),'التفاصيل اتنسخت'),
ppics:e=>sharePics(projects().find(p=>p.id===e.dataset.id).images.slice(0,8)),pimg:e=>sharePics(post(e.dataset.id).images),
async popen(e){const p=post(e.dataset.id),g=db().groups.find(x=>x.id===p.groupId);await copy(p.caption,'الكابشن اتنسخ. الصقه في الجروب');if(/^https:\/\/([\w-]+\.)?facebook\.com\//.test(g?.url))window.open(g.url,'_blank','noopener')},
pdone:e=>report(e.dataset.id,{status:'done',doneAt:Date.now()}),pskip:e=>report(e.dataset.id,{status:'skipped'}),
skip(){gated=false;store.set('noinstall',true);history.replaceState(null,'','#/today');render();sync()},ccode:()=>copy(act.code,'الكود اتنسخ'),
async install(){installer.prompt();const r=await installer.userChoice;installer=null;if(r.outcome==='accepted')A.skip();else gate()}
};
const run=async f=>{try{await f()}catch(e){toast(e.message||'حصلت مشكلة',1)}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)run(()=>A[b.dataset.a](b))});
const dirty=()=>{const b=document.querySelector('[data-a=save]');if(b&&form)b.disabled=!!form.wait||!(Object.keys(form.set).length||Object.keys(form.pro).length||form.called)};
document.addEventListener('input',e=>{const t=e.target,c=t.dataset.c;
 if(c==='q'||c==='pq'){flt[c]=t.value;shown=60;const p=t.selectionStart;render();const n=document.querySelector(`[data-c=${c}]`);n.focus();try{n.setSelectionRange(p,p)}catch{}}
 if(c==='ask')rq.text=t.value;
 if(c==='fb'){const first=form.set.fb===undefined;form.set.fb=t.value;if(t.value.trim()===lead(form.id).fb)delete form.set.fb;const k=document.querySelector('[data-c=called]');if(first&&k&&form.called===null)k.checked=true;dirty()}
 if(c==='pro'&&t.tagName==='INPUT'){form.pro[t.dataset.k]=t.value.trim();dirty()}
 if(form?.neu&&t.name)form[t.name]=t.value});
document.addEventListener('change',e=>{const t=e.target,c=t.dataset.c;
 if(c==='rep'){flt.rep=t.value;shown=60;render()}
 if(c==='next'){form.set.next=t.value;if(t.value===lead(form.id).next)delete form.set.next;keep()}
 if(c==='project'){form.set.project=t.value;if(t.value===lead(form.id).project)delete form.set.project;dirty()}
 if(c==='pro'&&t.tagName==='SELECT'){form.pro[t.dataset.k]=t.value;if(t.value===lead(form.id).pro[t.dataset.k])delete form.pro[t.dataset.k];dirty()}
 if(c==='called'){form.called=t.checked;dirty()}
 if(c==='need'){const n=rq.res.need;n[t.dataset.k]=Number(dig(t.value))||0;run(()=>ask(n).then(keep))}
 if(c==='nadd'&&t.value){const n=rq.res.need;if(!n[t.dataset.k].includes(t.value))n[t.dataset.k].push(t.value);run(()=>ask(n).then(keep))}
 if(c==='assign')run(async()=>{if(!t.value){t.value=lead(form.id).sales;throw Error('اختار السيلز')}t.disabled=true;toast('بيتنقل…');try{const r=await api('assign',{id:form.id,sales:t.value});putLead(r.lead);toast('اتنقل لـ '+r.lead.sales)}finally{keep()}})});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,o=Object.fromEntries(new FormData(f));run(async()=>{
 if(f.dataset.f==='act'){const a=readCode(o.code);if(!a)throw Error('الكود ناقص أو مش صحيح. انسخه كامل من رسالة المدير');f.querySelector('button').disabled=true;try{await start(a)}finally{f.querySelector('button').disabled=false}gated=false;history.replaceState(null,'','#/today');render();sync()}
 if(f.dataset.f==='ask'){rq.text=o.text;const b=f.querySelector('button');b.disabled=true;b.textContent='بيدور…';try{await ask()}finally{render()}}
 if(f.dataset.f==='res')report(f.dataset.id,{tracked:true,reactions:Number(dig(o.reactions)),comments:Number(dig(o.comments)),leads:Number(dig(o.leads))});
 if(f.dataset.f==='add'){const m=form;m.wait=true;render();try{const r=await api('add',o);m.wait=false;if(r.pending){form=null;toast('اتكتب في شيتك وهيظهر هنا خلال دقايق');location.hash='#/clients';return}
  const x=r.lead||r.exists;putLead(x);form=null;toast(r.exists?'العميل ده مسجل عندك قبل كده':'اتسجل');location.replace('#/c/'+encodeURIComponent(x.id))}catch(x){m.wait=false;if(form===m)render();throw x}}})});
document.addEventListener('toggle',e=>{const d=e.target;if(!d.dataset?.hist||!d.open||d.dataset.done)return;d.dataset.done=1;run(async()=>{try{const r=await api('hist',{id:d.dataset.hist});$('#hist').innerHTML=r.rows.length?`<div class="hist">${r.rows.map(h=>`<div>${stag(h.status)} <span class="sm mute">${when(h.call||h.at)}، ${esc(h.sales)}</span>${h.fb?`<br><span style="color:var(--ink)">${esc(h.fb)}</span>`:''}</div>`).join('')}</div>`:'لسه مفيش مكالمات متسجلة'}catch(x){d.dataset.done='';$('#hist').textContent='السجل مانزلش';throw x}})},true);
addEventListener('hashchange',()=>{if(/KX1\./.test(location.hash))return boot();shown=60;render();scrollTo(0,0)});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installer=e;if(gated)gate()});
addEventListener('online',()=>sync());document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-lastSync>6e4)sync()});
setInterval(()=>{if(!document.hidden&&Date.now()-lastSync>(mgr()?55e3:17e4))sync()},3e4);
navigator.serviceWorker?.addEventListener('message',e=>{if(e.data==='sync')sync();else if(String(e.data).startsWith('open:/')){form=null;location.hash='#'+e.data.slice(5);sync()}});
async function boot(){const a=readCode(decodeURIComponent(location.hash));if(a){history.replaceState(null,'',location.pathname);act=null;gate();$('.gate p').textContent='بيفتح حسابك…';try{await start(a);gated=!alone();render();if(!gated)sync()}catch(e){gate();$('[name=code]').value=a.code;toast(e.message,1)}return}render();sync()}
if('serviceWorker'in navigator&&(location.protocol==='https:'||TEST)){navigator.serviceWorker.register('sw.js').catch(()=>{});let had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!form)location.reload();had=true})}
boot();
