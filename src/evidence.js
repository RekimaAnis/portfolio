import { t, github } from './profiles'

export const evidence = {
  reeme: [
    t('J’ai séparé l’envoi de souvenirs de la consultation de la bibliothèque. Un proche peut contribuer sans voir les fichiers des parents.', 'I separated uploads from library access so relatives can contribute without seeing the parents’ files.'),
    ['PWA · Three.js', t('Relais de transfert', 'Transfer relay'), t('Bibliothèque familiale', 'Family library')],
  ],
  oce: [
    t('J’ai séparé la normalisation des données et les calculs des vues React pour pouvoir comparer les stratégies sur un même historique.', 'I separated data normalisation and computation from the React views to compare strategies on the same historical data.'),
    [t('Données de marché', 'Market data'), 'Python · FastAPI', 'React · MVVM'],
  ],
  heal: [
    t('J’ai limité la vue du médecin aux documents partagés par le patient. Celui-ci peut ensuite retirer son autorisation.', 'I limited the clinician’s view to records shared by the patient, who can later revoke access.'),
    ['Next.js', 'NestJS · Fastify', 'PostgreSQL'],
  ],
  'elite-car': [
    t('J’ai intégré un contrôle des réservations qui se chevauchent pour éviter de louer deux fois le même véhicule. Le serveur recalcule aussi le tarif.', 'I added checks for overlapping bookings to prevent double bookings. The server also recalculates the price.'),
    ['React', 'Express', 'MongoDB'],
  ],
  'my-ufc': [
    t('J’ai relié les fiches des combattants aux favoris pour retrouver une sélection sans parcourir à nouveau le catalogue.', 'I linked fighter profiles to favourites so users can return to their selection directly.'),
    [t('Catalogue', 'Catalogue'), t('Fiche Android', 'Android profile'), t('Favoris', 'Favourites')],
  ],
  'tweet-sentiment': [
    t('J’ai réuni la saisie de texte et le traitement de fichiers CSV dans une même interface pour comparer les résultats de plusieurs modèles.', 'I combined text input and CSV processing in one interface to compare model results.'),
    ['React · CSV', 'FastAPI · NLP', 'k-NN / Naive Bayes'],
  ],
  kernel: [
    t('Après un fork, j’ai vérifié sous QEMU que les écritures du processus enfant restaient isolées de la mémoire du parent.', 'After a fork, I used QEMU to check that writes in the child process stayed isolated from the parent’s memory.'),
    ['GRUB', t('Noyau x86', 'x86 kernel'), 'fork · Parent / Child'],
  ],
}

export const additions = [
  {
    id: 'kubernetes', name: 'Kubernetes', category: 'Infrastructure',
    type: t('Cluster à trois nœuds', 'Three-node cluster'),
    summary: t('J’ai déployé PostgreSQL avec un stockage persistant et configuré la réplication MySQL sur un cluster de trois nœuds.', 'I deployed PostgreSQL with persistent storage and configured MySQL replication on a three-node cluster.'),
    challenge: t('J’ai dissocié le stockage PostgreSQL du cycle de vie des pods avec des volumes persistants. HAProxy répartit les connexions à MySQL.', 'I decoupled PostgreSQL storage from the pod lifecycle using persistent volumes. HAProxy distributes MySQL connections.'),
    flows: [['PostgreSQL', 'PVC', 'PV'], ['HAProxy', t('MySQL primaire', 'MySQL primary'), t('Réplique', 'Replica')]],
    note: t('Tests à documenter : relire une donnée après recréation du pod, puis vérifier sa réplication côté MySQL et le comportement en cas d’indisponibilité.', 'Checks to document include data persistence after pod recreation, MySQL replication and service behaviour during an outage.'),
    tags: ['Kubernetes', 'PV/PVC', 'MySQL', 'HAProxy'],
  },
  {
    id: 'chat', name: t('Serveur de chat', 'Chat server'), category: t('Réseaux', 'Networks'),
    type: t('Communication multiclient en C', 'Multi-client communication in C'),
    summary: t('J’ai développé un serveur de messagerie en C pour étudier les échanges entre plusieurs clients connectés.', 'I built a C messaging server to study communication between connected clients.'),
    challenge: t('J’ai utilisé les sockets pour gérer les connexions de plusieurs clients et faire circuler leurs messages via le serveur.', 'I used sockets to manage multiple client connections and relay messages through the server.'),
    flows: [['Client A', t('Serveur C', 'C server'), 'Client B']],
    tags: ['C', 'Sockets'], source: github + '/server_chat',
  },
  {
    id: 'pipeline', name: 'GitHub Actions', category: 'Infrastructure',
    type: t('Déploiement continu du portfolio', 'Continuous deployment of this portfolio'),
    summary: t('J’ai automatisé la compilation et la publication du site à chaque mise à jour de la branche principale.', 'I automated the site build and deployment for each update to the main branch.'),
    challenge: t('J’ai séparé la compilation et la publication. Le second job déploie sur GitHub Pages les fichiers compilés par le premier.', 'I split build and release into two jobs. The second deploys the first job’s build artifact to GitHub Pages.'),
    flows: [['main', 'Node.js · Vite', 'GitHub Pages']],
    tags: ['CI/CD', 'Vite', 'GitHub Actions'], source: github + '/portfolio/blob/main/.github/workflows/deploy.yml',
  },
  {
    id: 'cnn', name: t('Classification d’images', 'Image classification'), category: t('Data & IA', 'Data & AI'),
    type: t('Réseau de neurones convolutif', 'Convolutional neural network'),
    summary: t('J’ai entraîné un modèle à classer des images par catégorie dans un notebook Jupyter.', 'I trained a model to classify images by category in a Jupyter notebook.'),
    challenge: t('J’ai utilisé des filtres de convolution pour extraire les caractéristiques visuelles nécessaires au classement.', 'I used convolution filters to extract visual features for classification.'),
    flows: [['Images', 'CNN', t('Catégories', 'Classes')]],
    tags: ['Jupyter', 'CNN'], source: github + '/Machine_learning_convulsion',
  },
]

const translations = {
  reeme: ['Connected memory box', 'A 3D product configurator and a family media library with resumable transfers and integrity checks.', 'Software prototype with a simulated player.'],
  oce: ['Quantitative research terminal', 'Explore market data, build strategies in Python and compare backtests in a single workspace.', 'Research and simulation only. No live orders.'],
  heal: ['Digital health records', 'Organise records, appointments and treatments with patient-controlled access.', 'Proof of concept with fictional data.'],
  'elite-car': ['Car rental platform', 'Search vehicles by availability, manage bookings and protect customer documents.', 'Payment and email integrations are pending.'],
  'my-ufc': ['Android sports app', 'Browse fighters, view statistics and manage favourites.', 'Independent demo with no official UFC affiliation.'],
  'tweet-sentiment': ['Sentiment analysis', 'Compare classifiers and export predictions for text or CSV files.', 'Scores depend on the dataset and model settings.'],
  kernel: ['Low-level programming in QEMU', 'Explore boot, process creation and memory isolation in an emulated environment.', 'Educational project based on a starter kernel.'],
}

export function translateCase(project) {
  const [type, summary, note] = translations[project.id]
  const labels = { 'Web & produit': 'Web & product', 'Data & IA': 'Data & AI', Système: 'Systems', Médias: 'Media', Réservation: 'Booking', Favoris: 'Favourites', Assembleur: 'Assembly' }
  return {
    id: project.id, images: project.images, accent: project.accent,
    name: project.id === 'kernel' ? 'x86 kernel' : project.name,
    category: labels[project.category] || project.category,
    tags: project.tags.map(tag => labels[tag] || tag), type, summary, note,
  }
}
