{
/* Comportement des blocs. Les textes arrivent de cas/<sujet>.js par window.CAS. */
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, wait = ms => new Promise(r => setTimeout(r, ms));
const secs = [...document.querySelectorAll('[data-bar]')], bar = document.getElementById('top');

// l'en-tête prend la couleur de la partie visible + barre de progression
const prog = document.getElementById('prog');
const tint = () => {
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 24;
  const contentSecs = secs.filter(e => e.tagName !== 'FOOTER');
  const s = (atEnd ? contentSecs.at(-1) : secs.findLast(e => e.getBoundingClientRect().top <= 80)) || secs[0];
  const c = getComputedStyle(s);
  bar.style.setProperty('--hd', c.backgroundColor); bar.style.setProperty('--fg', c.color);
  if (prog) {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    prog.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / max)).toFixed(4)})`;
  }
};
addEventListener('scroll', tint, { passive: true }); addEventListener('resize', tint); tint();

const on = b => b.getAttribute('aria-pressed') === 'true', flip = b => b.setAttribute('aria-pressed', !on(b));

const play = {
  /* couper un modèle : une demande à la fois voyage, essaie OpenAI, puis Gemini */
  coupure(el, d) {
    const q = s => el.querySelector(s), models = [...el.querySelectorAll('.model')], req = q('.req'), bars = q('.bars'), log = Array(24).fill(0);
    const P = { team: [12, 50], agent: [44, 50], 0: [80, 22], 1: [80, 78] };
    let seen = false, run = false;
    const push = k => {
      log.push(k); log.shift(); const b = document.createElement('i'); b.className = 's' + k; bars.append(b); bars.firstChild.remove();
      el.querySelectorAll('.strip li b').forEach((x, i) => { x.textContent = log.filter(v => v === i).length; });
    };
    const move = async (a, b) => { const f = p => ({ left: P[p][0] + '%', top: P[p][1] + '%' }); req.animate([f(a), f(b)], { duration: 220, easing: 'ease-in-out', fill: 'forwards' }); await wait(230); };
    const loop = async () => {
      if (run || calm) return; run = true;
      while (seen && !document.hidden) {
        req.className = 'req go'; await move('team', 'agent');
        let k = 2;
        for (const m of [0, 1]) { await move('agent', m); if (on(models[m])) { k = m; break; } req.classList.add('hit'); await wait(120); await move(m, 'agent'); req.classList.remove('hit'); }
        req.className = 'req go s' + k; if (k < 2) await move(k, 'agent'); await move('agent', 'team'); req.className = 'req'; push(k); await wait(180);
      }
      run = false;
    };
    const state = () => {
      const s = models.map(m => +on(m)).join(''); q('.say-now').textContent = d.say[s]; el.dataset.s = s;
      models.forEach((m, i) => { m.querySelector('i').textContent = on(m) ? d.on : d.off; q(`path[data-m="${i}"]`).classList.toggle('cut', !on(m)); });
      return s;
    };
    models.forEach(m => m.addEventListener('click', () => { flip(m); const s = state(); if (calm) for (let i = 0; i < 6; i++) push(s[0] === '1' ? 0 : s[1] === '1' ? 1 : 2); }));
    state();
    new IntersectionObserver(e => { seen = e.at(-1).isIntersecting; if (seen) loop(); }, { threshold: .15 }).observe(q('.card'));
    document.addEventListener('visibilitychange', loop);
  },

  quiz(el, d) {
    const b = [...el.querySelectorAll('.a')];
    b.forEach((x, k) => x.addEventListener('click', () => {
      if (el.dataset.done) return; el.dataset.done = 1;
      b.forEach((y, j) => {
        y.classList.add(j === d.wrong ? 'ko' : 'ok');
        y.classList.toggle('pick', j === k);
        y.querySelector('em').textContent = (j === k && d.pickTag ? d.pickTag : '') + d.tags[+(j !== d.wrong)];
        y.setAttribute('aria-disabled', true);
      });
      const v = el.querySelector('.verdict'); v.innerHTML = '<b></b><span></span>'; v.firstChild.textContent = k === d.wrong ? d.found : d.missed; v.lastChild.textContent = d.then;
      const p = el.querySelector('.proof'); p.hidden = false; p.tabIndex = -1; p.focus({ preventScroll: true });
    }));
  },

  leviers(el, d) {
    const l = [...el.querySelectorAll('.levers button')], dots = [...el.querySelectorAll('.dots48 i')], a = el.querySelector('.reply .a');
    // les réponses à côté, et le levier qui les corrige ; les trois dernières restent
    const bad = [[4, 13, 19, 26, 31, 37, 42, 46], [8, 22, 35], [1, 16, 40], [11, 29, 33]];
    const draw = () => {
      const s = l.map(b => +on(b)), key = s.join(''), r = [].concat(d.a[key]), t = a.lastElementChild, why = el.querySelector('.lwhy');
      a.firstElementChild.textContent = r[0]; t.hidden = !r[1]; t.textContent = r[1] || ''; t.className = s[0] ? '' : 'no';
      a.classList.toggle('ko', !s[0] && !s[1]);
      if (why && d.why?.[key]) why.textContent = d.why[key];
      dots.forEach((x, i) => x.classList.toggle('ko', bad.some((g, k) => g.includes(i) && !s[k])));
      el.querySelector('.say-now').textContent = d.say[s[0] + s[1] + s[2]];
    };
    l.forEach(b => b.addEventListener('click', () => { flip(b); draw(); })); draw();
  },

  bilan(el, d) {
    const c = [...el.querySelectorAll('.checks button')], ring = el.querySelectorAll('.ring circle'), cta = el.querySelector('.btn');
    c.forEach(b => b.addEventListener('click', () => {
      flip(b); const n = c.filter(on).length;
      ring.forEach((r, i) => r.classList.toggle('on', i < n));
      el.querySelector('.ring b').textContent = n; el.querySelector('.say-now').textContent = d.say[n];
    }));
    // le bilan suit le visiteur jusqu'au formulaire de rendez-vous, où il peut le relire et l'effacer
    cta.addEventListener('click', () => {
      const h = c.filter(on).map(b => b.textContent.trim());
      try {
        sessionStorage.setItem('rdv-note', d.note + (h.join(', ') || d.nothing) + '.');
        sessionStorage.setItem('rdv-score', `${h.length}/4`);
      } catch {}
    });
  }
};
document.querySelectorAll('.bloc').forEach(s => { const d = window.CAS.blocs[s.dataset.i]; play[d?.type]?.(s, d); });

document.getElementById('copy')?.addEventListener('click', async e => {
  const b = e.currentTarget; try { await navigator.clipboard.writeText(document.querySelector('link[rel=canonical]').href); b.textContent = b.dataset.done; } catch { b.textContent = document.querySelector('link[rel=canonical]').href; }
});
}
