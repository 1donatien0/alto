# Développement Android – site du cours

Site de notes de cours pour le cours de développement d'applications mobiles Android (Collège La Cité),
publié sur <https://1donatien0.github.io/alto/>.

Construit à partir du gabarit [website-template](https://github.com/jwilkie/website-template) de Jonathan Wilkie,
design de Catherine Wilkie (licence GPL-3.0, conservée dans le fichier `LICENSE`).

## Travailler sur le site

Prérequis: [Node.js](https://nodejs.org/) 22 ou plus récent.

```bash
npm install      # une seule fois
npm run dev      # aperçu sur http://localhost:3000, mis à jour à chaque sauvegarde
npm run build    # génère le site statique dans le dossier out/
npm run lint     # vérifie le code avec ESLint
```

## Organisation du contenu

- `app.config.js` : titre, description et adresse du site, langages de code reconnus (`kotlin`, `xml`, `gradle`, `terminal`, `properties`).
- `app/(section)/module-N/section.json` : titre et description du module, ordre des pages.
  Ajoutez `"disabled": true` pour griser un module qui n'est pas encore prêt.
- `app/(section)/module-N/<page>/page.jsx` : une page. Le champ `group` des métadonnées la classe dans
  `notes` (Notes de cours) ou `evaluations` (Évaluations formatives).
- `public/img/module-N/` : les images de chaque module ; `public/fichiers/module-N/` : les fichiers à télécharger.

Pour créer une page, copiez une page existante de la même catégorie et remplacez son contenu.
Les composants disponibles (CodeBlock, ColoredBox, Spoiler, FileExplorer, DownloadBlock, etc.) sont dans `components/`.

## Modules

| Module | Tutoriel | Sujet |
|---|---|---|
| 1 | 1 | Android Studio et premier projet |
| 2 | 2 | Cycle de vie d'une activité |
| 3 | 3 | Le langage Kotlin |
| 4 | 4 | Layouts et ConstraintLayout |
| 5 | 5 | Gestion des événements simples |
| 6 | 7 | Menus et Material Design |
| 7 | 9 | Listes avec ListView |
| 8 | 10 | ListView personnalisé : le blackjack |
| 9 | 10bis | ListView personnalisé : les pokémons |
| 10 | 11 | Intentions |

## Mise en ligne sur GitHub Pages

Le site est publié par GitHub Actions (source **GitHub Actions** dans **Settings → Pages**).
Chaque `git push` sur la branche `main` déclenche `.github/workflows/deploy.yml`, qui compile le site
avec le chemin de base `/alto` et le publie.

Le dépôt est public : tout fichier ajouté au dépôt, notamment dans `public/fichiers/`, devient téléchargeable
par tous. N'y ajoutez jamais de travaux d'étudiants ni de solutions que vous ne voulez pas rendre publiques.
