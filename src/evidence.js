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
    id: 'trix', name: 'TRIX', category: t('Data & IA', 'Data & AI'),
    type: t('Robot de trading modulaire pour MetaTrader 5', 'Modular trading robot for MetaTrader 5'),
    summary: t(
      'J’ai développé un robot en MQL5 pour comparer 11 variantes de stratégie fondées sur l’indicateur TRIX. J’ai séparé le calcul des signaux, la gestion du risque et l’exécution des ordres pour tester chaque variante dans les mêmes conditions.',
      'I built an MQL5 robot to compare 11 strategy variants based on the TRIX indicator. I separated signal calculation, risk management and order execution to test each variant under the same conditions.',
    ),
    challenge: t(
      'J’ai optimisé les paramètres sur 2023 et 2024, puis testé les stratégies sur 2025. J’ai aussi évalué la stratégie filtrée sur 16 actifs pour mesurer sa capacité à se généraliser.',
      'I tuned parameters on 2023 and 2024 data, then tested the strategies on 2025 data. I also evaluated the filtered strategy across 16 assets to assess how well it generalised.',
    ),
    flows: [[t('Signal TRIX', 'TRIX signal'), t('Contrôle du risque', 'Risk checks'), t('Exécution', 'Execution')]],
    note: t(
      'Dans la simulation multi-actifs, la stratégie filtrée a obtenu un résultat positif sur 4 des 16 actifs. Les graphiques présentent des simulations historiques, sans résultat de trading réel.',
      'The filtered strategy produced a positive result on 4 of the 16 assets in the cross-asset simulation. All charts show historical simulations only.',
    ),
    tags: ['MQL5', 'MetaTrader 5', 'Backtesting'],
    source: github + '/TRIX',
    sourceLabel: t('Étude et résultats sur GitHub', 'Study and results on GitHub'),
    related: { label: t('Code du robot', 'Robot source code'), href: github + '/TRIX/blob/main/TRIX.mq5' },
    slides: [
      {
        src: './image/webp/trix-filtered-momentum-h1-balance.webp',
        label: t('Or · Filtre de tendance', 'Gold · Trend filter'),
        caption: t('Sur l’or, le robot filtre les signaux horaires selon la tendance journalière. La seconde partie du graphique correspond au test sur 2025.', 'On gold, the robot filters hourly signals using the daily trend. The second part of the chart shows the 2025 test.'),
      },
      {
        src: './image/webp/trix-momentum-h1-backtest.webp',
        label: t('Or · Optimisation', 'Gold · Optimisation'),
        caption: t('La stratégie de référence suit le momentum horaire sans filtre. Les données de 2023 et 2024 servent à sélectionner les paramètres.', 'The baseline strategy follows hourly momentum without a filter. Data from 2023 and 2024 was used to select parameters.'),
      },
      {
        src: './image/webp/trix-momentum-h1-forward.webp',
        label: t('Or · Test hors échantillon', 'Gold · Out-of-sample test'),
        caption: t('En 2025, la stratégie de référence connaît de fortes baisses malgré un solde final positif. Ce test montre pourquoi j’ai aussi mesuré la baisse maximale du capital.', 'The baseline experienced steep declines in 2025 despite ending ahead. This is why I also measured maximum drawdown.'),
      },
      {
        src: './image/webp/trix-hybrid-crossover-momentum-balance.webp',
        label: t('Or · Stratégie hybride', 'Gold · Hybrid strategy'),
        caption: t('La variante hybride progresse pendant l’optimisation puis recule sur la période de test. Cet écart suggère un surajustement.', 'The hybrid variant gained during optimisation but declined on the held-out period. This gap suggests overfitting.'),
      },
      {
        src: './image/webp/trix-multi-asset-msft-balance.webp',
        label: t('Microsoft · Test multi-actifs', 'Microsoft · Cross-asset test'),
        caption: t('Sur Microsoft, la stratégie filtrée progresse moins pendant la période de test que pendant l’optimisation.', 'On Microsoft, the filtered strategy gained less during the test period than during optimisation.'),
      },
      {
        src: './image/webp/trix-multi-asset-nvda-balance.webp',
        label: t('NVIDIA · Qualité des données', 'NVIDIA · Data quality'),
        caption: t('Sur NVIDIA, la qualité de l’historique indiquée par MetaTrader est de 55 %. Cette limite réduit la portée du résultat.', 'For NVIDIA, MetaTrader reported 55% history quality, limiting the conclusions that can be drawn from this test.'),
      },
    ],
  },
  {
    id: 'eclipse-collections', name: 'Eclipse Collections', category: t('Logiciel', 'Software'),
    type: t('Refactorisation Java sur mon fork', 'Java refactoring in my fork'),
    summary: t(
      'Sur mon fork de cette bibliothèque Java, j’ai extrait le code de création commun à deux variantes de Multimap. J’ai aussi décomposé les méthodes qui modifient le nombre d’occurrences dans un multiensemble.',
      'In my fork of this Java library, I extracted shared creation logic from two Multimap implementations. I also split up methods that change occurrence counts in a multiset.',
    ),
    challenge: t(
      'J’ai ajouté des tests JUnit pour distinguer la taille totale d’une collection du nombre de valeurs distinctes et vérifier la copie des doublons.',
      'I added JUnit tests to distinguish the total collection size from the number of distinct values and check that copies preserve duplicates.',
    ),
    flows: [[t('Entrée [a, b, a]', 'Input [a, b, a]'), 'ImmutableArrayBag', t('3 éléments, 2 distincts', '3 items, 2 distinct')]],
    tags: ['Java', 'JUnit 5', 'Multimap'],
    source: github + '/eclipse-collections/commit/25bda5f3049a50a66d3499766d6adfb70a9212f3',
    sourceLabel: t('Voir la refactorisation', 'View refactoring'),
    related: { label: t('Tests unitaires', 'Unit tests'), href: github + '/eclipse-collections/commit/81f02108b3094db4c0ef16b594ff67d813939c13' },
  },
  {
    id: 'association', name: t('Test d’association implicite', 'Implicit association test'), category: t('Web & produit', 'Web & product'),
    type: t('Prototype de questionnaire avec suivi en direct', 'Questionnaire prototype with live monitoring'),
    summary: t(
      'Le participant classe des mots au clavier. L’application chronomètre ses réponses et permet à l’équipe qui pilote le questionnaire de suivre la participation en direct.',
      'Participants sort words using the keyboard. The app records response times and lets the team running the questionnaire monitor participation live.',
    ),
    challenge: t(
      'J’ai relié le formulaire à un tableau de bord avec Socket.IO. Après chaque enregistrement dans MongoDB, le serveur envoie à l’administrateur le total et la répartition des réponses par catégorie.',
      'I connected the form to a dashboard with Socket.IO. After each save in MongoDB, the server sends the administrator updated counts and a breakdown by category.',
    ),
    flows: [[t('Formulaire', 'Form'), 'Node.js · MongoDB', t('Suivi en direct', 'Live dashboard')]],
    note: t('Des tests Jest couvrent la gestion des mots, dont les erreurs de création et les mises à jour de mots introuvables.', 'Jest tests cover word management, including creation errors and updates to missing words.'),
    tags: ['Node.js', 'Socket.IO', 'MongoDB', 'Jest'],
    source: github + '/Implicite-Association-Test/blob/main/server/controllers/io.controller.js',
    sourceLabel: t('Voir le contrôleur Socket.IO', 'View Socket.IO controller'),
    related: { label: t('Tests Jest', 'Jest tests'), href: github + '/Implicite-Association-Test/blob/main/test/server/controller/word.controller.test.js' },
  },
  {
    id: 'backtesting', name: t('Backtests comparatifs', 'Comparative backtests'), category: t('Data & IA', 'Data & AI'),
    type: t('Évaluation de modèles sur données historiques', 'Model evaluation on historical data'),
    summary: t(
      'J’ai comparé quatre configurations de détection de motifs sur des séries financières. Le script répète l’entraînement et la simulation avec les mêmes paramètres de marché pour chaque configuration.',
      'I compared four pattern detection configurations on financial time series. The script repeats training and simulation with the same market settings for each configuration.',
    ),
    challenge: t(
      'J’ai automatisé la comparaison de quatre configurations et exporté les opérations simulées en CSV pour mesurer l’effet des filtres sur le nombre de signaux retenus.',
      'I automated the comparison of four configurations and exported simulated trades to CSV to measure how filters affected the number of retained signals.',
    ),
    chart: {
      title: t('Opérations simulées par configuration', 'Simulated trades per configuration'),
      // total_trades, in the order recorded in compare_modes_results.csv
      rows: [['none', 1], ['doji', 4], ['doji_patterns', 9], ['all', 35]],
    },
    note: t(
      'Selon le mode, la simulation produit de 1 à 35 opérations. Ces effectifs sont trop faibles pour conclure à la supériorité d’un modèle.',
      'The simulation produced 1 to 35 trades per mode. These samples are too small to establish that one model outperforms another.',
    ),
    tags: ['Python', 'PyTorch', 'pandas', 'CNN'],
    source: github + '/trading_bot/blob/main/src/backtesting/run_compare_modes.py',
    sourceLabel: t('Script de comparaison', 'Comparison script'),
    related: { label: t('Résultats CSV', 'CSV results'), href: github + '/trading_bot/blob/main/compare_modes_results.csv' },
  },
  {
    id: 'chat', name: t('Messagerie TCP', 'TCP chat'), category: t('Réseaux', 'Networks'),
    type: t('Deux serveurs multiclients en C et Java', 'Multi-client servers in C and Java'),
    summary: t(
      'Comment diffuser un message quand plusieurs clients écrivent en même temps ? J’ai développé deux versions du serveur pour explorer la gestion des connexions et le partage des ressources.',
      'How can a server broadcast messages when several clients send at once? I built two implementations to explore connection handling and shared resources.',
    ),
    challenge: t(
      'En C, j’ai protégé la diffusion par un mutex. En Java, chaque connexion a son propre thread et la diffusion parcourt la liste des clients sous verrou.',
      'In C, I protected broadcasts with a mutex. In Java, each connection gets a thread and the broadcast loop locks the client list during iteration.',
    ),
    flows: [['Client A', t('Serveur TCP', 'TCP server'), 'Client B']],
    tags: ['C', 'POSIX Threads', 'Java', 'TCP/IP'],
    source: github + '/server_chat/blob/main/mtc_server.c',
    sourceLabel: t('Serveur en C', 'C server'),
    related: { label: t('Serveur en Java', 'Java server'), href: github + '/mutli-chat_TCP/blob/main/src/Fil.java' },
    slides: [
      {
        src: './image/webp/chat-java-1.webp', label: t('Serveur Java', 'Java server'),
        caption: t('Le serveur Java écoute sur le port 2024 et attribue un identifiant à chacun des deux clients locaux.', 'The Java server listens on port 2024 and assigns an ID to each of two local clients.'),
      },
      {
        src: './image/webp/chat-java-2.webp', label: 'Client 1',
        caption: t('Le premier client envoie « bonjour » et reçoit la réponse du deuxième client.', 'The first client sends “bonjour” and receives the second client’s reply.'),
      },
      {
        src: './image/webp/chat-java-3.webp', label: 'Client 2',
        caption: t('Le second terminal affiche la même conversation en identifiant les messages du premier client.', 'The second terminal shows the same conversation with messages from the first client identified.'),
      },
    ],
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
    summary: t('Dans un notebook Jupyter, j’ai entraîné un réseau convolutif avec PyTorch sur les images de CIFAR-10.', 'I trained a convolutional network on CIFAR-10 images using PyTorch in a Jupyter notebook.'),
    challenge: t('J’ai comparé le nombre d’erreurs sur un même lot d’images avant et après l’entraînement avec l’optimiseur Adam.', 'I compared the number of errors on the same batch of images before and after training with the Adam optimiser.'),
    flows: [['Images', 'CNN', t('Catégories', 'Classes')]],
    tags: ['PyTorch', 'CIFAR-10', 'Jupyter', 'CNN'], source: github + '/Machine_learning_convulsion',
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
    id: project.id, slides: project.slides, accent: project.accent,
    name: project.id === 'kernel' ? 'x86 kernel' : project.name,
    category: labels[project.category] || project.category,
    tags: project.tags.map(tag => labels[tag] || tag), type, summary, note,
  }
}
