// Les pages d'offre : une par service et par langue. Uniquement des faits vérifiables : ce sont ces phrases que Google et les IA reprennent.
// go : lien vers une autre page ('cas' = premier case study)
module.exports = [
  { id: 'formation', bg: 'pink', service: 'AI training',
    fr: { url: '/fr/formation-ia-entreprise/', nav: 'Formation IA en entreprise',
      title: 'Formation IA en entreprise à Casablanca : 3 ateliers', desc: 'Trois ateliers IA pour dirigeants, équipes métier et développeurs, construits sur vos propres cas. D’une demi-journée à deux jours, en français, anglais ou darija.',
      h1: 'Formation IA en entreprise, sur vos propres cas', lead: 'Je suis Youssef El Gamrani, AI Architect et formateur IA à Casablanca. Je forme vos équipes avec leurs vrais dossiers, pas avec des exemples de manuel.',
      h2: 'Trois ateliers, selon qui vous êtes',
      cards: [['Dirigeants', 'Décider', 'Quoi lancer, quoi refuser, comment cadrer le ROI et les risques.', 'Une demi-journée'], ['Équipes métier', 'Utiliser', 'Maîtriser l’IA au quotidien sur vos vrais dossiers et procédures.', 'Une journée, en pratique'], ['Développeurs', 'Construire', 'Architecturer et déployer un agent IA connecté à vos outils internes.', 'Deux jours, technique']],
      faq: [
        ['Quelle formation IA choisir pour mon équipe ?', 'Une demi-journée pour des dirigeants qui doivent décider, une journée pour des équipes métier qui veulent utiliser l’IA, deux jours pour des développeurs qui vont construire un agent IA.'],
        ['Faut-il savoir coder ?', 'Non, ni pour l’atelier dirigeants ni pour l’atelier métier. Seul l’atelier développeurs est technique.'],
        ['Travaille-t-on sur nos propres documents ?', 'Oui. L’atelier est construit sur vos cas réels, choisis ensemble avant la formation.'],
        ['En quelle langue se passe la formation ?', 'En français, en anglais ou en darija.'],
        ['Qui anime la formation ?', 'Moi, Youssef El Gamrani. Je conçois des logiciels pour de grandes entreprises depuis 2016, et un agent IA que j’ai conçu est utilisé par plusieurs équipes d’un grand groupe.', 'cas', 'Lire ce que cet agent m’a appris']
      ], end: 'On choisit votre atelier ?' },
    en: { url: '/ai-training/', nav: 'AI training for companies',
      title: 'AI training for companies in Casablanca: 3 workshops', desc: 'Three AI workshops for leaders, business teams and developers, built on your own cases. From half a day to two days, in English, French or Arabic.',
      h1: 'AI training for companies, on your own cases', lead: 'I am Youssef El Gamrani, an AI architect and AI trainer in Casablanca. I train your teams on their real files, not on textbook examples.',
      h2: 'Three workshops, depending on who you are',
      cards: [['Leaders', 'Decide', 'What to launch, what to refuse, how to frame ROI and risk.', 'Half a day'], ['Business teams', 'Use', 'Apply AI daily on your real files, workflows and documents.', 'One day, hands-on'], ['Developers', 'Build', 'Architect and ship an AI agent connected to your internal tools.', 'Two days, technical']],
      faq: [
        ['Which AI training is right for my team?', 'Half a day for leaders who need to decide, one day for business teams who want to use AI, two days for developers who will build an AI agent.'],
        ['Do we need to know how to code?', 'No, neither for the leaders’ workshop nor for the business one. Only the developers’ workshop is technical.'],
        ['Do we work on our own documents?', 'Yes. The workshop is built on your real cases, chosen together beforehand.'],
        ['Which languages do you train in?', 'English, French or Arabic.'],
        ['Who runs the training?', 'I do. I am Youssef El Gamrani. I have been building software for large companies since 2016, and an AI agent I designed is used by several teams at a large group.', 'cas', 'Read what that agent taught me']
      ], end: 'Shall we pick your workshop?' } },

  { id: 'agent', bg: 'sky', service: 'AI agent design and development',
    fr: { url: '/fr/agent-ia-entreprise/', nav: 'Agent IA pour entreprise',
      title: 'Agent IA pour entreprise : du besoin à la production', desc: 'Un agent IA relié à vos documents et à vos outils, conçu pour la production : sources citées, modèle de secours, décision humaine. Par un AI Architect à Casablanca.',
      h1: 'Un agent IA branché à vos outils, prêt pour la production', lead: 'Je suis Youssef El Gamrani, AI Engineer et AI Architect à Casablanca. Je conçois des agents IA que les équipes utilisent vraiment.',
      h2: 'Ce que fait votre agent IA',
      cards: [['Vos données', 'Il cherche', 'Il part de ce que votre entreprise sait déjà : documents, tableaux, e-mails.', 'RAG'], ['Vos réponses', 'Il répond', 'Il s’appuie sur des sources fiables et les cite. Vos équipes peuvent vérifier.', 'Sources citées'], ['Vos outils', 'Il agit', 'Il prépare le travail dans vos outils. Vos équipes gardent le dernier mot.', 'Connecteurs MCP']],
      faq: [
        ['Qu’est-ce qu’un agent IA ?', 'Une IA qui ne s’arrête pas à la réponse. Elle cherche dans vos données, répond, puis agit dans vos outils, par exemple en créant un ticket.'],
        ['Quelle différence avec ChatGPT ?', 'ChatGPT est un outil général. Un agent IA d’entreprise est relié à vos documents et à vos outils, avec vos règles.'],
        ['Que se passe-t-il si OpenAI tombe en panne ?', 'Un second modèle, comme Gemini, prend le relais. C’est ce qu’on appelle un fallback.', 'cas', 'Couper un modèle pour voir'],
        ['Comment éviter les réponses fausses ?', 'Avec un RAG alimenté par des sources fiables, des consignes retravaillées et l’obligation de citer les sources. Le risque baisse, il ne disparaît pas.'],
        ['Avec quelles technologies ?', 'Spring AI, LangChain, Python, RAG avec base vectorielle, MCP, OpenAI et Gemini.'],
        ['Avez-vous déjà mis un agent IA en production ?', 'Oui. Plusieurs équipes d’un grand groupe utilisent l’agent IA que j’ai conçu. Il retrouve l’information, répond et crée des tickets.'],
        ['Par où commencer ?', 'Par un premier cas d’usage rentable, son architecture et ce qui prouvera que ça marche. On le cadre pendant un appel de 30 minutes, offert.']
      ], end: 'On parle de votre premier cas ?' },
    en: { url: '/ai-agents/', nav: 'AI agents for companies',
      title: 'AI agents for companies: from need to production', desc: 'An AI agent connected to your documents and tools, designed for production: cited sources, a backup model, human decisions. By an AI architect in Casablanca.',
      h1: 'An AI agent plugged into your tools, ready for production', lead: 'I am Youssef El Gamrani, an AI engineer and AI architect in Casablanca. I design AI agents that teams really use.',
      h2: 'What your AI agent does',
      cards: [['Your data', 'It searches', 'It starts from what your company already knows: documents, spreadsheets, emails.', 'RAG'], ['Your answers', 'It answers', 'It relies on trusted sources and cites them. Your teams can check.', 'Cited sources'], ['Your tools', 'It acts', 'It prepares the work inside your tools. Your teams keep the final say.', 'MCP connectors']],
      faq: [
        ['What is an AI agent?', 'An AI that does not stop at the answer. It searches your data, answers, then acts in your tools, for example by creating a ticket.'],
        ['How is it different from ChatGPT?', 'ChatGPT is a general tool. A company’s AI agent is connected to your documents and tools, with your rules.'],
        ['What happens if OpenAI goes down?', 'A second model, such as Gemini, takes over. This is called a fallback.', 'cas', 'Cut a model to see it'],
        ['How do you prevent wrong answers?', 'With RAG fed by reliable sources, reworked system prompts and the obligation to cite sources. The risk goes down, it never disappears.'],
        ['Which technologies do you use?', 'Spring AI, LangChain, Python, RAG with a vector database, MCP, OpenAI and Gemini.'],
        ['Have you already put an AI agent into production?', 'Yes. Several teams at a large group use the AI agent I designed. It finds information, answers and creates tickets.'],
        ['Where do we start?', 'With a first high-ROI use case, its architecture and what will prove it works. We scope it during a free 30-minute call.']
      ], end: 'Shall we talk about your first case?' } }
];
