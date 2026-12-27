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

Les 34 captures sont dans `public/image/`. Les 21 captures des sept premières
galeries sont référencées dans `src/project-cases.js`. Les 13 captures préfixées
`dac-` proviennent du [dépôt DAC](https://github.com/RekimaAnis/DAC).
Les libellés, légendes bilingues et liens associés sont dans `src/dac.js`.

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
