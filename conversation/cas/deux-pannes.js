// Un case study = ce fichier + son dessin (.svg) + une ligne « cases » par langue dans textes.js.
// Les blocs disponibles (coupure, quiz, leviers, bilan) sont dans ../blocs.js.
module.exports = {
  id: 'deux-pannes', date: '2026-12-28', about: ['AI agent', 'Large language model', 'Retrieval-augmented generation', 'Failover', 'AI hallucination'],
  fr: {
    slug: 'agent-ia-deux-pannes',
    title: 'Un agent IA en production échoue de deux façons', seo: 'Agent IA en production : 2 pannes à prévoir',
    desc: 'Il ne répond plus. Ou il répond à côté, avec assurance. Coupez un modèle, repérez la réponse fausse et activez les garde-fous vous-même.',
    lead: 'Je développe un agent IA pour plusieurs équipes d’un grand groupe. Avant de mettre un agent IA en production, je prépare ces deux cas.',
    doors: [['Il ne répond plus.', 'Ça se voit · Voir la simulation →', ''], ['Il répond à côté, avec assurance.', 'Ça peut passer inaperçu · Faire le test →', 'C’est 30 jours.']],
    blocs: [
      { type: 'coupure', bg: 'sky', h: 'Il ne répond plus.', p: 'Si OpenAI tombe en panne, votre agent bascule automatiquement sur Gemini — vos équipes ne sont jamais bloquées.', tip: 'Testez en direct : cliquez sur OpenAI pour simuler une panne →',
        team: 'Équipe', agent: 'Agent IA', on: 'Simuler une panne', off: 'En panne · Rétablir', last: 'Les 24 dernières demandes', sim: 'Simulation', none: 'Sans réponse',
        models: [['OpenAI', 'logo-chatgpt.svg', 'Principal'], ['Gemini', 'logo-gemini.svg', 'Secours']],
        say: { 11: 'OpenAI répond. Gemini attend en secours.', '01': 'OpenAI est en panne. Gemini a pris le relais sans coupure.', 10: 'OpenAI répond, mais il n’y a plus de secours.', '00': 'Plus aucun modèle actif. L’équipe est bloquée.' } },
      { type: 'quiz', bg: 'pink', h: 'Il répond à côté, avec assurance.', p: 'L’IA donne deux réponses sur le même ton sûr. Une seule correspond à vos vrais documents.', tip: 'À vous de jouer : cliquez sur la réponse fausse →', q: 'Sous combien de jours un client peut-il annuler ?',
        a: ['Un client peut annuler sous 30 jours.', 'Un client peut annuler sous 14 jours.'], wrong: 0, ex: 'Exemple fictif',
        doc: ['Conditions de vente, article 4', 'Annulation possible sous 14 jours.'], tags: ['Fausse', 'Juste'], pickTag: 'Votre choix · ',
        found: 'Bien vu. Mais rien dans la réponse ne vous le disait.', missed: 'Raté, et c’est normal : les deux semblent aussi sûres.', then: 'Ici, un modèle de secours ne sert à rien.' },
      { type: 'leviers', bg: 'cream', h: 'Trois leviers.', p: 'Comment empêcher un agent IA d’inventer une réponse ?', tip: 'Activez les 3 garde-fous un par un et observez la réponse changer →', q: 'Sous combien de jours un client peut-il annuler ?', ai: 'IA',
        l: [
          ['Des sources fiables', 'RAG', 'Avant de répondre, l’IA lit vos vrais documents à jour (CGV, procédures, wiki) au lieu de deviner de mémoire.'],
          ['Des consignes retravaillées', 'Prompt système', 'Des règles strictes écrites pour l’IA : dire « je ne sais pas » plutôt qu’inventer quand l’info manque.'],
          ['L’obligation de citer', 'Citations', 'L’IA doit indiquer le document et l’article utilisés : vos équipes vérifient la réponse en 2 secondes.']
        ],
        // clé : sources, consignes, citation (1 = activé)
        a: { '000': 'C’est 30 jours.', '001': ['C’est 30 jours.', 'Aucune source'], '010': 'Je n’ai pas de source fiable pour répondre.', '011': 'Je n’ai pas de source fiable pour répondre.', 100: 'C’est 14 jours.', 101: ['C’est 14 jours.', 'Conditions de vente, art. 4'], 110: 'C’est 14 jours.', 111: ['C’est 14 jours.', 'Conditions de vente, art. 4'] },
        why: {
          '000': 'Sans garde-fou, l’IA répond de mémoire avec un ton sûr — même quand elle invente.',
          '100': 'Le RAG lui a donné accès à vos CGV (14 jours). Mais sans consigne stricte ni citation, impossible de vérifier d’où vient le chiffre.',
          '010': 'Le prompt système lui interdit d’inventer : sans vos documents (RAG), elle préfère s’abstenir plutôt que mentir.',
          '001': 'Sans vos documents (RAG), l’IA n’a rien à citer — mais le badge « Aucune source » alerte immédiatement l’utilisateur.',
          '110': 'Elle lit vos documents (RAG) et respecte vos règles (prompt système). Il ne manque plus que la citation pour vérifier en un clic.',
          '101': 'Elle lit vos CGV et cite l’article 4. Activez le prompt système pour cadrer les cas où le document ne contient pas la réponse.',
          '011': 'Elle refuse d’inventer sans preuve. Activez le RAG pour lui donner accès à vos vrais documents.',
          '111': 'Les 3 couches agissent ensemble : lire vos documents (RAG), refuser d’inventer (prompt système) et prouver la réponse (citations). Le risque chute — il ne disparaît jamais à 100 %.'
        },
        good: 'À sa place', bad: 'À côté', note: 'Chaque point est une réponse. C’est une illustration, pas une mesure.',
        say: ['Il répond avec assurance, juste ou pas.', 'Le risque baisse.', 'Le risque baisse encore.', 'Le risque baisse. Il ne disparaît pas.'] },
      { type: 'bilan', bg: 'cobalt', h: 'Et le jour où votre IA ne fonctionne plus correctement ?', p: 'Avant une mise en production, voici les 4 protections que je vérifie systématiquement.', tip: 'Faites le test : cochez ce qui est déjà en place chez vous ↓',
        l: ['Un second modèle prend le relais', 'Elle lit des sources fiables', 'Ses consignes ont été retravaillées', 'Elle cite ses sources'],
        of: 'sur 4', say: ['Une démo, pas encore une production.', 'Un bon début. Il manque trois protections.', 'À mi-chemin.', 'Presque prête.', 'Vos bases sont là. Reste à les tester.'],
        cta: 'Évaluer mon agent IA (30\u00a0min) →', free: 'Appel offert, sans engagement', note: 'Case study « deux pannes ». Déjà en place\u00a0: ', nothing: 'rien pour l’instant' },
      // l'essentiel en texte : pour les lecteurs pressés, Google et les moteurs IA
      { type: 'faq', bg: 'cream', h: 'L’essentiel', l: [
        ['Que faire quand le modèle d’IA ne répond plus ?', 'Prévoir un fallback. Dans l’agent IA que je développe, si le modèle principal est indisponible, l’autre prend le relais, entre OpenAI et Gemini.'],
        ['Pourquoi un fallback ne corrige-t-il pas une réponse fausse ?', 'Parce que le modèle répond, avec assurance. Rien ne signale la panne, donc rien ne déclenche le secours.'],
        ['Comment réduire les réponses fausses d’un agent IA ?', 'Avec trois leviers : un RAG alimenté par des sources fiables, des prompts système retravaillés et l’obligation de citer les sources utilisées. Le risque baisse. Il ne disparaît pas.']] }
    ]
  },
  en: {
    slug: 'ai-agent-two-failures',
    title: 'An AI agent in production fails in two ways', seo: 'AI agents in production: 2 failures to plan for',
    desc: 'It stops answering. Or it gets it wrong, with confidence. Cut a model, spot the wrong answer and switch on the safeguards yourself.',
    lead: 'I am building an AI agent for several teams at a large group. Before putting an AI agent into production, I prepare for both cases.',
    doors: [['It stops answering.', 'You can see it · Try the simulation →', ''], ['It gets it wrong, with confidence.', 'It can go unnoticed · Take the test →', 'It’s 30 days.']],
    blocs: [
      { type: 'coupure', bg: 'sky', h: 'It stops answering.', p: 'If OpenAI goes down, your agent automatically switches to Gemini — your teams never get stuck.', tip: 'Try it live: click OpenAI to simulate an outage →',
        team: 'Team', agent: 'AI agent', on: 'Simulate outage', off: 'Down · Restore', last: 'The last 24 requests', sim: 'Simulation', none: 'No answer',
        models: [['OpenAI', 'logo-chatgpt.svg', 'Main'], ['Gemini', 'logo-gemini.svg', 'Backup']],
        say: { 11: 'OpenAI answers. Gemini stands by.', '01': 'OpenAI is down. Gemini took over seamlessly.', 10: 'OpenAI answers, but there is no backup left.', '00': 'No active model left. The team is stuck.' } },
      { type: 'quiz', bg: 'pink', h: 'It gets it wrong, with confidence.', p: 'The AI gives two answers in the exact same confident tone. Only one matches your real documents.', tip: 'Your turn: click the wrong answer →', q: 'How many days does a customer have to cancel?',
        a: ['A customer can cancel within 30 days.', 'A customer can cancel within 14 days.'], wrong: 0, ex: 'Fictional example',
        doc: ['Terms of sale, article 4', 'Cancellation possible within 14 days.'], tags: ['Wrong', 'Right'], pickTag: 'Your pick · ',
        found: 'Well spotted. But nothing in the answer told you so.', missed: 'Missed, and that’s normal: both sound just as sure.', then: 'Here, a backup model is no help.' },
      { type: 'leviers', bg: 'cream', h: 'Three levers.', p: 'How do you stop an AI agent from making things up?', tip: 'Turn on the 3 safeguards one by one and watch the answer change →', q: 'How many days does a customer have to cancel?', ai: 'AI',
        l: [
          ['Reliable sources', 'RAG', 'Before answering, the AI reads your real, up-to-date documents (terms, SOPs, wiki) instead of guessing from memory.'],
          ['Reworked instructions', 'System prompt', 'Strict rules written for the AI: say “I don’t know” instead of making up an answer when information is missing.'],
          ['Must cite its sources', 'Citations', 'The AI must show the exact document and clause used so your team can verify the answer in 2 seconds.']
        ],
        a: { '000': 'It’s 30 days.', '001': ['It’s 30 days.', 'No source'], '010': 'I have no reliable source to answer that.', '011': 'I have no reliable source to answer that.', 100: 'It’s 14 days.', 101: ['It’s 14 days.', 'Terms of sale, art. 4'], 110: 'It’s 14 days.', 111: ['It’s 14 days.', 'Terms of sale, art. 4'] },
        why: {
          '000': 'With no safeguards, the AI answers from memory with full confidence — even when it is wrong.',
          '100': 'RAG gave it access to your terms (14 days). Without strict rules or citations, nobody can verify where that number came from.',
          '010': 'The system prompt forbids guessing: without your documents (RAG), it refuses to answer rather than lie.',
          '001': 'Without your documents (RAG), there is nothing to cite — but the “No source” badge immediately warns the user.',
          '110': 'It reads your documents (RAG) and follows your rules (system prompt). Only citations are missing to verify in one click.',
          '101': 'It reads your terms and cites article 4. Turn on the system prompt to handle questions your docs do not cover.',
          '011': 'It refuses to guess without proof. Turn on RAG to connect it to your real documents.',
          '111': 'All 3 layers work together: read the right docs (RAG), refuse to guess (system prompt), and prove the answer (citations). Risk drops sharply — it never reaches zero.'
        },
        good: 'On target', bad: 'Off target', note: 'Each dot is an answer. This is an illustration, not a measurement.',
        say: ['It answers with confidence, right or not.', 'The risk goes down.', 'The risk goes down further.', 'The risk goes down. It never disappears.'] },
      { type: 'bilan', bg: 'cobalt', h: 'What happens the day your AI stops working properly?', p: 'Before shipping an AI agent to production, these are the 4 safeguards I always check.', tip: 'Quick check: tick what you already have in place ↓',
        l: ['A second model takes over', 'It reads reliable sources', 'Its instructions have been reworked', 'It cites its sources'],
        of: 'out of 4', say: ['A demo, not yet production.', 'A good start. Three safeguards are missing.', 'Halfway there.', 'Almost ready.', 'The basics are there. Now test them.'],
        cta: 'Review my AI setup (30\u00a0min) →', free: 'Free call, no obligation', note: '“Two failures” case study. Already in place: ', nothing: 'nothing yet' },
      { type: 'faq', bg: 'cream', h: 'In short', l: [
        ['What should you do when the AI model stops answering?', 'Plan a fallback. In the AI agent I am building, if the main model is unavailable, the other one takes over, between OpenAI and Gemini.'],
        ['Why doesn’t a fallback fix a wrong answer?', 'Because the model does answer, with confidence. Nothing signals the failure, so nothing triggers the backup.'],
        ['How do you reduce wrong answers from an AI agent?', 'With three levers: RAG fed by reliable sources, reworked system prompts and the obligation to cite the sources used. The risk goes down. It never disappears.']] }
    ]
  }
};
