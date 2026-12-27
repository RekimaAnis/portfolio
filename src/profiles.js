const params = new URLSearchParams(location.search)
export const english = params.get('lang') === 'en'
export const t = (fr, en) => english ? en : fr

export const contracts = {
  freelance: {
    name: 'Freelance',
    dates: 'Lille, France',
    heading: t('Missions freelance', 'Freelance work'),
    intro: t('J’accompagne les équipes qui souhaitent', 'I help teams'),
    action: t('Discuter d’une mission', 'Discuss a project'),
    contact: t('Quel problème souhaitez-vous résoudre ? Décrivez votre outil actuel, vos contraintes et le résultat attendu.', 'Tell me about your current tools, constraints and the outcome you need.'),
  },
  alternance: {
    name: t('Alternance', 'Work-study'),
    dates: t('À partir de septembre 2027', 'From September 2027'),
    heading: t('Recherche d’alternance', 'Seeking a work-study position'),
    intro: t('Je cherche une alternance pour', 'I am looking for a work-study position to'),
    action: t('Proposer une alternance', 'Discuss a work-study position'),
    contact: t('Parlons des missions de votre équipe et du rythme d’alternance envisageable pendant mon master.', 'Let’s discuss your team’s work and how to combine it with my master’s programme.'),
  },
  stage: {
    name: t('Stage', 'Internship'),
    dates: t('Début avril à fin août 2027 · Dates flexibles', 'Early April to late August 2027 · Flexible dates'),
    heading: t('Recherche de stage', 'Seeking an internship'),
    intro: t('Je cherche un stage pour', 'I am looking for an internship to'),
    action: t('Proposer un stage', 'Discuss an internship'),
    contact: t('Quels sujets proposez-vous à votre stagiaire ? Échangeons sur les missions, les dates et la durée du stage.', 'Tell me about the assignment, start date and length of the internship.'),
  },
}

const contractKey = Object.hasOwn(contracts, params.get('contrat')) ? params.get('contrat') : 'stage'
const freelance = contractKey === 'freelance'

export const domains = {
  software: {
    background: t('Je modélise les besoins avec UML et je structure mes applications en couches pour pouvoir tester les règles métier indépendamment de l’interface.', 'I model requirements with UML and separate application layers so business rules can be tested independently of the interface.'),
    name: t('Ingénierie logicielle', 'Software engineering'),
    goal: t('développer des applications métier, de la conception des API à l’interface utilisateur.', 'build business applications, from API design to user interfaces.'),
    projects: freelance
      ? ['elite-car', 'reeme', 'association', 'heal']
      : ['reeme', 'eclipse-collections', 'oce', 'heal'],
    skills: ['TypeScript · React · Next.js', 'Python · FastAPI · NestJS', freelance ? 'MongoDB · Socket.IO' : 'Java · JUnit 5 · PostgreSQL'],
  },
  cloud: {
    background: t('En master, j’ai utilisé OpenTofu pour créer des machines virtuelles sur OpenStack et Ansible pour y installer Kubernetes.', 'During my master’s programme I used OpenTofu to provision OpenStack virtual machines and Ansible to install Kubernetes.'),
    name: 'Cloud & DevOps',
    goal: t('automatiser les déploiements, isoler les environnements et assurer la persistance des données.', 'automate deployments, isolate environments and manage persistent storage.'),
    projects: ['kubernetes', 'opentofu', 'ansible', 'pipeline'],
    skills: ['Kubernetes · Docker · Linux', 'OpenStack · OpenTofu · Ansible', 'GitHub Actions · CI/CD'],
  },
  reseaux: {
    background: t('Je complète la programmation de sockets en C par la simulation de réseaux locaux avec Cisco Packet Tracer et la virtualisation sous Linux.', 'I complement C socket programming with local network simulation using Cisco Packet Tracer and virtualisation on Linux.'),
    name: t('Systèmes & réseaux', 'Systems & networks'),
    goal: t('développer des services réseau, gérer les connexions simultanées et diagnostiquer les échanges entre systèmes.', 'build network services, handle concurrent connections and diagnose communication issues.'),
    projects: ['chat', 'ansible', 'kubernetes', 'kernel'],
    skills: ['C · Java · Sockets · TCP/IP', 'Linux · QEMU · x86', 'HAProxy · Kubernetes'],
  },
  cybersecurity: {
    background: t('J’étudie la sécurité à deux niveaux, avec l’analyse binaire sous Ghidra et Pwndbg et la gestion des autorisations dans les applications web.', 'I study security through binary analysis with Ghidra and Pwndbg and permission management in web applications.'),
    name: t('Cybersécurité', 'Cybersecurity'),
    goal: t('sécuriser les accès aux données et travailler sur l’isolation des processus et des services.', 'secure data access and work on process and service isolation.'),
    projects: ['kernel', 'heal', 'kubernetes', 'chat'],
    skills: [t('Isolation mémoire · C · QEMU', 'Memory isolation · C · QEMU'), t('Autorisations · Consentement', 'Permissions · Consent'), 'Linux · TCP/IP · Kubernetes'],
  },
  data: {
    background: t('Je travaille sur la préparation des données, la comparaison des modèles et la visualisation des résultats, du notebook Jupyter à l’interface web.', 'I work on data preparation, model comparison and visualisation, from Jupyter notebooks to web interfaces.'),
    name: t('Données & IA', 'Data & AI'),
    goal: t('construire des chaînes de traitement de données, comparer des modèles et rendre leurs résultats lisibles.', 'build data pipelines, compare models and make results easy to interpret.'),
    projects: ['tweet-sentiment', 'trix', 'cnn', freelance ? 'minikube' : 'oce'],
    skills: ['Python · FastAPI · SQL', 'NLP · k-NN · Naive Bayes', 'PyTorch · CNN · Jupyter'],
  },
}

export const domainKey = Object.hasOwn(domains, params.get('profil')) ? params.get('profil') : 'software'
export const contract = contracts[contractKey]
export const domain = domains[domainKey]
export const intro = contract.intro + ' ' + domain.goal
export const title = [contract.name, domain.name, 'Anis Rekima'].join(' | ')
export const profileUrl = (mode = contractKey, field = domainKey, en = english) =>
  `?contrat=${mode}&profil=${field}${en ? '&lang=en' : ''}`
export const cvName = `Anis-Rekima-${contractKey}-${domainKey}${english ? '-en' : ''}.pdf`
export const github = 'https://github.com/RekimaAnis'
export const linkedin = 'https://www.linkedin.com/in/anis-rekima-831099263/'
export const email = 'anisrekima8@gmail.com'
export const mailto = 'mailto:' + email + '?subject=' + encodeURIComponent(contract.name + ' — ' + domain.name)
