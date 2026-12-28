// Fabrique le site prêt à héberger dans ../site : « node construire.js »
const fs = require('fs'), path = require('path');
require('./textes.js');
const OUT = path.join(__dirname, '../site'), SITE = 'https://www.youssefelgamrani.com';
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const src = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const LK = 'https://www.linkedin.com/in/youssef-el-gamrani-464491114/';

const NOTICE = {
  fr: { t: 'Confidentialité', back: 'Retour au site', p: [
    ['Ce site ne vous demande rien', 'Il n’a pas de formulaire de contact, pas de compte, pas de mesure d’audience, et ne dépose lui-même aucun cookie.'],
    ['Quand vous réservez', 'Le calendrier affiché en bas de page vient de Calendly. Il se charge quand vous approchez de cette section. Calendly reçoit alors votre adresse IP et peut déposer ses cookies. Le sujet et le public que vous avez choisis lui sont transmis, pour préparer l’appel. Calendly traite vos coordonnées selon sa propre politique.'],
    ['Les polices', 'Elles viennent de Google Fonts, qui reçoit votre adresse IP au moment du chargement.'],
    ['Une question ?', 'Écrivez à Youssef El Gamrani sur LinkedIn.']] },
  en: { t: 'Privacy', back: 'Back to the site', p: [
    ['This site asks you for nothing', 'It has no contact form, no account, no audience tracking, and sets no cookies of its own.'],
    ['When you book', 'The calendar at the bottom of the page comes from Calendly. It loads when you get close to that section. Calendly then receives your IP address and may set its cookies. The topic and audience you picked are passed on to it, to prepare the call. Calendly handles your details under its own policy.'],
    ['Fonts', 'They come from Google Fonts, which receives your IP address when the page loads.'],
    ['A question?', 'Message Youssef El Gamrani on LinkedIn.']] }
};
const url = { en: '/', fr: '/fr/' }, priv = { en: '/privacy/', fr: '/fr/privacy/' };
const alt = m => `<link rel="alternate" hreflang="en" href="${SITE}${m.en}">\n<link rel="alternate" hreflang="fr" href="${SITE}${m.fr}">\n<link rel="alternate" hreflang="x-default" href="${SITE}${m.en}">`;
const abs = h => h.replace(/(src|href)="(?!https?:|#|\/|data:)([^"]+)"/g, '$1="/$2"');
const put = (f, s) => { f = path.join(OUT, f); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };

fs.rmSync(OUT, { recursive: true, force: true });
for (const l of ['en', 'fr']) {
  const T = TEXTS[l], o = l === 'en' ? 'fr' : 'en';
  let h = src.replace('<html lang="fr">', `<html lang="${l}">`)
    .replace(/<title>.*?<\/title>/, `<title>${esc(T.title)}</title>`)
    .replace(/<meta name="claude:search".*?>/, `<meta name="description" content="${esc(T.desc)}">
<meta name="theme-color" content="#2B35F0">
<link rel="canonical" href="${SITE}${url[l]}">
${alt(url)}
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(T.title)}">
<meta property="og:description" content="${esc(T.desc)}">
<meta property="og:url" content="${SITE}${url[l]}">
<meta property="og:locale" content="${l === 'fr' ? 'fr_FR' : 'en_US'}">
<meta property="og:image" content="${SITE}/partage-${l}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: 'Youssef El Gamrani', jobTitle: 'AI Architect', url: SITE + '/', image: SITE + '/portrait.webp', address: { '@type': 'PostalAddress', addressLocality: 'Casablanca', addressCountry: 'MA' }, knowsLanguage: ['fr', 'en', 'ar'], sameAs: [LK] })}</script>`);
  // les textes sont écrits dans la page : lisibles par Google et sans JavaScript
  h = h.replace(/(<(\w+)[^>]*\sdata-t="(\w+)"[^>]*>)[^<]*(<\/\2>)/g, (m, a, b, k, z) => { if (T[k] == null) throw Error('texte manquant : ' + k); return a + esc(T[k]) + z; });
  h = h.replace('<p id="ans"></p>', `<p id="ans">${esc(T.ans.replace(/\[\w:([^\]]+)\]/g, '$1'))}</p>`)
    .replace('>Brouillon<', `>${esc(T.st[0])}<`);
  h = h.replace('<div id="steps"></div>', `<div id="steps">${T.steps.map(s => `<section class="step"><div class="txt"><span class="step-tag">${esc(s[1])}</span><h2>${esc(s[2])}</h2><p>${esc(s[3])}</p></div></section>`).join('')}</div>`)
    .replace('<ol id="path"></ol>', `<ol id="path">${T.path.map(s => `<li><p>${s.slice(0, 3).map(esc).join(', ')}</p><h3>${esc(s[3])}</h3><p>${esc(s[4])}</p></li>`).join('')}</ol>`)
    .replace('<div id="cols"></div>', `<div id="cols">${T.cols.map(c => `<p>${c.slice(0, 4).map(esc).join('. ')}</p>`).join('')}</div>`)
    .replace(/alt="Portrait[^"]*"/, `alt="${esc(T.alt)}"`).replace(/(<nav id="nav" aria-label=")[^"]*/, `$1${esc(T.nav)}`)
    .replace(/id="lang" href="#" hreflang="en" lang="en"/, `id="lang" data-site="1" href="${url[o]}" hreflang="${o}" lang="${o}"`)
    .replace('</footer>', `<a id="priv" href="${priv[l]}">${NOTICE[l].t}</a></footer>`);
  if (!h.includes('data-site')) throw Error('lien de langue introuvable');
  put(url[l] + 'index.html', abs(h));

  const N = NOTICE[l];
  put(priv[l] + 'index.html', `<!DOCTYPE html>
<html lang="${l}"><head><meta charset="utf-8"><title>${N.t}, Youssef El Gamrani</title><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="canonical" href="${SITE}${priv[l]}">
${alt(priv)}
<link rel="icon" href="/icone.svg" type="image/svg+xml">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..900&display=swap" rel="stylesheet"><link rel="stylesheet" href="/style.css"></head>
<body class="notice"><main><a href="${url[l]}">${N.back}</a><h1>${N.t}</h1>
${N.p.map(([a, b]) => `<h2>${esc(a)}</h2><p>${esc(b).replace('LinkedIn', `<a href="${LK}">LinkedIn</a>`)}</p>`).join('\n')}
</main></body></html>`);
}
for (const f of ['style.css', 'textes.js', 'palette.js', 'page.js', 'portrait.webp', 'logo-claude.svg', 'logo-chatgpt.svg', 'logo-gemini.svg', 'partage-fr.jpg', 'partage-en.jpg', 'icone.svg']) fs.copyFileSync(path.join(__dirname, f), path.join(OUT, f));
put('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', '/fr/', '/privacy/', '/fr/privacy/'].map(u => `<url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
// anciennes pages du site : format Cloudflare Pages + Vercel
put('_redirects', ['/services', '/about'].flatMap(p => ['', '/'].flatMap(s => [`${p}${s} /#${p === '/about' ? 'moi' : 'former'} 301`, `/fr${p}${s} /fr/#${p === '/about' ? 'moi' : 'former'} 301`])).join('\n') + '\n');
put('vercel.json', JSON.stringify({
  trailingSlash: true,
  redirects: [
    { source: '/services/', destination: '/#former', permanent: true },
    { source: '/about/', destination: '/#moi', permanent: true },
    { source: '/fr/services/', destination: '/fr/#former', permanent: true },
    { source: '/fr/about/', destination: '/fr/#moi', permanent: true }
  ],
  headers: [
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }
      ]
    }
  ]
}, null, 2) + '\n');
console.log('site fabriqué dans', OUT);
