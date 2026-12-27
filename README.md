# Portfolio d'Anis Rekima

Le menu **Profils** permet de choisir une version puis de copier son lien.
Sans paramètres, le site affiche le profil stage en ingénierie logicielle.
Chaque lien fonctionne directement sur GitHub Pages et conserve le chemin de base.

| Paramètre | Valeurs |
| --- | --- |
| `contrat` | `freelance`, `alternance`, `stage` |
| `profil` | `software`, `cloud`, `reseaux`, `cybersecurity`, `data` |
| `lang` | français par défaut, `en` pour la version anglaise |

Exemple après publication [Alternance Cloud & DevOps](https://rekimaanis.github.io/portfolio/?contrat=alternance&profil=cloud).

Les disponibilités, les objectifs et la sélection de projets sont dans
`src/profiles.js`. Les profils logiciel et données adaptent aussi la sélection au contrat.
Les schémas, résumés anglais et fiches GitHub sont dans `src/evidence.js`. Les ancres `#projets` et `#realisations`
mènent toutes les deux à la sélection du profil.

## CV

Les 30 PDF de `public/cv/` reprennent le modèle `public/CV-Anis-Rekima.pdf`.
La mise en page A4 se trouve dans `src/Resume.jsx` et `scripts/resume.css`.
`src/resume-content.js` contient les résumés bilingues, les missions et les
compétences. Les quatre projets et le lien du portfolio suivent la sélection
du profil. Pour ajouter un projet à cette sélection, renseigner également
son résumé dans `projectCopy`.

Le générateur ouvre Vite et Chromium en local. Il utilise les fichiers
`calibri.ttf` et `calibrib.ttf` du dossier des polices Windows ou, sous WSL,
de `/mnt/c/Windows/Fonts`. Sur une autre installation, définir `CALIBRI_DIR`
avec le chemin du dossier contenant ces deux polices.

```sh
npm install --no-save --package-lock=false playwright-core
npx playwright-core install chromium
node scripts/generate-cvs.cjs
```

Un chemin de sortie facultatif permet de vérifier les PDF dans un autre
dossier. Par exemple, `node scripts/generate-cvs.cjs /tmp/apercu-cv`.
La génération vérifie le format avant de remplacer les CV. Elle conserve
le PDF de référence.

## Developpement

```sh
npm ci
npm run dev
```

## Captures des projets

Les 43 captures sont dans `public/image/`. Les 21 captures des sept premières
galeries sont référencées dans `src/project-cases.js`. Les 13 captures préfixées
`dac-` proviennent du [dépôt DAC](https://github.com/RekimaAnis/DAC).
Les libellés, légendes bilingues et liens associés sont dans `src/dac.js`.
Les trois captures `chat-java-1.png` à `chat-java-3.png` correspondent aux
fichiers TP32 à TP34 du [chat TCP](https://github.com/RekimaAnis/mutli-chat_TCP).
Les six graphiques `trix-*.png` proviennent des [simulations TRIX](https://github.com/RekimaAnis/TRIX/tree/3db2ebaff7ac5882471d84891a996d7166489762/docs/backtests).
Leurs légendes sont dans `src/evidence.js`. La fiche est accessible par `#projet-trix`.

Le graphique des backtests reprend la colonne `total_trades` du
[fichier de comparaison](https://github.com/RekimaAnis/trading_bot/blob/main/compare_modes_results.csv).
Les valeurs sont conservées dans `src/evidence.js` et restent indépendantes
des mises à jour du dépôt source.

| Galerie | Travaux pratiques | Captures |
| --- | --- | --- |
| Ansible & MySQL | TP 4 | 2 |
| OpenTofu | TP 5 | 2 |
| Minikube | TP 6 | 2 |
| Kubernetes | TP 7 et 8 | 7 |

Pour enrichir une galerie, vérifier d’abord que le terminal ne montre aucun
identifiant sensible. Ajouter le PNG au dossier et renseigner son nom dans les
données du projet. La première image sert d’aperçu principal.

Le site affiche les copies WebP sans perte dans `public/image/webp/`. Pour les
regenerer apres ajout ou remplacement d'une capture (FFmpeg requis) :

```sh
node scripts/optimize-images.mjs
```

Les presentations se trouvent dans `src/project-cases.js`. Les objectifs,
fonctionnalites, technologies et limites de chaque projet peuvent y etre ajustes.
Les captures illustrent les realisations ; elles ne constituent pas des
demonstrations interactives des applications d'origine.

## Verification et publication

```sh
npm run build
npm run preview
```

Le workflow `.github/workflows/deploy.yml` compile puis publie `dist/` lors
d'un push sur `main`. GitHub Pages doit avoir `GitHub Actions` comme source.
