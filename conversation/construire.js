// Fabrique le site prêt à héberger dans ../site : « node construire.js »
const fs = require('fs'), path = require('path');
require('./textes.js');
const B = require('./blocs.js'), OFFERS = require('./pages.js');
const OUT = path.join(__dirname, '../site'), SITE = 'https://www.youssefelgamrani.com';
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const src = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const LK = 'https://www.linkedin.com/in/youssef-el-gamrani-464491114/';

const NOTICE = {
  fr: { t: 'Confidentialité', back: 'Retour au site', p: [
    ['Mesure d’audience sans cookie', 'Ce site utilise Vercel Web Analytics pour mesurer les visites de façon agrégée, sans cookie publicitaire ni suivi individuel.'],
    ['Quand vous réservez un appel', 'Votre nom, email, téléphone, message et le créneau choisi sont envoyés uniquement pour confirmer et préparer notre échange. Ils ne sont jamais revendus ni utilisés pour de la prospection.'],
    ['Les polices', 'Elles viennent de Google Fonts, qui reçoit votre adresse IP au moment du chargement.'],
    ['Une question ?', 'Écrivez à Youssef El Gamrani sur LinkedIn.']] },
  en: { t: 'Privacy', back: 'Back to the site', p: [
    ['Cookieless analytics', 'This site uses Vercel Web Analytics for aggregated page-view counts, with no advertising cookies and no individual tracking.'],
    ['When you book a call', 'Your name, email, phone number, optional note and chosen slot are used solely to confirm and prepare our call. They are never sold or shared for marketing.'],
    ['Fonts', 'They come from Google Fonts, which receives your IP address when the page loads.'],
    ['A question?', 'Message Youssef El Gamrani on LinkedIn.']] }
};
// Vercel Web Analytics sans bundler : lit la config v2 si Vercel l'injecte au build, sinon /_vercel/insights/script.js
const VA = (() => {
  let c = {};
  try { c = JSON.parse(process.env.VERCEL_OBSERVABILITY_CLIENT_CONFIG || '{}').analytics || {}; } catch {}
  const mk = u => (u.startsWith('/') || /^https?:\/\//.test(u) ? u : '/' + u);
  const s = c.scriptSrc ? mk(c.scriptSrc) : '/_vercel/insights/script.js';
  const a = [['view-endpoint', c.viewEndpoint], ['event-endpoint', c.eventEndpoint], ['session-endpoint', c.sessionEndpoint]]
    .filter(([, v]) => v).map(([k, v]) => ` data-${k}="${esc(mk(v))}"`).join('');
  return `<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments);};</script><script defer src="${esc(s)}"${a}></script>`;
})();
const url = { en: '/', fr: '/fr/' }, priv = { en: '/privacy/', fr: '/fr/privacy/' };
const alt = m => `<link rel="alternate" hreflang="en" href="${SITE}${m.en}">\n<link rel="alternate" hreflang="fr" href="${SITE}${m.fr}">\n<link rel="alternate" hreflang="x-default" href="${SITE}${m.en}">`;
const ME = SITE + '/#youssef', WEB = SITE + '/#site', me = { '@id': ME };
const OFFER = Object.fromEntries(OFFERS.map(p => [p.id, { en: p.en.url, fr: p.fr.url }]));
const person = l => ({ '@type': 'Person', '@id': ME, name: 'Youssef El Gamrani', url: SITE + '/', image: SITE + '/portrait.webp', jobTitle: ['AI Architect', 'AI Engineer', l === 'fr' ? 'Formateur IA' : 'AI Trainer'], description: TEXTS[l].bio, address: { '@type': 'PostalAddress', addressLocality: 'Casablanca', addressCountry: 'MA' }, knowsLanguage: ['fr', 'en', 'ar'], knowsAbout: ['AI agents', 'Retrieval-augmented generation', 'Large language models', 'Model Context Protocol', 'AI architecture', 'AI training', 'Spring AI', 'LangChain', 'Python'], sameAs: [LK] });
const web = { '@type': 'WebSite', '@id': WEB, url: SITE + '/', name: 'Youssef El Gamrani', inLanguage: ['en', 'fr'], publisher: me };
const service = (p, l) => ({ '@type': 'Service', '@id': SITE + p[l].url + '#service', name: p[l].nav, serviceType: p.service, description: p[l].desc, url: SITE + p[l].url, provider: me });
const crumbs = list => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + u })) });
const faqLd = (l, q) => ({ '@type': 'FAQPage', inLanguage: l, mainEntity: q.map(x => ({ '@type': 'Question', name: x[0], acceptedAnswer: { '@type': 'Answer', text: x[1] } })) });
const jsonld = graph => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
const abs = h => h.replace(/(src|href)="(?!https?:|#|\/|data:)([^"]+)"/g, '$1="/$2"');
const put = (f, s) => { f = path.join(OUT, f); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };

fs.rmSync(OUT, { recursive: true, force: true });
for (const l of ['en', 'fr']) {
  const T = TEXTS[l], o = l === 'en' ? 'fr' : 'en';
  let h = src.replace('<html lang="fr">', `<html lang="${l}">`)
    .replace(/<title>.*?<\/title>/, `<title>${esc(T.title)}</title>`)
    .replace(/<meta name="claude:search".*?>/, `<meta name="description" content="${esc(T.desc)}">
<meta name="author" content="Youssef El Gamrani">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="apple-touch-icon" href="/icone-180.png">
<meta name="theme-color" content="#2B35F0">
<link rel="canonical" href="${SITE}${url[l]}">
${alt(url)}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Youssef El Gamrani">
<meta property="og:title" content="${esc(T.title)}">
<meta property="og:description" content="${esc(T.desc)}">
<meta property="og:url" content="${SITE}${url[l]}">
<meta property="og:locale" content="${l === 'fr' ? 'fr_FR' : 'en_US'}">
<meta property="og:image" content="${SITE}/partage-${l}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
${jsonld([{ '@type': 'ProfilePage', '@id': SITE + url[l] + '#page', url: SITE + url[l], name: T.title, description: T.desc, inLanguage: l, isPartOf: { '@id': WEB }, mainEntity: me }, person(l), web, ...OFFERS.map(p => service(p, l))])}`);
  // les textes sont écrits dans la page : lisibles par Google et sans JavaScript
  h = h.replace(/(<(\w+)[^>]*\sdata-t="(\w+)"[^>]*>)[^<]*(<\/\2>)/g, (m, a, b, k, z) => { if (T[k] == null) throw Error('texte manquant : ' + k); return a + esc(T[k]) + z; });
  h = h.replace('<p id="ans"></p>', `<p id="ans">${esc(T.ans.replace(/\[\w:([^\]]+)\]/g, '$1'))}</p>`)
    .replace('>Brouillon<', `>${esc(T.st[0])}<`);
  h = h.replace('<div id="steps"></div>', `<div id="steps">${T.steps.map((s, i) => `<section class="step" id="etape-${i + 1}"><div class="txt"><span class="step-tag">${esc(s[1])}</span><h2>${esc(s[2])}</h2><p>${esc(s[3])}</p></div></section>`).join('')}</div>`)
    .replace('<ol id="path"></ol>', `<ol id="path">${T.path.map(s => `<li><p>${s.slice(0, 3).filter(Boolean).map(esc).join(', ')}</p><h3>${esc(s[3])}</h3><p>${esc(s[4])}</p></li>`).join('')}</ol>`)
    .replace('<div id="cards"></div>', `<div id="cards">${T.cases.slice(0, 3).map(c => caseCard(c, l)).join('')}</div>`)
    .replace('id="all" href="/fr/case-studies/"', `id="all" href="${CASES_URL(l)}"${T.cases.length < 2 ? ' hidden' : ''}`)
    .replace('<div id="cols"></div>', `<div id="cols">${T.cols.map(c => `<p>${c.slice(0, 4).map(esc).join('. ')}</p>`).join('')}</div>`)
    .replace(/alt="Portrait[^"]*"/, `alt="${esc(T.alt)}"`).replace(/(<nav id="nav" aria-label=")[^"]*/, `$1${esc(T.nav)}`)
    .replace(/id="lang" href="#" hreflang="en" lang="en"/, `id="lang" data-site="1" href="${url[o]}" hreflang="${o}" lang="${o}"`)
    .replace(/(data-p="(\d)" href=")[^"]*/g, (m, a, k) => a + T.pages[k][0])
    .replace('<span id="more"></span>', `<span id="more">${moreLinks(l)}</span>`)
    .replace('</footer>', `<a id="priv" href="${priv[l]}">${NOTICE[l].t}</a></footer>`)
    .replace('</body>', `${VA}\n</body>`);
  if (!h.includes('data-site')) throw Error('lien de langue introuvable');
  put(url[l] + 'index.html', abs(h));

  const N = NOTICE[l];
  put(priv[l] + 'index.html', `<!DOCTYPE html>
<html lang="${l}"><head><meta charset="utf-8"><title>${N.t}, Youssef El Gamrani</title><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${esc(N.p[1][1])}">
<link rel="canonical" href="${SITE}${priv[l]}">
${alt(priv)}
<link rel="icon" href="/icone.svg" type="image/svg+xml">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..900&display=swap" rel="stylesheet"><link rel="stylesheet" href="/style.css"></head>
<body class="notice"><main><a href="${url[l]}">${N.back}</a><h1>${N.t}</h1>
${N.p.map(([a, b]) => `<h2>${esc(a)}</h2><p>${esc(b).replace('LinkedIn', `<a href="${LK}">LinkedIn</a>`)}</p>`).join('\n')}
</main>${VA}</body></html>`);
}
// ---------- case studies : une page par cas et par langue, plus la liste ----------
const UI = {
  fr: { real: 'Tiré de mon expérience', by: 'Par Youssef El Gamrani, AI Architect', read: '2 min interactif', seo: 'Case studies IA : agents IA en production', share: 'Ce cas vous parle ?', li: 'Partager sur LinkedIn', copy: 'Copier le lien', copied: 'Lien copié', list: 'Case studies', foot: 'Les exemples et les simulations sont fictifs. OpenAI et Gemini sont des marques de leurs éditeurs.', desc: 'Des cas réels d’IA en production, à manipuler : schémas et simulations interactifs, par Youssef El Gamrani.' },
  en: { real: 'Drawn from my experience', by: 'By Youssef El Gamrani, AI Architect', read: '2 min interactive', seo: 'AI case studies: AI agents in production', share: 'Does this case ring a bell?', li: 'Share on LinkedIn', copy: 'Copy link', copied: 'Link copied', list: 'Case studies', foot: 'Examples and simulations are fictional. OpenAI and Gemini are trademarks of their owners.', desc: 'Real cases of AI in production you can play with: interactive diagrams and simulations, by Youssef El Gamrani.' }
};
const PAGES = [];
const shell = (l, m, { title, desc, img, type, ld, body, tail = '', foot = '' }) => {
  const T = TEXTS[l], o = l === 'en' ? 'fr' : 'en', home = url[l];
  PAGES.push(m[l]);
  put(m[l] + 'index.html', `<!DOCTYPE html>
<html lang="${l}"><head><meta charset="utf-8"><title>${esc(title)}${title.length > 46 ? '' : ', Youssef El Gamrani'}</title><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${esc(desc)}">
<meta name="author" content="Youssef El Gamrani">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#15114A">
<link rel="canonical" href="${SITE}${m[l]}">
${alt(m)}
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Youssef El Gamrani">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${m[l]}">
<meta property="og:locale" content="${l === 'fr' ? 'fr_FR' : 'en_US'}">
<meta property="og:image" content="${SITE}${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
${jsonld([...ld, person(l), web])}
<link rel="apple-touch-icon" href="/icone-180.png">
<link rel="icon" href="/icone.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/cas.css"></head>
<body class="cas"><a class="skip" href="#debut">${esc(T.skip)}</a>
<header class="top" id="top"><a class="name" href="${home}">Youssef El Gamrani</a><nav aria-label="${esc(T.nav)}"><a class="desk" href="${home}#moi">${esc(T.n1)}</a><a class="desk" href="${CASES_URL(l)}">${UI[l].list}</a><a class="keep" href="${home}#former">${esc(T.n2)}</a><a class="lang" href="${m[o]}" hreflang="${o}" lang="${o}" aria-label="${esc(T.otherName)}">${T.other}</a><a class="go" href="${home}#rdv">${esc(T.n3)}</a></nav></header>
<main>${body}</main>
<footer data-bar><span id="more">${moreLinks(l)}</span><span>Youssef El Gamrani, Casablanca</span><a href="${LK}" target="_blank" rel="noopener">LinkedIn ↗</a>${foot ? `<span>${esc(foot)}</span>` : ''}<a href="${priv[l]}">${NOTICE[l].t}</a></footer>${tail}${VA}
</body></html>`);
};
// pas de « ? » ou de « : » seul en début de ligne en français
const nb = x => typeof x === 'string' ? x.replace(/ ([?!;:»])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : Array.isArray(x) ? x.map(nb) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, nb(v)])) : x;
const tidy = D => ({ ...D, fr: nb(D.fr) });
const IDS = TEXTS.fr.cases.map(c => c[0]);
if (IDS.join() !== TEXTS.en.cases.map(c => c[0]).join()) throw Error('textes.js : les case studies doivent être les mêmes, dans le même ordre, en français et en anglais');
for (const id of IDS) {
  const D = tidy(require('./cas/' + id + '.js')), m = { en: CASES_URL('en') + D.en.slug + '/', fr: CASES_URL('fr') + D.fr.slug + '/' };
  for (const l of ['en', 'fr']) {
    const d = D[l], U = UI[l], img = `/cas/${id}-${l}.jpg`;
    if (TEXTS[l].cases.find(c => c[0] === id)[1] !== d.slug) throw Error(`adresse différente dans textes.js et cas/${id}.js (${l})`);
    if (!fs.existsSync(path.join(__dirname, img))) console.warn(`image de partage absente : ${img}, lancer « node conversation/images.js ${id} »`);
    shell(l, m, { title: d.seo || d.title, desc: d.desc, img, type: 'article', foot: U.foot,
      ld: [{ '@type': 'Article', '@id': SITE + m[l] + '#article', headline: d.title, description: d.desc, image: SITE + img, inLanguage: l, datePublished: D.date, dateModified: D.updated || D.date, about: D.about, mainEntityOfPage: SITE + m[l], isPartOf: { '@id': WEB }, author: me, publisher: me },
        crumbs([['Youssef El Gamrani', url[l]], [U.list, CASES_URL(l)], [d.title, m[l]]]), ...d.blocs.filter(b => b.type === 'faq').map(b => faqLd(l, b.l))],
      body: `<div class="prog" id="prog" aria-hidden="true"></div><section class="lead-in" id="debut" data-bar><div><a class="tag" href="${CASES_URL(l)}">← ${U.list}</a><h1>${esc(d.title)}</h1><p class="lead">${esc(d.lead)}</p><p class="by">${U.by} · <time datetime="${D.date}">${new Date(D.date + 'T12:00:00Z').toLocaleDateString(l === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</time> · ${U.read}</p></div>
<div class="doors">${d.doors.map((x, i) => `<a href="#partie-${i + 1}"><span class="b ${i ? 'sure' : 'mute'}" aria-hidden="true">${x[2] ? esc(x[2]) : '<span class="dots"><i></i><i></i><i></i></span>'}</span><span><b>${esc(x[0])}</b><small>${esc(x[1])}</small></span></a>`).join('')}</div></section>
${d.blocs.map((b, i) => B[b.type](b, i, l).replace('<section ', '<section data-bar ')).join('\n')}
<section class="after" data-bar><p>${esc(U.share)}</p><a class="btn" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(SITE + m[l])}" target="_blank" rel="noopener">${U.li}</a><button type="button" id="copy" data-done="${U.copied}">${U.copy}</button><span>${U.real}</span></section>`,
      tail: `\n<script>window.CAS=${JSON.stringify({ blocs: d.blocs }).replace(/</g, '\\u003c')}</script><script defer src="/cas.js"></script>` });
  }
}
const cm = { en: CASES_URL('en'), fr: CASES_URL('fr') };
for (const l of ['en', 'fr']) shell(l, cm, { title: UI[l].seo, desc: UI[l].desc, img: `/cas/${IDS[0]}-${l}.jpg`, type: 'website',
  ld: [{ '@type': 'CollectionPage', url: SITE + cm[l], name: UI[l].seo, description: UI[l].desc, inLanguage: l, isPartOf: { '@id': WEB }, author: me, mainEntity: { '@type': 'ItemList', itemListElement: TEXTS[l].cases.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c[2], url: SITE + CASES_URL(l) + c[1] + '/' })) } }, crumbs([['Youssef El Gamrani', url[l]], [UI[l].list, cm[l]]])],
  body: `<section class="list" id="debut" data-bar><h1>${UI[l].list}</h1><p>${esc(TEXTS[l].cas)}</p>${TEXTS[l].cases.map(c => caseCard(c, l)).join('')}</section>`,
  tail: '\n<script>window.CAS={blocs:[]}</script><script defer src="/cas.js"></script>' });

// ---------- pages d'offre : contenu dans pages.js ----------
const CARD = ['sun', 'coral', 'mint'];
for (const p of OFFERS) for (const l of ['en', 'fr']) {
  const d = l === 'fr' ? nb(p.fr) : p.en, T = TEXTS[l], raw = p[l];
  shell(l, OFFER[p.id], { title: raw.title, desc: raw.desc, img: `/partage-${l}.jpg`, type: 'website',
    ld: [service(p, l), faqLd(l, raw.faq), crumbs([['Youssef El Gamrani', url[l]], [raw.nav, raw.url]])],
    body: `<section class="offer" id="debut" data-bar style="--bg:var(--${p.bg})"><div><h1>${esc(d.h1)}</h1><p class="lead">${esc(d.lead)}</p><a class="btn" href="${url[l]}#rdv">${esc(T.n3)}</a></div><img src="/portrait.webp" width="900" height="1092" loading="lazy" alt="${esc(T.alt)}"></section>
<section class="trio" data-bar><h2>${esc(d.h2)}</h2><div>${d.cards.map((c, i) => `<article style="--c:var(--${CARD[i]})"><span>${esc(c[0])}</span><h3>${esc(c[1])}</h3><p>${esc(c[2])}</p><small>${esc(c[3])}</small></article>`).join('')}</div></section>
${B.faq({ type: 'faq', bg: 'blush', h: l === 'fr' ? 'Vos questions' : 'Your questions', l: d.faq }, 0, () => CASES_URL(l) + TEXTS[l].cases[0][1] + '/').replace('<section ', '<section data-bar ')}
<section class="ending" data-bar><h2>${esc(d.end)}</h2><a class="btn sun" href="${url[l]}#rdv">${esc(T.n3)}</a></section>`,
    tail: '\n<script>window.CAS={blocs:[]}</script><script defer src="/cas.js"></script>' });
}
fs.mkdirSync(path.join(OUT, 'cas'), { recursive: true });
for (const f of fs.readdirSync(path.join(__dirname, 'cas')).filter(f => /\.(svg|jpg)$/.test(f))) fs.copyFileSync(path.join(__dirname, 'cas', f), path.join(OUT, 'cas', f));

for (const f of ['cas.css', 'cas.js', 'style.css', 'textes.js', 'palette.js', 'page.js', 'portrait.webp', 'logo-claude.svg', 'logo-chatgpt.svg', 'logo-gemini.svg', 'partage-fr.jpg', 'partage-en.jpg', 'icone.svg', 'icone-180.png']) fs.copyFileSync(path.join(__dirname, f), path.join(OUT, f));
put('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
const DATES = Object.fromEntries(IDS.flatMap(id => { const D = require('./cas/' + id + '.js'); return ['en', 'fr'].map(l => [CASES_URL(l) + D[l].slug + '/', D.updated || D.date]); }));
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', '/fr/', ...PAGES, '/privacy/', '/fr/privacy/'].map(u => `<url><loc>${SITE}${u}</loc>${DATES[u] ? `<lastmod>${DATES[u]}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`);
// llms.txt : résumé pour les outils IA qui le lisent (Google l'ignore). Fabriqué depuis les mêmes textes que les pages.
put('llms.txt', `# Youssef El Gamrani\n\n> ${TEXTS.en.bio}\n\n${['en', 'fr'].map(l => `## ${l === 'fr' ? 'Français' : 'English'}\n\n- [${TEXTS[l].title}](${SITE}${url[l]}): ${TEXTS[l].desc}\n${OFFERS.map(p => `- [${p[l].nav}](${SITE}${p[l].url}): ${p[l].desc}`).join('\n')}\n${TEXTS[l].cases.map(c => `- [${c[2]}](${SITE}${CASES_URL(l)}${c[1]}/): ${require('./cas/' + c[0] + '.js')[l].desc}`).join('\n')}`).join('\n\n')}\n\n## Contact\n\n- [Book a free 30-minute call](${SITE}/#rdv)\n- [LinkedIn](${LK})\n`);
// anciennes pages du site : format Cloudflare Pages
put('_redirects', ['/services', '/about'].flatMap(p => ['', '/'].flatMap(s => [`${p}${s} /#${p === '/about' ? 'moi' : 'former'} 301`, `/fr${p}${s} /fr/#${p === '/about' ? 'moi' : 'former'} 301`])).join('\n') + '\n');
console.log('site fabriqué dans', OUT);
