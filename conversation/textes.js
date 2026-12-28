/* Tous les textes du site. Modifier ici, puis lancer « node construire.js ». */
(root => {
root.TEXTS = {
  fr: {
    title: 'Youssef El Gamrani, AI Architect et formateur IA à Casablanca',
    desc: 'Agents IA reliés à vos outils et formations IA en entreprise, à Casablanca. Par Youssef El Gamrani, AI Engineer et AI Architect. 30 minutes offertes.',
    skip: 'Aller au contenu',
    a: 'Je construis votre IA.', b: 'Je forme vos équipes.', role: 'AI Engineer, AI Architect et formateur IA à Casablanca.',
    book: 'Réserver 30\u00a0min', how: 'Voir comment', nav: 'Navigation principale', dock: 'Étapes',
    n1: 'Qui je suis', n4: 'Case studies', n2: 'Formations', n3: 'Réserver', other: 'EN', otherName: 'Read in English',
    scrollHint: 'Défilez pour voir comment ça marche',
    steps: [
      ['Données', '01 · RAG & Données', 'Vos données', 'Tout part de ce que votre entreprise sait déjà.'],
      ['Réponses', '02 · Sources vérifiées', 'Vos réponses', 'Claires, ancrées dans vos documents, avec leurs sources.'],
      ['Plan B', '03 · Multi-LLM', 'Toujours un plan\u00a0B', 'ChatGPT tombe ou ralentit\u00a0? Gemini prend le relais sans coupure.'],
      ['Action', '04 · Connecteurs MCP', 'Elle passe à l’action', 'Elle répond, puis elle prépare le travail dans vos outils.'],
      ['Contrôle', '05 · Human-in-the-loop', 'Vous décidez', 'L’IA propose. Vos équipes gardent le dernier mot.'],
      ['', 'En production', 'Déjà en production', 'Plusieurs équipes d’un grand groupe utilisent déjà l’agent IA que j’ai conçu.']
    ],
    cut: 'Couper ChatGPT', uncut: 'Rétablir ChatGPT',
    me: 'J’ai construit de grands systèmes. Maintenant, j’y branche l’IA.', alt: 'Portrait de Youssef El Gamrani, souriant, bras croisés',
    bio: 'Je suis Youssef El Gamrani, AI Engineer et AI Architect à Casablanca. Je conçois des logiciels pour de grandes entreprises depuis 2016. Aujourd’hui, je construis des agents IA et je forme les équipes qui les utilisent.',
    langs: 'Je travaille en français, anglais et arabe.',
    // [année, entreprise, secteur, titre, ce que ça apporte]
    path: [
      ['2016', 'TotalEnergies', 'Énergie', 'Appels d’offres et livraisons passent au numérique', 'Mes premières applications métier, du besoin des équipes jusqu’à la mise en service.'],
      ['2017', 'Attijariwafa bank', 'Banque', 'La banque en ligne et sur mobile', 'Des services indépendants les uns des autres. On en améliore un sans arrêter les autres.'],
      ['2019', 'Société Générale', 'Banque', 'Un seul accès pour les entreprises clientes', 'Elles se connectent une fois et retrouvent leurs services en ligne.'],
      ['2020', 'TripAdvisor', 'Voyage', 'Des campagnes qui arrivent jusqu’aux voyageurs', 'Des services qui se parlent en continu pour préparer et publier, avec une équipe internationale.'],
      ['2023', 'Carrefour', 'Grande distribution', 'Promotions et fidélité', 'Je conçois et je modernise les services derrière les offres et la fidélité.'],
      ['Aujourd’hui', 'Agent IA en production', 'Grand groupe', 'Un agent IA que plusieurs équipes utilisent', 'Il retrouve l’information, répond et crée les tickets. Si un fournisseur tombe, un autre prend le relais.']
    ],
    gain: 'Pour vous\u00a0: un agent IA branché à vos vrais outils, pas une démo.',
    // pages d'offre (contenu dans pages.js), liées depuis l'accueil et le pied de page
    pages: [['/fr/formation-ia-entreprise/', 'Formation IA en entreprise'], ['/fr/agent-ia-entreprise/', 'Agent IA pour entreprise'], ['/fr/case-studies/', 'Case studies']],
    trainMore: 'Les trois formations en détail', agentMore: 'Ce que fait un agent IA',
    // une ligne par case study, le plus récent en premier : [dossier dans cas/, adresse de la page, titre, phrase]
    cas: 'Des cas réels, à manipuler', casOpen: 'Ouvrir le cas', casAll: 'Tous les case studies',
    cases: [
      ['deux-pannes', 'agent-ia-deux-pannes', 'Un agent IA en production échoue de deux façons', 'Il ne répond plus. Ou il répond à côté, avec assurance.']
    ],
    train: 'Un atelier pour chacun',
    trainSub: 'Construit sur vos propres cas, en français, anglais ou darija.',
    cols: [
      ['Dirigeants', 'Décider', 'Quoi lancer, quoi refuser, comment cadrer le ROI et les risques.', 'Demi-journée · COMEX', 'Choisir cet atelier'],
      ['Équipes métier', 'Utiliser', 'Maîtriser l’IA au quotidien sur vos vrais dossiers et procédures.', '1 journée · Pratique', 'Choisir cet atelier'],
      ['Développeurs', 'Construire', 'Architecturer et déployer un agent connecté à vos outils internes.', '2 jours · Technique', 'Choisir cet atelier']
    ],
    s1: 'Je veux', s2: 'pour',
    want: [
      ['une formation', 'On choisit le bon format d’atelier et vos cas réels pour rendre vos équipes autonomes.'],
      ['une IA', 'On cadre le premier cas d’usage rentable, l’architecture et ce qui prouvera que ça marche.'],
      ['un audit IA', 'On ouvre ce que vous avez déjà et on identifie la pièce qui manque pour la prod.']
    ],
    whom: ['mes dirigeants', 'mes équipes', 'mes développeurs'],
    free: 'Appel 30 min offert, sans engagement',
    foot: 'La conversation est un exemple. Claude, ChatGPT et Gemini sont des marques de leurs éditeurs.',
    done: 'C’est demandé. À très vite\u00a0!',
    calStep1: '1. Choisissez un jour et une heure',
    calStep2: '2. Vos coordonnées',
    calDays: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    calMonths: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
    calPrev: 'Mois précédent', calNext: 'Mois suivant',
    calSlots: 'Créneaux (30 min)',
    calTz: 'Fuseau',
    calChange: 'Modifier',
    fName: 'Nom complet', fNamePh: 'ex. Karim Benali',
    fEmail: 'Email professionnel', fEmailPh: 'karim@entreprise.com',
    fPhone: 'Téléphone / WhatsApp', fPhonePh: '+212 6 00 00 00 00',
    fNotes: 'Votre contexte (optionnel)', fNotesPh: 'Équipe, outil, objectif…',
    fSubmit: 'Confirmer le rendez-vous',
    fSending: 'Envoi en cours…',
    fErrFill: 'Merci de renseigner votre nom, un email valide et votre téléphone.',
    fErrSend: 'L’envoi a échoué. Réessayez ou écrivez-moi directement sur LinkedIn.',
    okTitle: 'Demande envoyée !',
    okDesc: 'J’ai bien reçu votre créneau et vos coordonnées. Je vous confirme le lien de visio très vite par email ou téléphone.',
    okIcs: 'Ajouter à mon agenda (.ics)',
    okAgain: 'Choisir un autre créneau',
    bilanAttached: '✓ Votre bilan ({s}) est déjà joint à la demande',
    ai: 'IA', q: 'Où en est-on dans l’automatisation de nos process\u00a0?', ex: 'Conversation d’exemple',
    // les mots entre [k:…], [j:…] et [g:…] prennent la couleur de leur source
    ans: 'Trois tâches se font encore à la main\u00a0: [k:relances], [j:devis], [g:factures]',
    ask: 'Je prépare les relances de la semaine\u00a0?',
    o1: 'E-mails', o2: 'Tableaux', o3: 'PDF',
    c1: 'Clients à relancer', c2: 'Devis à recopier', c3: 'Factures à saisir',
    tk: 'Relances clients de la semaine',
    st: ['Brouillon', '✓ Relances envoyées', '✕ Refusé, rien n’est envoyé'],
    ok: 'Valider', no: 'Refuser'
  },
  en: {
    title: 'Youssef El Gamrani, AI Architect & AI Trainer in Casablanca',
    desc: 'AI agents connected to your tools and AI training for companies, from Casablanca. By Youssef El Gamrani, AI engineer and AI architect. Free 30-minute call.',
    skip: 'Skip to content',
    a: 'I build your AI.', b: 'I train your teams.', role: 'AI Engineer, AI Architect and AI Trainer in Casablanca.',
    book: 'Book 30\u00a0min', how: 'See how', nav: 'Main navigation', dock: 'Steps',
    n1: 'About me', n4: 'Case studies', n2: 'Training', n3: 'Book', other: 'FR', otherName: 'Lire en français',
    scrollHint: 'Scroll to see how it works',
    steps: [
      ['Data', '01 · RAG & Data', 'Your data', 'It all starts with what your company already knows.'],
      ['Answers', '02 · Verified sources', 'Your answers', 'Clear, grounded in your documents, with citations.'],
      ['Plan B', '03 · Multi-LLM', 'Always a plan\u00a0B', 'ChatGPT goes down or slows? Gemini takes over seamlessly.'],
      ['Action', '04 · MCP Connectors', 'It gets things done', 'It answers, then prepares the work right inside your tools.'],
      ['Control', '05 · Human-in-the-loop', 'You decide', 'The AI suggests. Your team keeps the final say.'],
      ['', 'In production', 'Already in production', 'Several teams at a large group already use the AI agent I designed.']
    ],
    cut: 'Cut ChatGPT', uncut: 'Restore ChatGPT',
    me: 'I built large systems. Now I plug AI into them.', alt: 'Portrait of Youssef El Gamrani, smiling, arms crossed',
    bio: 'I am Youssef El Gamrani, an AI engineer and AI architect in Casablanca. I have been building software for large companies since 2016. Today I build AI agents and train the teams who use them.',
    langs: 'I work in French, English and Arabic.',
    path: [
      ['2016', 'TotalEnergies', 'Energy', 'Tenders and deliveries go digital', 'My first business apps, from what the teams needed to going live.'],
      ['2017', 'Attijariwafa bank', 'Banking', 'Banking online and on mobile', 'Services that stand on their own. You improve one without stopping the others.'],
      ['2019', 'Société Générale', 'Banking', 'One way in for business clients', 'They sign in once and find their online services.'],
      ['2020', 'TripAdvisor', 'Travel', 'Campaigns that reach travellers', 'Services that talk to each other all the time to prepare and publish, with an international team.'],
      ['2023', 'Carrefour', 'Retail', 'Promotions and loyalty', 'I design and modernise the services behind offers and loyalty.'],
      ['Today', 'AI agent in production', 'Large group', 'An AI agent that several teams use', 'It finds information, answers and creates tickets. If one provider goes down, another takes over.']
    ],
    gain: 'For you: an AI agent plugged into your real tools, not a demo.',
    pages: [['/ai-training/', 'AI training for companies'], ['/ai-agents/', 'AI agents for companies'], ['/case-studies/', 'Case studies']],
    trainMore: 'The three workshops in detail', agentMore: 'What an AI agent does',
    cas: 'Real cases you can play with', casOpen: 'Open the case', casAll: 'All case studies',
    cases: [
      ['deux-pannes', 'ai-agent-two-failures', 'An AI agent in production fails in two ways', 'It stops answering. Or it gets it wrong, with confidence.']
    ],
    train: 'A workshop for everyone',
    trainSub: 'Built on your real cases, in English, French or Arabic.',
    cols: [
      ['Leaders', 'Decide', 'What to launch, what to refuse, how to frame ROI and risk.', 'Half-day · Executive', 'Pick this workshop'],
      ['Business teams', 'Use', 'Apply AI daily on your real files, workflows and documents.', '1 day · Hands-on', 'Pick this workshop'],
      ['Developers', 'Build', 'Architect and ship an agent connected to your internal tools.', '2 days · Technical', 'Pick this workshop']
    ],
    s1: 'I want', s2: 'for',
    want: [
      ['training', 'We pick the right workshop format and your real cases to make your team autonomous.'],
      ['an AI', 'We scope the first high-ROI use case, its architecture and what proves it works.'],
      ['an AI audit', 'We open what you already have and find the missing piece for production.']
    ],
    whom: ['my leaders', 'my teams', 'my developers'],
    free: 'Free 30-min call, no obligation',
    foot: 'The conversation is an example. Claude, ChatGPT and Gemini are trademarks of their owners.',
    done: 'Request sent. Talk soon!',
    calStep1: '1. Pick a day & time',
    calStep2: '2. Your details',
    calDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    calMonths: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    calPrev: 'Previous month', calNext: 'Next month',
    calSlots: 'Available times (30 min)',
    calTz: 'Timezone',
    calChange: 'Change',
    fName: 'Full name', fNamePh: 'e.g. Sarah Martin',
    fEmail: 'Work email', fEmailPh: 'sarah@company.com',
    fPhone: 'Phone / WhatsApp', fPhonePh: '+33 6 00 00 00 00',
    fNotes: 'Context (optional)', fNotesPh: 'Team size, tools, goal…',
    fSubmit: 'Confirm booking',
    fSending: 'Sending…',
    fErrFill: 'Please enter your name, a valid email and your phone number.',
    fErrSend: 'Something went wrong. Please retry or message me on LinkedIn.',
    okTitle: 'Booking request sent!',
    okDesc: 'I received your slot and contact details. I will send you the meeting link shortly by email or phone.',
    okIcs: 'Add to calendar (.ics)',
    okAgain: 'Pick another slot',
    bilanAttached: '✓ Your assessment ({s}) is already attached',
    ai: 'AI', q: 'How far along are we in automating our processes?', ex: 'Example conversation',
    ans: 'Three tasks are still done by hand: [k:follow-ups], [j:quotes], [g:invoices]',
    ask: 'Shall I prepare this week’s follow-ups?',
    o1: 'Emails', o2: 'Spreadsheets', o3: 'PDF',
    c1: 'Clients to chase', c2: 'Quotes to copy', c3: 'Invoices to enter',
    tk: 'This week’s client follow-ups',
    st: ['Draft', '✓ Follow-ups sent', '✕ Rejected, nothing is sent'],
    ok: 'Approve', no: 'Reject'
  }
};
root.CASES_URL = l => (l === 'fr' ? '/fr' : '') + '/case-studies/';
root.moreLinks = l => root.TEXTS[l].pages.map(p => `<a href="${p[0]}">${p[1]}</a>`).join('');
root.caseCard = (c, l) => `<a class="case" href="${root.CASES_URL(l)}${c[1]}/"><span><b>${c[2]}</b><small>${c[3]}</small><em>${root.TEXTS[l].casOpen} <i aria-hidden="true">→</i></em></span><img src="/cas/${c[0]}.svg" alt="" width="520" height="380" loading="lazy"></a>`;
})(typeof window === 'undefined' ? globalThis : window);
