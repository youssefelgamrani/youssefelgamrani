# Youssef El Gamrani — Portfolio

Portfolio bilingue (EN / FR) de **Youssef El Gamrani**, AI Engineer, AI Architect & Formateur IA à Casablanca.

- Production (EN) : https://youssefelgamrani.vercel.app
- Production (FR) : https://youssefelgamrani.vercel.app/fr/

## Structure

- `conversation/` — Sources du site (`index.html`, `textes.js`, `style.css`, `page.js`, `palette.js`, assets et script de build `construire.js`).
- `conversation/cas/` — Case studies : un fichier `.js` (textes FR / EN et blocs interactifs), un dessin `.svg` et deux images de partage par cas.
- `vercel.json` — Configuration de build, redirections et headers de sécurité pour Vercel.

## Ajouter un case study

1. Copier `conversation/cas/deux-pannes.js` et `.svg` sous un nouveau nom, puis changer les textes. Blocs disponibles : `coupure`, `quiz`, `leviers`, `bilan` (dans `conversation/blocs.js` et `conversation/cas.js`).
2. Ajouter une ligne dans `cases`, en français et en anglais, dans `conversation/textes.js`.
3. `node conversation/images.js <nom>` crée les images de partage LinkedIn (demande Google Chrome).
4. `npm run build` fabrique les pages, la liste et le sitemap.

## SEO et moteurs IA

- `conversation/pages.js` : textes des pages « Formation IA » et « Agent IA » (FR / EN), avec leurs questions-réponses.
- Titres et descriptions de l'accueil : `title` et `desc` dans `conversation/textes.js`. Pour un case study : `seo` et `desc` dans son fichier.
- Données structurées, sitemap et `llms.txt` sont fabriqués depuis ces mêmes textes par `conversation/construire.js`.
- Dans un case study, `date` est la date de publication. Ajouter `updated: 'AAAA-MM-JJ'` après une vraie modification.
- Ne publier que des faits vérifiables : ces phrases peuvent être reprises telles quelles par Google et les IA.

## Développement local

```bash
npm run build
# ou pour construire et lancer un serveur local sur http://localhost:4175
npm run preview
```

Chaque push sur `main` déclenche automatiquement un déploiement en production sur Vercel.
