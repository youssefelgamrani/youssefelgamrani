/* Tous les textes du site. Modifier ici, puis lancer « node construire.js ». */
(root => {
root.TEXTS = {
  fr: {
    title: 'Youssef El Gamrani — AI Engineer, AI Architect & Formateur IA à Casablanca',
    desc: 'Je construis votre IA en production et je forme vos équipes. Agents IA reliés à vos données et à vos outils, ateliers pour dirigeants, équipes métier et développeurs. 30 minutes offertes.',
    skip: 'Aller au contenu',
    a: 'Je construis votre IA.', b: 'Je forme vos équipes.', role: 'AI Engineer & AI Architect à Casablanca.',
    book: 'Réserver 30\u00a0min', how: 'Voir comment', nav: 'Navigation principale', dock: 'Étapes',
    n1: 'Qui je suis', n2: 'Formations', n3: 'Réserver', other: 'EN', otherName: 'Read in English',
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
    done: 'C’est réservé. À très vite\u00a0!', cal: 'Choisir un créneau avec Youssef El Gamrani', out: 'Ouvrir le calendrier', wait: 'Le calendrier arrive…', calAlt: 'Ouvrir Calendly dans un nouvel onglet ↗',
    // nom du rendez-vous Calendly pour cette langue (la fin de son adresse)
    slot: '30min',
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
    title: 'Youssef El Gamrani — AI Engineer, AI Architect & AI Trainer in Casablanca',
    desc: 'I build production AI systems and train your teams. AI agents connected to your data and your tools, hands-on workshops for leaders, business teams and developers. Free 30-minute call.',
    skip: 'Skip to content',
    a: 'I build your AI.', b: 'I train your teams.', role: 'AI Engineer & AI Architect in Casablanca.',
    book: 'Book 30\u00a0min', how: 'See how', nav: 'Main navigation', dock: 'Steps',
    n1: 'About me', n2: 'Training', n3: 'Book', other: 'FR', otherName: 'Lire en français',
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
    done: 'You’re booked. Talk soon!', cal: 'Pick a time with Youssef El Gamrani', out: 'Open the calendar', wait: 'The calendar is on its way…', calAlt: 'Open Calendly in a new tab ↗',
    slot: '30min',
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
})(typeof window === 'undefined' ? globalThis : window);
