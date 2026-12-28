{
const $ = id => document.getElementById(id), C = window.PALETTE;

/* ---------- étapes : la couleur du fond et ce que montre la conversation (les mots sont dans textes.js) ---------- */
const STEPS = [
  { bg: C.blush, c: C.coral, show: 'q docs think ex' },
  { bg: C.sky, c: C.cream, show: 'q a src ex' },
  { bg: C.lilac, c: C.sun, show: 'q a model ex', cut: 1 },
  { bg: C.mint, c: C.pink, show: 'ask ticket ex' },
  { bg: C.coral, c: C.teal, show: 'ticket vote ex' },
  { bg: C.cream, show: 'crowd' }
];
const SHOW = ['q a brands ex', ...STEPS.map(s => s.show)].map(s => s.split(' '));
let lang = document.documentElement.lang === 'en' ? 'en' : 'fr', T = window.TEXTS[lang], cut = false, vote = 0;

$('steps').innerHTML = STEPS.map((s, i) => `
  <section class="step" id="etape-${i + 1}">
    <div class="txt">
      <span class="step-tag"></span>
      <h2></h2>
      <p></p>
      ${s.cut ? '<div class="acts"><button type="button" class="btn cut-btn" id="cut" aria-pressed="false"><i class="led" aria-hidden="true"></i><span></span></button></div>' : ''}
    </div>
  </section>
`).join('');

const dock = document.createElement('nav'); dock.className = 'dock';
dock.innerHTML = STEPS.filter(s => s.c).map((s, i) => `<button type="button" data-i="${i + 1}" style="--c:${s.c}"></button>`).join('');
$('opening').append(dock);

// « déjà en production » : la même conversation, partout. [x %, y %, largeur %, couleur, côté, lignes]
$('crowd').innerHTML = [[0, 6, 46, C.cobalt, 0, 2], [52, 0, 40, C.sun, 1, 1], [34, 24, 60, C.coral, 1, 3], [2, 38, 38, C.teal, 0, 1], [10, 58, 54, C.navy, 0, 2], [60, 56, 38, C.pink, 1, 2], [30, 82, 44, C.lilac, 1, 1]]
  .map((b, i) => `<span class="${b[4] ? 'r' : ''}" style="left:${b[0]}%;top:${b[1]}%;width:${b[2]}%;background:${b[3]};--n:${i}">${'<i></i>'.repeat(b[5])}</span>`).join('');

const shape = [
  '<circle cx="50" cy="50" r="46" fill="none" stroke="#15114A" stroke-width="8"/><path d="M50 50 82 18" stroke="#15114A" stroke-width="8"/><circle cx="50" cy="50" r="9" fill="#15114A"/>',
  [0, 45, 90, 135].map(a => `<rect x="44" y="2" width="12" height="96" fill="#15114A" transform="rotate(${a} 50 50)"/>`).join(''),
  '<path d="M4 4h42v42H4zM54 54h42v42H54z" fill="#15114A"/><path d="M75 4a21 21 0 1 1 0 42 21 21 0 0 1 0-42zM25 54a21 21 0 1 1 0 42 21 21 0 0 1 0-42z" fill="#15114A"/>'
];
$('cols').innerHTML = [C.pink, C.teal, C.lilac].map((c, i) => `
  <button type="button" data-i="${i}" style="--c:${c}">
    <svg viewBox="0 0 100 100" aria-hidden="true">${shape[i]}</svg>
    <span class="col-meta"></span>
    <span class="col-aud"></span>
    <b></b>
    <span class="col-desc"></span>
    <span class="col-go"><span class="col-cta"></span><i aria-hidden="true">→</i></span>
  </button>
`).join('');

// le parcours : à chaque étape, un système de plus dans le réseau ; l'IA arrive au centre
const NODES = [[22, 24], [80, 16], [92, 66], [54, 90], [12, 70]];
const net = n => {
  const p = NODES.slice(0, Math.min(5, n + 1)), ai = n === 5, L = [];
  p.forEach((a, i) => p.slice(i + 1).forEach((b, j) => { if (j === 0 || j === 2) L.push([a, b]); }));
  if (ai) { L.length = 0; p.forEach((a, i) => { L.push([a, p[(i + 1) % 5]], [a, [52, 52]]); }); }
  return L.map(([a, b]) => `<path d="M${a}L${b}"/>`).join('') + p.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === n ? 10 : 7}"/>`).join('') +
    (ai ? '<path class="star" d="M52 30Q55 49 74 52 55 55 52 74 49 55 30 52 49 49 52 30z"/>' : '');
};
$('path').innerHTML = [C.cream, C.mint, C.sky, C.pink, C.coral, C.cobalt].map((c, i) => `
  <li style="--c:${c};--i:${i}">
    <p class="when"><b></b><span></span><i></i></p>
    <div><h3></h3><p></p><svg viewBox="0 0 104 104" aria-hidden="true">${net(i)}</svg></div>
  </li>`).join('');

// Cross-browser auto-width for <select> (fallback when field-sizing: content isn't supported, e.g. Safari/Firefox)
const supportsFieldSizing = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('field-sizing', 'content');
const measureSelect = sel => {
  if (supportsFieldSizing || !sel) return;
  const probe = document.createElement('span');
  const cs = getComputedStyle(sel);
  probe.style.cssText = `position:fixed;visibility:hidden;white-space:pre;font:${cs.font};letter-spacing:${cs.letterSpacing};font-stretch:${cs.fontStretch}`;
  probe.textContent = sel.options[sel.selectedIndex]?.text || '';
  document.body.append(probe);
  sel.style.width = Math.ceil(probe.getBoundingClientRect().width + parseFloat(cs.fontSize) * .85) + 'px';
  probe.remove();
};

// Le calendrier s'affiche dans la page. Il n'est chargé qu'à l'approche de la section (voir la page Confidentialité).
let frame = null, booked = false, calTimer = 0;
const embed = () => $('calendly').href + '&' + new URLSearchParams({ embed_type: 'Inline', embed_domain: location.hostname || 'www.youssefelgamrani.com' });
const watchCal = () => {
  clearTimeout(calTimer);
  $('cal').classList.remove('ready', 'slow');
  calTimer = setTimeout(() => { if (!$('cal').classList.contains('ready')) $('cal').classList.add('slow'); }, 5000);
};
const noFrame = () => { clearTimeout(calTimer); if (frame) { frame.remove(); frame = null; $('cal').className = 'cal off'; } };
addEventListener('securitypolicyviolation', e => { if (/calendly/.test(e.blockedURI)) noFrame(); });
addEventListener('message', e => {
  if (!frame || e.source !== frame.contentWindow || e.origin !== 'https://calendly.com') return;
  const h = parseInt(e.data?.payload?.height);
  if (e.data?.event === 'calendly.page_height' && h > 200) frame.style.height = h + 'px';
  if (e.data?.event === 'calendly.event_scheduled') { booked = true; $('plan').textContent = T.done; }
});
new IntersectionObserver((en, o) => {
  if (!en[0].isIntersecting) return;
  o.disconnect();
  frame = document.createElement('iframe');
  frame.title = T.cal;
  frame.onload = () => { clearTimeout(calTimer); $('cal').classList.add('ready'); $('cal').classList.remove('slow'); };
  frame.onerror = noFrame;
  $('cal').classList.add('on');
  watchCal();
  frame.src = embed();
  $('cal').append(frame);
}, { rootMargin: '700px' }).observe($('cal'));

// Calendly reçoit le choix du visiteur : il apparaît dans le suivi du rendez-vous
const plan = () => {
  const w = +$('want').value, k = +$('whom').value;
  $('plan').textContent = booked ? T.done : T.want[w][1];
  const href = 'https://calendly.com/gamraniyoussef/' + T.slot + '?' + new URLSearchParams({
    hide_event_type_details: 1,
    primary_color: '2b35f0',
    utm_source: 'site',
    utm_campaign: ['formation', 'projet-ia', 'audit-ia'][w],
    utm_content: ['dirigeants', 'equipes', 'developpeurs'][k]
  });
  $('calendly').href = href;
  if ($('cal-alt')) $('cal-alt').href = href;
  measureSelect($('want'));
  measureSelect($('whom'));
  if (frame && !booked) { watchCal(); frame.src = embed(); }
};
$('form').addEventListener('change', plan);
$('form').addEventListener('submit', e => e.preventDefault());

function speak(l) {
  lang = l; T = window.TEXTS[l]; document.documentElement.lang = l;
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = T[e.dataset.t]; });
  $('nav').setAttribute('aria-label', T.nav);
  dock.setAttribute('aria-label', T.dock);
  $('photo').alt = T.alt;
  const o = $('lang');
  o.lang = o.hreflang = l === 'fr' ? 'en' : 'fr';
  o.setAttribute('aria-label', T.otherName);

  T.steps.forEach((s, i) => {
    const d = $('steps').children[i].firstElementChild;
    d.querySelector('.step-tag').textContent = s[1];
    d.querySelector('h2').textContent = s[2];
    d.querySelector('p').textContent = s[3];
    if (s[0]) dock.children[i].textContent = s[0];
  });

  let n = 0;
  const words = t => t.split(' ').map(w => `<span style="--i:${n++}">${w}</span>`).join(' ');
  $('ans').innerHTML = T.ans.split(/(\[\w:[^\]]+\])/).map(x => {
    const m = /^\[(\w):(.+)\]$/.exec(x);
    return m ? `<mark class="${m[1]}">${words(m[2])}</mark>` : words(x);
  }).join('');

  $('state').textContent = T.st[vote];
  $('cut').querySelector('span').textContent = cut ? T.uncut : T.cut;

  T.path.forEach((s, i) => {
    const [h, d] = $('path').children[i].children;
    [...h.children].forEach((e, k) => { e.textContent = s[k]; });
    d.children[0].textContent = s[3]; d.children[1].textContent = s[4];
  });
  if (frame) frame.title = T.cal;

  T.cols.forEach((c, i) => {
    const btn = $('cols').children[i];
    btn.querySelector('.col-aud').textContent = c[0];
    btn.querySelector('b').textContent = c[1];
    btn.querySelector('.col-desc').textContent = c[2];
    btn.querySelector('.col-meta').textContent = c[3];
    btn.querySelector('.col-cta').textContent = c[4];
  });

  const a = $('want').value || 1, b = $('whom').value || 1;
  $('want').innerHTML = T.want.map((w, i) => `<option value="${i}">${w[0]}</option>`).join('');
  $('whom').innerHTML = T.whom.map((w, i) => `<option value="${i}">${w}</option>`).join('');
  $('want').value = a; $('whom').value = b;
  plan();
}
speak(lang);

$('lang').addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  const y = scrollY / Math.max(1, document.documentElement.scrollHeight);
  const href = $('lang').dataset.site && $('lang').getAttribute('href');
  speak(lang === 'fr' ? 'en' : 'fr');
  if (href) {
    history.replaceState(null, '', href);
    $('lang').setAttribute('href', lang === 'fr' ? '/' : '/fr/');
    document.title = T.title;
    const p = $('priv');
    if (p) { p.href = lang === 'fr' ? '/fr/privacy/' : '/privacy/'; p.textContent = lang === 'fr' ? 'Confidentialité' : 'Privacy'; }
  }
  scrollTo({ top: y * document.documentElement.scrollHeight, behavior: 'instant' });
  size();
});

const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const go = el => el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
$('cols').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) { $('want').value = 0; $('whom').value = b.dataset.i; plan(); go($('rdv')); }
});

window.claude?.hot?.snapshot?.(() => ({ a: $('want').value, b: $('whom').value, l: lang }));
const boot = d => { if (d?.l && d.l !== lang) speak(d.l); $('want').value = d?.a ?? 1; $('whom').value = d?.b ?? 1; plan(); };
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot();

/* ---------- scène ---------- */
const clamp = t => Math.min(1, Math.max(0, t)), mix = (a, b, t) => a + (b - a) * t, ease = t => (t = clamp(t), t * t * (3 - 2 * t));
const BG = [C.cobalt, ...STEPS.map(s => s.bg)];
const stage = $('stage'), wipe = $('wipe'), talk = $('talk'), steps = [...document.querySelectorAll('.step')], txts = steps.map(s => s.firstElementChild);
const items = [...talk.children].map(el => ({ el, k: el.dataset.k, h: 0, side: el.dataset.k === 'q' ? 1 : -1 }));
const blocks = [$('moi'), $('former'), $('rdv')], hd = ['#FFB81C', C.cream, C.cobalt];
let raf = 0, last = 0, room = { top: 0, h: 1, x: 0, w: 1 }, t0 = 0, step = -1, spoke = false;
const cur = { p: 0, mx: 0, my: 0 }, aim = { p: 0, mx: 0, my: 0 };

const mid = s => s.offsetTop + s.offsetHeight / 2;
function read() {
  const y = scrollY + innerHeight / 2; let p = 0;
  steps.forEach((s, i) => {
    if (y >= mid(s)) {
      const n = steps[i + 1];
      p = i + (n ? clamp((y - mid(s)) / (mid(n) - mid(s))) : 0);
    }
  });
  aim.p = p;
  // Threshold >= scroll-padding-top (64px) so anchor clicks immediately match the target section color
  const b = blocks.findLastIndex(e => e.getBoundingClientRect().top <= 80);
  const st = $('top').style;
  st.setProperty('--hd', b < 0 ? 'transparent' : hd[b]);
  $('top').dataset.b = b;
  if (b >= 0) dock.classList.remove('show');
  st.setProperty('--fg', b === 2 || (b < 0 && p < .5) ? '#fff' : C.navy);
  talk.style.setProperty('--fg', p < .5 ? '#fff' : C.navy);
}

// la réponse s'écrit mot à mot
const speakUp = () => { $('ans').classList.remove('live'); void $('ans').offsetWidth; $('ans').classList.add('live'); };

function paint(now) {
  const p = cur.p, i = Math.min(SHOW.length - 2, Math.floor(p)), f = p - i, t = ease((f - .22) / .56), W = stage.clientWidth, H = stage.clientHeight;
  const e = calm || p > .5 ? 1e5 : now - t0;
  if (!spoke && e > 1750) { spoke = true; speakUp(); }
  let y = 0; const gap = room.w * .028 + 6;
  items.forEach((o, n) => {
    let w = mix(+SHOW[i].includes(o.k), +SHOW[i + 1].includes(o.k), ease((f - .2 - n * .012) / .5));
    if (i === 0) {
      if (o.k === 'q') w *= ease((e - 200) / 450);
      if (o.k === 'a') w *= ease((e - 1700) / 350);
      if (o.k === 'brands') w *= ease((e - 2700) / 450);
      if (o.k === 'think') w = Math.max(w, ease((e - 750) / 300) * (1 - ease((e - 1600) / 250)));
    }
    o.w = w; o.y = y; y += w * (o.h + gap);
  });
  const total = Math.max(1, y - gap), k = Math.min(1, room.h / total), top = room.top + (room.h - total * k) / 2;
  talk.style.transform = `translate(${room.x}px,${top.toFixed(1)}px) perspective(1400px) rotateY(${(cur.mx * 5).toFixed(2)}deg) rotateX(${(-cur.my * 4).toFixed(2)}deg) scale(${k.toFixed(4)})`;
  items.forEach(o => {
    const w = o.w, s = o.el.style; s.visibility = w > .02 ? 'visible' : 'hidden'; if (w <= .02) return;
    const own = o.k === 'docs' || o.k === 'crowd'; s.setProperty('--w', w.toFixed(3)); s.opacity = own ? 1 : clamp(w * 2 - 1);
    s.transform = `translate(${own ? 0 : (o.side * (1 - w) * 90).toFixed(1)}px,${o.y.toFixed(1)}px)` + (own ? '' : ` rotate(${(o.side * (1 - w) * 7).toFixed(2)}deg) scale(${(.75 + .25 * w).toFixed(3)})`);
  });
  stage.style.background = BG[i]; wipe.style.background = BG[i + 1];
  wipe.style.clipPath = `circle(${(t * Math.hypot(W, H)).toFixed(0)}px at ${(room.x + room.w / 2).toFixed(0)}px ${(room.top + room.h / 2).toFixed(0)}px)`;
  txts.forEach((x, k) => { const o = 1 - clamp((Math.abs(p - k) - .2) / .16); x.style.opacity = o; x.style.visibility = o ? 'visible' : 'hidden'; });
  const near = Math.round(p); dock.classList.toggle('show', p > .55 && p < 5.5 && +$('top').dataset.b < 0);
  if (near !== step) {
    if (near === 2 && step === 1) speakUp();
    step = near; talk.classList.toggle('cite', near === 0 || near === 2);
    [...dock.children].forEach((x, k) => k + 1 === near ? x.setAttribute('aria-current', 'step') : x.removeAttribute('aria-current'));
  }
}

function tick(now) {
  raf = 0; let busy = false; const f = 1 - Math.exp(-Math.min(120, last ? now - last : 16) / 120); last = now;
  for (const k in cur) { const d = aim[k] - cur[k]; if (Math.abs(d) > .0006) { cur[k] += calm ? d : d * f; busy = true; } else cur[k] = aim[k]; }
  if (stage.getBoundingClientRect().bottom > 0) paint(now);
  if (busy || (!calm && cur.p < .5 && now - t0 < 3400)) raf = requestAnimationFrame(tick); else last = 0;
}
const wake = () => { raf ||= requestAnimationFrame(tick); };

function size() {
  const narrow = innerWidth <= 820, W = stage.clientWidth, H = stage.clientHeight, g = $('top').firstElementChild.getBoundingClientRect().left;
  if (narrow) {
    const low = Math.max(H * .36, H - Math.max(...txts.map((x, i) => x.offsetHeight + (i ? 124 : 36)))), w = Math.min(W - 2 * g, 560);
    room = { top: 72, h: Math.max(120, low - 72 - 14), x: (W - w) / 2, w };
  } else {
    const w = Math.min(620, W * .45 - g / 2);
    room = { top: 92, h: H - 92 - 104, x: W - g - w, w };
  }
  talk.style.width = room.w + 'px';
  talk.style.fontSize = (narrow ? Math.min(25, Math.max(16.5, W * .048)) : Math.min(42, Math.max(22, room.w * .062))) + 'px';
  items.forEach(o => { o.h = o.el.offsetHeight; });
  measureSelect($('want'));
  measureSelect($('whom'));
  read(); wake();
}

dock.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) { const s = steps[+b.dataset.i]; scrollTo({ top: mid(s) - innerHeight / 2, behavior: calm ? 'auto' : 'smooth' }); }
});

$('cut').addEventListener('click', e => {
  const btn = e.currentTarget;
  cut = !cut;
  $('model').classList.toggle('cut', cut);
  speakUp();
  btn.querySelector('span').textContent = cut ? T.uncut : T.cut;
  btn.setAttribute('aria-pressed', cut);
});

[$('ok'), $('no')].forEach((b, n) => b.addEventListener('click', () => {
  vote = vote === n + 1 ? 0 : n + 1;
  $('ticket').dataset.v = vote;
  $('state').textContent = T.st[vote];
  $('ok').setAttribute('aria-pressed', vote === 1);
  $('no').setAttribute('aria-pressed', vote === 2);
  size();
}));

addEventListener('scroll', () => { read(); wake(); }, { passive: true });
if (!calm && matchMedia('(pointer:fine)').matches) addEventListener('pointermove', e => { aim.mx = e.clientX / innerWidth * 2 - 1; aim.my = e.clientY / innerHeight * 2 - 1; wake(); }, { passive: true });
talk.classList.add('on'); read(); cur.p = aim.p; t0 = performance.now(); size();
new ResizeObserver(size).observe(stage); document.fonts?.ready.then(size);
}
