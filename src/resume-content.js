import { contract, contracts, domainKey, intro, t } from './profiles'

const freelance = contract === contracts.freelance

// Each group is a heading followed by the lines in the narrow column.
const development = [
  t('Développement web et API', 'Web development and APIs'),
  'TypeScript, JavaScript, Python',
  'React, Next.js, Node.js, Express',
  'NestJS, FastAPI, SQL',
  'PostgreSQL, MongoDB',
]
const quality = [
  t('Architecture et qualité', 'Architecture and quality'),
  t('Besoins, UML, SOLID, MVC, MVVM', 'Requirements, UML, SOLID, MVC, MVVM'),
  t('Tests unitaires, intégration, E2E', 'Unit, integration and E2E tests'),
  freelance ? t('Agile, revues de code', 'Agile, code reviews') : t('Java, JUnit 5, revues de code', 'Java, JUnit 5, code reviews'),
  t('Spécifications et documentation', 'Specifications and documentation'),
]
const cloud = [
  t('Cloud et DevOps', 'Cloud and DevOps'),
  'Docker, Kubernetes',
  'Terraform, Ansible',
  'Git, GitHub Actions, CI/CD',
]
const systems = [
  t('Systèmes et sécurité', 'Systems and security'),
  t('Linux, TCP/IP, contrôle des accès', 'Linux, TCP/IP, access control'),
  'C, QEMU, VirtualBox',
  'Ghidra, Pwndbg',
]
const infrastructure = [
  t('Infrastructure cloud', 'Cloud infrastructure'),
  'OpenStack, OpenTofu, Terraform',
  t('Ansible, inventaires dynamiques', 'Ansible, dynamic inventories'),
  'Docker, Kubernetes, Minikube',
  t('Volumes persistants, PV/PVC', 'Persistent volumes, PV/PVC'),
]
const databases = [
  t('Services et bases de données', 'Services and databases'),
  'PostgreSQL, MySQL',
  t('Réplication et bascule manuelle', 'Replication and manual failover'),
  t('HAProxy, répartition de charge', 'HAProxy, load balancing'),
]
const networking = [
  t('Réseaux et communications', 'Networks and communication'),
  'TCP/IP, Cisco Packet Tracer',
  t('Sockets en C et Java', 'C and Java sockets'),
  t('Serveurs multiclients', 'Multi-client servers'),
  t('Threads et synchronisation', 'Threads and synchronisation'),
]
const lowLevel = [
  t('Systèmes et isolation', 'Systems and isolation'),
  t('Linux, C, assembleur x86', 'Linux, C, x86 assembly'),
  t('Processus et isolation mémoire', 'Processes and memory isolation'),
  'GRUB, QEMU, VirtualBox',
  t('Analyse binaire, Ghidra, Pwndbg', 'Binary analysis, Ghidra, Pwndbg'),
]

const profiles = {
  software: {
    focus: t('Applications web · API · Outils métier', 'Web applications · APIs · Business tools'),
    pitch: t(
      'Je conçois et développe des applications et outils métier, du cadrage au déploiement. Mon approche associe architecture logicielle, développement web, gestion des données et infrastructures, avec une attention portée aux usages et aux droits d’accès.',
      'I design and build business tools and applications from requirements through deployment. My work combines software architecture, web development, data management and infrastructure, with particular attention to usability and access rights.',
    ),
    example: t('Mes projets associent architecture logicielle, gestion des données et contrôle des accès.', 'My projects combine software architecture, data management and access control.'),
    missions: [
      t('Applications web et outils métier · API et intégrations · Automatisation Python', 'Web applications and business tools · APIs and integrations · Python automation'),
      t('Correction et évolution d’applications · CI/CD, conteneurisation et déploiement', 'Application maintenance and development · CI/CD, containers and deployment'),
    ],
    skills: [development, quality, cloud, systems],
  },
  cloud: {
    focus: t('Infrastructure cloud · Automatisation · CI/CD', 'Cloud infrastructure · Automation · CI/CD'),
    pitch: t(
      'J’automatise la création et la configuration de machines virtuelles, puis le déploiement de services conteneurisés. Mes projets sur OpenStack et Kubernetes portent sur le stockage persistant et la reprise des écritures après une panne.',
      'I automate virtual machine provisioning and configuration, then deploy containerised services. My OpenStack and Kubernetes projects focus on persistent storage and restoring database writes after an outage.',
    ),
    example: t('Sur OpenStack, j’ai déployé un cluster Kubernetes à trois nœuds avec OpenTofu et Ansible.', 'I deployed a three-node Kubernetes cluster on OpenStack with OpenTofu and Ansible.'),
    missions: [
      t('Création de machines virtuelles · Configuration Linux avec Ansible · Déploiement sur Kubernetes', 'Virtual machine provisioning · Linux configuration with Ansible · Kubernetes deployments'),
      t('Intégration et livraison continues · Stockage persistant · Réplication de bases de données', 'Continuous integration and delivery · Persistent storage · Database replication'),
    ],
    skills: [
      infrastructure,
      [
        t('Automatisation et livraison', 'Automation and delivery'),
        'Git, GitHub Actions, CI/CD',
        'Docker Compose, Node.js, Vite',
        'kubeadm, kubectl, StatefulSet',
        t('Scripts Python et Bash', 'Python and Bash scripting'),
      ],
      databases, systems,
    ],
  },
  reseaux: {
    focus: t('Services réseau · Linux · Virtualisation', 'Network services · Linux · Virtualisation'),
    pitch: t(
      'Je développe des services réseau en C et en Java et je configure des environnements Linux. Mes projets portent sur les échanges TCP entre plusieurs clients, la répartition des connexions et le maintien des accès pendant une opération de maintenance.',
      'I build network services in C and Java and configure Linux environments. My projects cover TCP communication between concurrent clients, load balancing and keeping services accessible during maintenance.',
    ),
    example: t('J’ai notamment comparé deux approches de synchronisation dans une messagerie TCP en C et en Java.', 'I compared two approaches to synchronisation in TCP messaging servers written in C and Java.'),
    missions: [
      t('Développement de services TCP · Configuration de serveurs Linux · Diagnostic des connexions', 'TCP service development · Linux server configuration · Connection troubleshooting'),
      t('Virtualisation et automatisation · Répartition de charge · Tests de continuité de service', 'Virtualisation and automation · Load balancing · Service continuity tests'),
    ],
    skills: [networking, lowLevel, databases, cloud],
  },
  cybersecurity: {
    focus: t('Sécurité des applications · Systèmes · Réseaux', 'Application security · Systems · Networks'),
    pitch: t(
      'J’intègre le contrôle des accès aux applications web et je vérifie le partage des données entre utilisateurs. Mes travaux sur les systèmes portent sur l’isolation mémoire des processus et la disponibilité des services en cas de panne.',
      'I implement access controls in web applications and check how users share data. My systems work covers memory isolation between processes and keeping services available during outages.',
    ),
    example: t('J’ai étudié l’isolation mémoire dans un noyau x86 et développé un partage de documents révocable.', 'I studied memory isolation in an x86 kernel and implemented revocable document sharing.'),
    missions: [
      t('Gestion des autorisations · Protection des documents · Vérification des droits d’accès', 'Permission management · Document protection · Access control checks'),
      t('Isolation des processus · Tests de résilience des services · Documentation technique', 'Process isolation · Service resilience testing · Technical documentation'),
    ],
    skills: [
      lowLevel,
      [
        t('Sécurité applicative', 'Application security'),
        t('Contrôle des accès et des rôles', 'Role-based access control'),
        t('Consentement et révocation', 'Consent and revocation'),
        t('Protection des données privées', 'Private data protection'),
        'TypeScript, NestJS, PostgreSQL',
      ],
      [
        t('Réseaux et services', 'Networks and services'),
        'TCP/IP, sockets, C, Java',
        'HAProxy, MySQL',
        t('Réplication et reprise de service', 'Replication and service recovery'),
      ],
      cloud,
    ],
  },
  data: {
    focus: t('Analyse de données · Modélisation · Visualisation', 'Data analysis · Modelling · Visualisation'),
    pitch: t(
      'Je développe des outils qui transforment des données brutes en résultats lisibles. Je prépare les jeux de données, compare les modèles et présente leurs limites dans des tableaux de bord ou des applications web reliées à une API Python.',
      'I build tools that turn raw data into readable results. I prepare datasets, compare models and communicate their limitations through dashboards and web applications connected to a Python API.',
    ),
    example: t('J’ai appliqué ces méthodes à l’analyse de sentiments, à la classification d’images et aux séries temporelles.', 'I have applied these methods to sentiment analysis, image classification and time series.'),
    missions: [
      t('Préparation et analyse de données · Automatisation Python · Classification de textes et d’images', 'Data preparation and analysis · Python automation · Text and image classification'),
      t('Comparaison de modèles · Validation hors échantillon · Tableaux de bord et API', 'Model comparison · Out-of-sample validation · Dashboards and APIs'),
    ],
    skills: [
      [
        t('Analyse de données', 'Data analysis'),
        'Python, pandas, Jupyter',
        'SQL, PostgreSQL, CSV',
        t('Prétraitement de textes', 'Text preprocessing'),
        t('Séries temporelles, MQL5', 'Time series, MQL5'),
      ],
      [
        t('Apprentissage automatique', 'Machine learning'),
        'PyTorch, CNN, CIFAR-10',
        'NLP, k-NN, Naive Bayes',
        t('Évaluation de modèles', 'Model evaluation'),
        t('Tests hors échantillon', 'Out-of-sample testing'),
      ],
      [
        t('Visualisation et API', 'Visualisation and APIs'),
        'React, TypeScript, FastAPI',
        t('Tableaux de bord interactifs', 'Interactive dashboards'),
        t('Traitement par lots, export CSV', 'Batch processing, CSV export'),
      ],
      cloud,
    ],
  },
}

export const profile = profiles[domainKey]
export const subtitle = [contract.name, freelance ? profile.focus : contract.dates].join(' · ')
export const summary = freelance ? profile.pitch : [
  t('Je prépare un master Informatique, parcours Cloud et Cybersécurité, à l’Université de Lille.', 'I am pursuing a master’s in computer science at the University of Lille, specialising in cloud and cybersecurity.'),
  intro,
  profile.example,
].join(' ')
export const missionTitle = freelance ? t('Interventions proposées', 'Services offered') : t('Missions recherchées', 'Areas of interest')

// Short versions for the printed columns. Names, links and selection come from the portfolio.
export const projectCopy = {
  'elite-car': {
    type: t('Plateforme de réservation automobile', 'Car rental platform'),
    description: t(
      'Catalogue, comptes clients et administration. Gestion des disponibilités, prévention des réservations simultanées et protection des justificatifs.',
      'Vehicle catalogue, customer accounts and administration. Availability checks prevent double bookings and restrict access to private documents.',
    ),
    stack: 'React · Express · MongoDB',
    note: t('Paiement et envoi d’e-mails à connecter.', 'Payment and email integrations pending.'),
  },
  reeme: {
    description: t(
      'Configurateur 3D, bibliothèque de médias et transferts avec reprise et contrôle d’intégrité. Contributions familiales avec droits différenciés.',
      '3D configurator, media library and resumable uploads with integrity checks. Family members can contribute without viewing the whole library.',
    ),
    stack: 'TypeScript · Three.js · PWA',
    note: t('Prototype logiciel avec simulateur de lecteur.', 'Software prototype with a simulated player.'),
  },
  heal: {
    description: t(
      'Espaces patient et médecin, documents et rendez-vous. Le patient choisit les documents partagés et peut révoquer les accès.',
      'Patient and clinician workspaces for records and appointments. Patients choose which documents to share and can revoke access.',
    ),
    stack: 'Next.js · NestJS/Fastify · PostgreSQL',
    note: t('Preuve de concept en cours, présentée avec des données fictives.', 'Proof of concept in development using fictional data.'),
  },
  oce: {
    description: t(
      'Tableaux de bord, stratégies Python et backtests. Architecture MVVM et API pour séparer l’acquisition des données, les calculs et les vues.',
      'Dashboards, Python strategies and backtesting. An MVVM architecture and an API separate data acquisition, calculations and presentation.',
    ),
    note: t('Projet de recherche et de simulation.', 'Research and simulation project.'),
  },
  association: {
    type: t('Suivi de questionnaire en direct', 'Live questionnaire dashboard'),
    description: t(
      'Mesure du temps de réponse au clavier. Le tableau de bord affiche en direct le nombre de participants et la répartition des réponses par catégorie.',
      'The app measures keyboard response times and updates a live dashboard with participant counts and a breakdown of answers by category.',
    ),
    note: t('Prototype avec tests des contrôleurs de gestion des mots.', 'Prototype with tests for word management controllers.'),
  },
  'eclipse-collections': {
    description: t(
      'Mutualisation du code de création de deux variantes de Multimap. Tests sur les doublons et le comptage des valeurs distinctes dans un multiensemble.',
      'Extracted shared creation logic for two Multimap implementations. Added tests for copying duplicates and counting distinct elements in a bag.',
    ),
    note: t('Modifications et tests consultables dans mon dépôt GitHub.', 'Changes and tests available in my GitHub repository.'),
  },
  kubernetes: {
    description: t(
      'Déploiement sur trois nœuds avec volumes persistants. Après l’arrêt du primaire, promotion d’un réplica et redirection du service d’écriture.',
      'Provisioned a three-node cluster with persistent storage. After stopping the primary, promoted a replica and redirected the write service.',
    ),
    note: t('Reprise vérifiée par une écriture et une relecture après bascule.', 'Verified writes and reads after manual failover.'),
  },
  opentofu: {
    description: t(
      'Création de deux machines virtuelles à partir d’une configuration déclarative. Suppression volontaire d’une instance pour tester sa reconstruction.',
      'Provisioned two virtual machines from a declarative configuration. Deleted one instance to test recovery from configuration drift.',
    ),
    note: t('Seule la machine manquante a été recréée.', 'Only the missing machine was recreated.'),
  },
  ansible: {
    description: t(
      'Configuration d’un serveur principal, d’un réplica, d’un proxy et d’un client. Test de connexion et restauration d’un fichier MySQL supprimé.',
      'Configured a primary, a replica, a proxy and a client. Tested the connection and restored a deleted MySQL configuration file.',
    ),
    note: t('Quatre hôtes joignables et aucune tâche en échec.', 'All four hosts reachable with no failed tasks.'),
  },
  pipeline: {
    description: t(
      'Compilation du site à chaque mise à jour de la branche principale. Un second traitement publie les fichiers générés sur GitHub Pages.',
      'Built the site on every update to the main branch. A separate job publishes the resulting files to GitHub Pages.',
    ),
    stack: 'GitHub Actions · Node.js · Vite · GitHub Pages',
    note: t('Chaîne de déploiement utilisée pour ce portfolio.', 'Deployment workflow used for this portfolio.'),
  },
  chat: {
    description: t(
      'Diffusion de messages entre plusieurs clients TCP. Un mutex protège les envois en C. En Java, chaque connexion dispose de son propre thread.',
      'Built two servers to relay messages between TCP clients. A mutex protects broadcasts in C, while Java uses a dedicated thread per connection.',
    ),
    note: t('Échanges vérifiés entre deux clients Java en local.', 'Message exchange verified between two local Java clients.'),
  },
  kernel: {
    description: t(
      'Démarrage avec GRUB, création de processus et gestion de la mémoire. Vérification de l’isolation des écritures après un appel à fork.',
      'Booted a kernel with GRUB and worked on processes and memory management. Checked that child writes stayed isolated after fork.',
    ),
    note: t('Projet universitaire réalisé à partir d’un squelette de noyau.', 'Course project built on a starter kernel.'),
  },
  'tweet-sentiment': {
    type: t('Analyse de sentiments', 'Sentiment analysis'),
    description: t(
      'Classification de textes et de fichiers CSV en trois catégories. Comparaison des modèles k-NN et Naive Bayes, visualisation et export des prédictions.',
      'Classified texts and CSV files into three sentiment classes. Compared k-NN and Naive Bayes and built views for exploring and exporting predictions.',
    ),
    note: t('Résultats liés aux jeux de données et aux paramètres choisis.', 'Results depend on the dataset and parameter choices.'),
  },
  trix: {
    type: t('Robot de trading modulaire pour MetaTrader 5', 'Modular trading robot for MetaTrader 5'),
    description: t(
      'Comparaison de onze variantes de stratégie. Paramètres ajustés sur 2023 et 2024, puis testés sur les données de 2025, hors échantillon.',
      'Compared eleven strategy variants. Tuned parameters using 2023 and 2024 data, then tested them on held-out data from 2025.',
    ),
    note: t('Simulations historiques avec une validation sur 16 actifs.', 'Historical simulations with validation across 16 assets.'),
  },
  cnn: {
    description: t(
      'Entraînement d’un réseau convolutif avec l’optimiseur Adam. Comparaison des erreurs sur un même lot d’images avant et après entraînement.',
      'Trained a convolutional network with the Adam optimiser. Compared errors on the same batch of images before and after training.',
    ),
    note: t('Expérimentation documentée dans un notebook Jupyter.', 'Experiment documented in a Jupyter notebook.'),
  },
  minikube: {
    description: t(
      'Installation automatisée avec Ansible et import du catalogue Netflix dans PostgreSQL. Accès depuis la machine hôte via un service NodePort.',
      'Automated setup with Ansible and imported a Netflix catalogue dataset into PostgreSQL. Exposed the database to the host through NodePort.',
    ),
    note: t('Vérification des 11 868 lignes depuis l’hôte.', 'Verified all 11,868 rows from the host.'),
  },
}
