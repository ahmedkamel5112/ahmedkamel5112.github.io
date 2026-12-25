{
const S = window.SITE, $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const svg = d => `<svg viewBox="0 0 24 24">${d}</svg>`;
const I = {
  camera: '<rect x="2.500" y="7" width="13" height="11" rx="2.500"/><path d="M15.500 11l6-3v9l-6-3z"/>',
  cut: '<circle cx="6" cy="6.500" r="2.500"/><circle cx="6" cy="17.500" r="2.500"/><path d="M8.200 8l12 9M8.200 16l12-9"/>',
  mic: '<rect x="8.500" y="2.500" width="7" height="12" rx="3.500"/><path d="M5 11.500a7 7 0 0 0 14 0M12 18.500V22"/>',
  ads: '<path d="M3 10v4l12 4.500v-13zM15 9.500a2.700 2.700 0 0 1 0 5M6.500 15.500l1.200 5h3l-1.200-4"/>',
  idea: '<path d="M9 17.500h6M10 21h4M8.500 14.500a6 6 0 1 1 7 0c-.6.500-.8 1.200-.8 3h-5.400c0-1.800-.2-2.500-.8-3z"/>',
  play: '<path d="M8 5l11 7-11 7z"/>', pause: '<path d="M8 5h2.500v14H8zM14 5h2.500v14H14z"/>', plus: '<path d="M12 5v14M5 12h14"/>', arrow: '<path d="M4 12h16M14 6l6 6-6 6"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.200"/><path d="M17.200 6.800h.01"/>',
  realestate: '<path d="M4 21V8l8-5v18M12 9l8 3v9M2 21h20M8 10v1M8 14v1M16 15v1"/>',
  hotels: '<path d="M3 19V6M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11.500" r="2"/>',
  food: '<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21v-7M17 14c-3 0-3-11 0-11z"/>',
  fabrics: '<path d="M5 4h11a3 3 0 0 1 0 6H5zM5 10v10h11V10M16 4a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3M9 14h3"/>',
  perfume: '<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M10 10V7h4v3M9 4h6v3H9zM5 15h14"/>',
  places: '<path d="M3 10c2-5 6-7 9-7s7 2 9 7zM12 3v18M8 21h8"/>',
  industry: '<path d="M3 21V10l6 4v-4l6 4V4h5v17zM7 17h2M13 17h2"/>',
  gym: '<path d="M7 6v12M17 6v12M4 9v6M20 9v6M7 12h10"/>'
};
// رسومات الورك شوب: كادر الموبايل، حركات الكاميرا، توزيع الإضاءة
const D = [
  '<rect x="62" y="8" width="76" height="134" rx="13"/><path class="t" d="M87 8v134M113 8v134M62 53h76M62 97h76"/><circle class="f" cx="113" cy="53" r="9"/><path d="M101 86c0-15 24-15 24 0"/>',
  '<rect x="79" y="42" width="42" height="66" rx="8"/><circle class="f" cx="100" cy="60" r="6"/><path class="a" d="M66 75H22M32 65L22 75l10 10M134 75h44M168 65l10 10-10 10M100 32V8M92 16l8-8 8 8M100 118v24M92 134l8 8 8-8"/>',
  '<path class="b" d="M44 30l46 28-18 22zM160 42l-42 20 12 20zM100 146L84 98h32z"/><circle cx="100" cy="74" r="15"/><circle class="f" cx="38" cy="25" r="9"/><circle class="f" cx="166" cy="38" r="6"/><rect x="92" y="126" width="16" height="20" rx="4"/>'
];
// icon, left %, top %, size px, rotation, blur, style
const O = ['#3f41ff', '#0002c0', '#fff'], K = ['#1c1c8e', '#00003a', '#00b8ff'], W = ['#6fd6ff', '#0092d6', '#00001e'];
$('#tiles').innerHTML = [
  ['camera', 21, 17, 92, -10, 0, O], ['cut', 13, 45, 74, 9, 0, K], ['idea', 25, 60, 56, -8, 0, W], ['camera', 9, 22, 32, 14, 1.500, K], ['ads', 6, 66, 34, -14, 1.500, O],
  ['mic', 72, 14, 92, 9, 0, K], ['ads', 82, 42, 78, -9, 0, O], ['cut', 73, 62, 50, 12, 0, W], ['idea', 91, 20, 34, -12, 1.500, O], ['mic', 92, 68, 32, 10, 1.500, K]
].map(([i, x, y, s, r, f, [a, b, c]], n) => `<div class="tile" style="left:${x}%;top:${y}%;--s:clamp(${s * .5}px,${s / 12}vw,${s}px);--r:${r}deg;--f:${f}px;--a:${a};--b:${b};--c:${c};--d:-${n * 1.300}s">${svg(I[i])}</div>`).join('');

const store = { get(k) { try { return localStorage.getItem(k) } catch { return null } }, set(k, v) { try { localStorage.setItem(k, v) } catch {} } };
// اللغة: من آخر الرابط (#tr) أو آخر اختيار للزائر أو لغة المتصفح
const LANGS = { en: 'English', ar: 'العربية', tr: 'Türkçe' };
let lang = [location.hash.slice(1), store.get('lang'), (navigator.language || '').slice(0, 2)].find(l => Object.hasOwn(LANGS, l)) || 'en';
const tx = o => o[lang] ?? o.en;
let cat = 'all', T, videos = [], limit = 12;
const clipOf = id => ({ video: `media/${id}.mp4`, poster: `media/${id}.jpg` });
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const loop = (src, poster, ar) => `<video class="media" style="--ar:${ar}" src="${esc(src)}"${poster ? ` poster="${esc(poster)}"` : ''} muted loop playsinline preload="metadata" ${calm ? 'controls' : ''}></video>`;
const show = S.showPlaceholders;
const wa = m => `https://wa.me/${S.whatsapp}${m ? '?text=' + encodeURIComponent(m) : ''}`;

function media(o, label, icon, ar) {
  const st = ar ? ` style="--ar:${ar}"` : '';
  const inner = `${o.poster ? `<img src="${esc(o.poster)}" alt="" loading="lazy">` : o.video ? `<video src="${esc(o.video)}#t=0.500" preload="metadata" muted playsinline></video>` : ''}<span class="go">${svg(I.play)}</span>`;
  if (o.video) return `<button class="media" data-v="${videos.push(o.video) - 1}" aria-label="${esc(T.watch)}"${st}>${inner}</button>`;
  if (o.link) return `<a class="media" href="${esc(o.link)}" target="_blank" rel="noopener" aria-label="${esc(T.watch)}"${st}>${inner}</a>`;
  return show ? `<div class="media ph"${st}>${svg(I[icon])}<span>${esc(label)}</span></div>` : '';
}

const shape = {
  documentary: i => 28 + 34 * Math.abs(Math.sin(i / 9)) + 14 * Math.sin(i * 1.700) ** 2,
  news: i => (i % 14 > 11 ? 10 : 44 + 24 * Math.sin(i * 2.100) ** 2)
};
const audio = new Audio(); let playing = '';
function paintAudio() {
  $$('.v').forEach(v => {
    const on = v.dataset.k === playing, b = v.querySelector('button'), bars = v.querySelectorAll('.wave b');
    const at = on && audio.duration ? audio.currentTime / audio.duration * bars.length : 0;
    bars.forEach((e, i) => e.classList.toggle('on', i < at));
    if (b) { const go = on && !audio.paused; b.innerHTML = svg(go ? I.pause : I.play); b.setAttribute('aria-label', `${go ? T.pause : T.play} ${T.voiceItems[v.dataset.k][0]}`); }
  });
}
['timeupdate', 'play', 'pause', 'ended'].forEach(e => audio.addEventListener(e, paintAudio));

function grid() {
  const count = k => S.work.filter(w => k === 'all' || w.cat === k).length, list = S.work.filter(w => cat === 'all' || w.cat === cat);
  $('#chips').innerHTML = ['all', ...Object.keys(S.cats).filter(count)].map(k => `<button data-c="${k}" aria-pressed="${k === cat}">${esc(k === 'all' ? T.all : tx(S.cats[k]))} <span>${count(k)}</span></button>`).join('');
  $('#grid').innerHTML = list.slice(0, limit).map(w => `<article class="card">${media(clipOf(w.id), '', w.cat, '3/4')}<h3>${esc(tx(w.title))}</h3><p>${esc(tx(w.sub))}</p></article>`).join('');
  $('#more').hidden = list.length <= limit;
}

function link() {
  const n = $('#fname').value.trim(), b = $('#fbrief').value.trim(), [hi, ty, de] = T.msg;
  $('#send').href = wa([n && `${hi} ${n}.`, `${ty} ${$('#ftype').selectedOptions[0]?.text || ''}`, b && `${de} ${b}`].filter(Boolean).join('\n'));
  try { sessionStorage.setItem('draft', JSON.stringify([$('#fname').value, $('#ftype').selectedIndex, $('#fbrief').value])) } catch {}
}

function render() {
  T = S.text[lang]; videos = [];
  const h = document.documentElement; h.lang = lang; h.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = T.name;
  $$('[data-t]').forEach(e => e.textContent = e.dataset.t.split('.').reduce((o, k) => o[k], T));
  $$('[data-wa]').forEach(e => { e.href = wa(); e.target = '_blank'; e.rel = 'noopener'; });
  $('#lang').value = lang; $('#lang').setAttribute('aria-label', T.language);
  $('#menu').setAttribute('aria-label', T.menu); $('#x').setAttribute('aria-label', T.close);
  $('#roles').innerHTML = T.roles.map(r => `<li>${esc(r)}</li>`).join('');
  $('#reel').innerHTML = S.showreel.video ? loop(S.showreel.video, S.showreel.poster, '16/9') : media({}, T.reelPh, 'play');
  $('#stats').innerHTML = T.stats.map(([a, b]) => `<div><dt>${esc(b)}</dt><dd>${esc(a)}</dd></div>`).join('');
  $('#sectors').innerHTML = `<p>${esc(T.sectors)}</p><ul>${Object.values(S.cats).map(c => `<li>${esc(tx(c))}</li>`).join('')}</ul>` + (S.clients.length ? `<p>${esc(T.clients)}</p><ul>${S.clients.map(c => `<li>${esc(tx(c))}</li>`).join('')}</ul>` : '');

  $('#feat').innerHTML = S.featured.map(f => { const [a, b] = T.featuredItems[f.cat], one = f.items.length === 1; return `<article class="fi"><div class="strip">${f.items.map(id => media(clipOf(id), '', f.cat, one ? '16/9' : '9/16')).join('')}</div><div><small>${esc(tx(S.cats[f.cat]))}</small><h3>${esc(a)}</h3><p>${esc(b)}</p></div></article>`; }).join('');

  $('#photos').innerHTML = S.photos.map(s => `<article class="shoot"><small>${esc(T.photoTag)}</small><h3>${esc(tx(s.title))}</h3><p>${esc(tx(s.sub))}</p><div class="slides" dir="ltr">${s.items.map((src, i) => `<button data-photo="${esc(src)}" aria-label="${esc(T.openPhoto)} ${i + 1}"><img src="${esc(src)}" alt="${esc(tx(s.title))} ${i + 1}" width="1080" height="1350" loading="lazy"></button>`).join('')}</div></article>`).join('');

  $('#voices').innerHTML = Object.keys(S.voice).filter(k => S.voice[k] || show).map(k => { const [a, b] = T.voiceItems[k], v = S.voice[k]; return `<div class="v" data-k="${k}">${v ? '<button></button>' : `<i>${svg(I.mic)}</i>`}<div><h3>${esc(a)}</h3><p>${esc(b)}</p></div><div class="wave">${Array.from({ length: 90 }, (_, i) => `<b style="--h:${v ? v.peaks[i] : shape[k](i).toFixed(0)}%"></b>`).join('')}${v ? '' : `<span>${esc(T.voicePh)}</span>`}</div></div>`; }).join('');
  paintAudio();

  $('#ba').innerHTML = S.raw.map(r => {
    const side = (src, label) => `<figure>${loop(src, src.replace('.mp4', '.jpg'), r.ratio)}<figcaption>${esc(label)}</figcaption></figure>`;
    return `<article><h3>${esc(tx(r.title))}</h3><p>${esc(tx(r.sub))}</p><div class="pair${r.ratio === '16/9' ? ' wide' : ''}">${side(r.before, T.before)}${svg(I.arrow)}${side(r.after, T.after)}</div>${r.film ? `<p class="full"><button class="btn line" data-v="${videos.push(r.film) - 1}">${svg(I.play)}${esc(T.film)}</button></p>` : ''}</article>`;
  }).join('');
  $('#raw').hidden = !S.raw.length;
  grid(); $('#more').textContent = T.more;

  $('#workshop').hidden = $('#wsjoin').hidden = !S.workshop;
  if (S.workshop) {
    $('#wsitems').innerHTML = T.ws.items.map(([a, b], i) => `<li><svg viewBox="0 0 200 150" aria-hidden="true">${D[i]}</svg><h3>${esc(a)}</h3><p>${esc(b)}</p></li>`).join('');
    const n = S.workshop.price.toLocaleString(lang === 'tr' ? 'tr-TR' : 'en-US');
    $('#wsprice').textContent = lang === 'en' ? `${T.ws.cur} ${n}` : `${n} ${T.ws.cur}`;
    $('#wsjoin').innerHTML = `<span>${esc(T.ws.join)}</span><span class="cost">${esc($('#wsprice').textContent)}</span>`;
    $('#wsnum').textContent = S.workshop.instapay; $('#wscopy').textContent = T.ws.copy;
    $('#wsbook').href = wa(T.ws.msgBook); $('#wspaid').href = wa(T.ws.msgPaid);
  }

  const content = `https://www.instagram.com/${S.contentInstagram}/`;
  $('#follow').href = content; $('#follow').innerHTML = `${esc(T.learn.follow)} <bdi dir="ltr">@${esc(S.contentInstagram)}</bdi>`;
  $('#res').innerHTML = S.resources.map(r => {
    const [a, b, go] = T.learn.items[r.id];
    return `<li><span class="cover">${r.image ? `<img src="${esc(r.image)}" alt="" loading="lazy">` : svg(I.ads)}</span><div><h3>${esc(a)}</h3><p>${esc(b)}</p><a href="${esc(r.link)}" target="_blank" rel="noopener">${esc(go)}</a></div></li>`;
  }).join('');

  $('#delivery').innerHTML = T.delivery.map(([a, b, w]) => `<div class="dl"><p><b>${esc(a)}</b><span>${esc(b)}</span></p><i style="--w:${w}%"></i></div>`).join('');
  $('#cert').textContent = T.cert;
  $('#cv').innerHTML = S.cv ? `<a href="${esc(S.cv)}" target="_blank" rel="noopener">${esc(T.cv)}</a>` : '';
  $('#svc').innerHTML = T.services.map(([a, b], i) => `<li>${svg(I[['camera', 'cut', 'idea', 'ads', 'mic'][i]])}<div><h3>${esc(a)}</h3><p>${esc(b)}</p></div></li>`).join('');
  $('#process').innerHTML = T.process.map(([a, b]) => `<li><h3>${esc(a)}</h3><p>${esc(b)}</p></li>`).join('');
  $('#qa').innerHTML = T.faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${esc(q)}${svg(I.plus)}</summary><p>${esc(a)}</p></details>`).join('');
  $('#nav').innerHTML = Object.entries(T.nav).filter(([k]) => !$('#' + k).hidden).map(([k, v]) => `<a href="#${k}">${esc(v)}</a>`).join('');

  $('#wanum').textContent = S.whatsappText;
  const igs = [[T.igMain, S.instagram], [T.igContent, S.contentInstagram]];
  $$('.ig').forEach(e => e.innerHTML = igs.map(([label, user]) => `<a href="https://www.instagram.com/${esc(user)}/" target="_blank" rel="noopener">${svg(I.instagram)}<span><b>${esc(label)}</b><bdi dir="ltr">@${esc(user)}</bdi></span></a>`).join(''));
  $('#igtop').href = `https://www.instagram.com/${S.instagram}/`; $('#igtop').innerHTML = svg(I.instagram); $('#igtop').setAttribute('aria-label', T.igMain);
  $('#social').innerHTML = S.email ? `<a href="mailto:${esc(S.email)}">${esc(S.email)}</a>` : '';
  const i = Math.max(0, $('#ftype').selectedIndex);
  $('#ftype').innerHTML = T.types.map(t => `<option>${esc(t)}</option>`).join(''); $('#ftype').selectedIndex = i;
  $('#fbrief').placeholder = T.f.hint;
  link();
}

$('#lang').innerHTML = Object.entries(LANGS).map(([k, v]) => `<option value="${k}" lang="${k}">${v}</option>`).join('');
let draft; try { draft = JSON.parse(sessionStorage.getItem('draft')) } catch {}
render();
if (draft) { $('#fname').value = draft[0]; $('#ftype').selectedIndex = draft[1]; $('#fbrief').value = draft[2]; link(); }

$('#lang').addEventListener('change', e => {
  lang = e.target.value; store.set('lang', lang);
  if (Object.hasOwn(LANGS, location.hash.slice(1))) history.replaceState(null, '', location.pathname + location.search);
  render(); watch();
});
const menu = o => { $('#nav').classList.toggle('open', o); $('#menu').setAttribute('aria-expanded', o); };
$('#menu').addEventListener('click', () => menu(!$('#nav').classList.contains('open')));
$('#nav').addEventListener('click', () => menu(false));
$('#form').addEventListener('input', link);
$('#form').addEventListener('submit', e => e.preventDefault());
$('#chips').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { cat = b.dataset.c; limit = 12; grid(); $(`[data-c=${cat}]`).focus({ preventScroll: true }); } });
$('#wscopy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(S.workshop.instapay); }
  catch { getSelection().selectAllChildren($('#wsnum')); if (!document.execCommand('copy')) return; }
  $('#wscopy').textContent = T.ws.copied; setTimeout(() => $('#wscopy').textContent = T.ws.copy, 2000);
});
$('#more').addEventListener('click', () => { limit += 12; grid(); });
$('#voices').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const k = b.closest('.v').dataset.k;
  if (k === playing && !audio.paused) return audio.pause();
  if (k !== playing) { playing = k; audio.src = S.voice[k].src; }
  audio.play().catch(() => {});
});
$('#voices').addEventListener('click', e => {
  const w = e.target.closest('.wave'), k = w && w.parentNode.dataset.k;
  if (k && k === playing && audio.duration) { const r = w.getBoundingClientRect(); audio.currentTime = (e.clientX - r.left) / r.width * audio.duration; }
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-v]'); if (!b) return;
  audio.pause();
  $('#dv').innerHTML = `<video src="${esc(videos[b.dataset.v])}" controls autoplay playsinline></video>`; $('#dlg').showModal(); $$('main video').forEach(v => v.pause());
});
$('#photos').addEventListener('click', e => {
  const b = e.target.closest('[data-photo]'); if (!b) return;
  $('#dv').innerHTML = `<img src="${esc(b.dataset.photo)}" alt="">`; $('#dlg').showModal();
});
$('#x').addEventListener('click', () => $('#dlg').close());
$('#dlg').addEventListener('click', e => { if (e.target === $('#dlg')) $('#dlg').close(); });
$('#dlg').addEventListener('close', () => { $('#dv').innerHTML = ''; if (!calm) play(); });
// الفيديوهات المتحركة تشتغل وهي ظاهرة بس، وقبل/بعد يبدأوا مع بعض
const seen = new Set();
function play() {
  $$('main video[loop]').forEach(v => seen.has(v.closest('.pair') || v) ? v.play().catch(() => {}) : v.pause());
}
const eye = new IntersectionObserver(es => { es.forEach(e => { const k = e.target; if (e.isIntersecting) { seen.add(k); if (k.classList.contains('pair')) k.querySelectorAll('video').forEach(v => v.currentTime = 0); } else seen.delete(k); }); play(); }, { threshold: .15 });
function watch() { if (calm) return; eye.disconnect(); seen.clear(); [...$$('.pair'), $('#reel video')].filter(Boolean).forEach(e => eye.observe(e)); }
watch();
}
