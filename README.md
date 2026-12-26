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
`src/profiles.js`. Les schémas de principe, résumés anglais et fiches sans
captures sont dans `src/evidence.js`. Les ancres `#projets` et `#realisations`
mènent toutes les deux à la sélection du profil.

## CV

Les 30 PDF de `public/cv/` sont fournis avec le site. Pour les actualiser
après une modification du contenu, utiliser Chromium et Playwright Core.
Le générateur ouvre un serveur Vite local et imprime le composant
`Resume` de `src/main.jsx` avec `scripts/resume.css`.

```sh
npm install --no-save --package-lock=false playwright-core
npx playwright-core install chromium
node scripts/generate-cvs.cjs
```

Vérifier que chaque PDF tient sur une page avant de publier.
Le fichier historique `public/CV-Anis-Rekima.pdf` reste disponible pour les
liens directs existants.

## Developpement

```sh
npm ci
npm run dev
```

## Captures des projets

Les 21 captures sont dans `public/image/`. Leur association aux sept projets et
leur ordre d'affichage sont definis dans le champ `captures` de
`src/project-cases.js`. Ajouter un fichier a ce dossier et son nom a la liste du
projet pour enrichir une galerie. La premiere image sert d'apercu principal.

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
