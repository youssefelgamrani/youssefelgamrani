// Les blocs interactifs des case studies : le HTML de départ (lisible sans JavaScript). Leur comportement est dans cas.js.
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const FG = { cobalt: '#fff' };
const sec = (b, i, inner) => `<section class="bloc ${b.type}" id="partie-${i + 1}" data-i="${i}" style="--bg:var(--${b.bg});--on:${FG[b.bg] || 'var(--ink)'}">${inner}</section>`;
const head = (b, extra = '') => `<div class="bloc-txt"><h2>${esc(b.h)}</h2><p>${esc(b.p)}</p>${extra}</div>`;

const faq = (l, go = () => '') => `<div class="faq">${l.map((x, k) => `<details${k ? '' : ' open'}><summary><h3>${esc(x[0])}</h3></summary><p>${esc(x[1])}${x[2] ? ` <a href="${go(x[2])}">${esc(x[3])}</a>` : ''}</p></details>`).join('')}</div>`;

module.exports = {
  esc,
  faq: (b, i, go) => sec(b, i, `<div class="bloc-txt"><h2>${esc(b.h)}</h2></div>${faq(b.l, typeof go === 'function' ? go : undefined)}`),

  coupure: (b, i) => sec(b, i, head(b, `<p class="tip">${esc(b.tip)}</p>`) + `
  <div class="card">
    <div class="net">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M12 50H44"/><path data-m="0" d="M44 50 80 22"/><path data-m="1" d="M44 50 80 78"/></svg>
      <span class="node" style="left:12%;top:50%">${esc(b.team)}</span><span class="node agent" style="left:44%;top:50%">${esc(b.agent)}</span>
      ${b.models.map((m, k) => `<button type="button" class="model" data-m="${k}" aria-pressed="true" aria-label="${esc(m[0])}, ${esc(m[2])}" style="left:80%;top:${k ? 78 : 22}%"><img src="/${m[1]}" alt="" width="28" height="28"><b>${esc(m[0])}</b><small>${esc(m[2])}</small><i>${esc(b.on)}</i></button>`).join('')}
      <span class="req" aria-hidden="true"></span>
    </div>
    <p class="say-now" aria-live="polite">${esc(b.say[11])}</p>
    <div class="strip"><p><b>${esc(b.last)}</b><span>${esc(b.sim)}</span></p>
      <div class="bars" aria-hidden="true">${'<i class="s0"></i>'.repeat(24)}</div>
      <ul>${[b.models[0][0], b.models[1][0], b.none].map((n, k) => `<li class="s${k}"><i></i>${esc(n)} <b>${k ? 0 : 24}</b></li>`).join('')}</ul></div>
  </div>`),

  quiz: (b, i) => sec(b, i, head(b) + `
  <div class="duel">
    <p class="bub q">${esc(b.q)}</p>
    <div class="answers">${b.a.map((a, k) => `<button type="button" class="bub a" data-k="${k}"><span>${esc(a)}</span><em></em></button>`).join('')}</div>
    <div class="proof" hidden><p class="doc"><small>${esc(b.doc[0])}</small><b>${esc(b.doc[1])}</b></p><p class="verdict"></p></div>
    <small class="ex">${esc(b.ex)}</small>
  </div>`),

  leviers: (b, i) => sec(b, i, `<div class="bloc-txt"><h2>${esc(b.h)}</h2><p>${esc(b.p)}</p>
    <div class="levers">${b.l.map((l, k) => `<button type="button" aria-pressed="false" data-k="${k}"><span class="lhead"><i aria-hidden="true"></i><b>${esc(l[0])}</b><small>${esc(l[1])}</small></span>${l[2] ? `<span class="ldesc">${esc(l[2])}</span>` : ''}</button>`).join('')}</div></div>
  <div class="card">
    <p class="bub q">${esc(b.q)}</p>
    <div class="reply"><em>${esc(b.ai)}</em><p class="bub a" aria-live="polite"><span>${esc(b.a['000'])}</span><small hidden></small></p></div>
    ${b.why ? `<p class="lwhy" aria-live="polite">${esc(b.why['000'])}</p>` : ''}
    <div class="dots48" aria-hidden="true">${'<i></i>'.repeat(48)}</div>
    <ul class="key"><li class="ok"><i></i>${esc(b.good)}</li><li class="ko"><i></i>${esc(b.bad)}</li></ul>
    <p class="say-now" aria-live="polite">${esc(b.say[0])}</p>
    <small class="ex">${esc(b.note)}</small>
  </div>`),

  bilan: (b, i, l) => sec(b, i, `<div class="bloc-txt"><h2>${esc(b.h)}</h2><p>${esc(b.p)}</p>
    <div class="checks">${b.l.map((x, k) => `<button type="button" aria-pressed="false" data-k="${k}"><i aria-hidden="true"></i>${esc(x)}</button>`).join('')}</div></div>
  <div class="score">
    <div class="ring"><svg viewBox="0 0 200 200" aria-hidden="true">${[0, 1, 2, 3].map(k => `<circle data-k="${k}" cx="100" cy="100" r="82" pathLength="100" stroke-dasharray="21 79" transform="rotate(${k * 90 - 83} 100 100)"/>`).join('')}</svg><p><b>0</b><span>${esc(b.of)}</span></p></div>
    <p class="say-now" aria-live="polite">${esc(b.say[0])}</p>
    <a class="btn sun" href="${l === 'fr' ? '/fr/' : '/'}#rdv">${esc(b.cta)}</a><small>${esc(b.free)}</small>
  </div>`)
};
