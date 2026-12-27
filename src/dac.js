import { github, t } from './profiles'

function capture(file, label, caption) {
  return { src: `${import.meta.env.BASE_URL}image/webp/dac-${file}.webp`, label, caption }
}

export const dacProjects = [
  {
    id: 'kubernetes',
    name: 'Kubernetes',
    type: t('Cluster OpenStack et bascule PostgreSQL', 'OpenStack cluster and PostgreSQL failover'),
    summary: t(
      'J’ai déployé un cluster à trois nœuds sur OpenStack. Pour tester la reprise des écritures, j’ai arrêté le serveur PostgreSQL principal et promu l’un des deux réplicas.',
      'I deployed a three-node cluster on OpenStack. To test write recovery, I stopped the PostgreSQL primary and promoted one of two replicas.',
    ),
    challenge: t(
      'J’ai redirigé le service d’écriture vers le réplica promu, puis vérifié que la nouvelle ligne était lisible via le service de lecture.',
      'I redirected the write service to the promoted replica and verified that the new row was visible through the read service.',
    ),
    flows: [
      ['OpenTofu', 'Ansible · kubeadm', t('3 nœuds', '3 nodes')],
      ['postgres-rw', 'PostgreSQL', t('2 réplicas WAL', '2 WAL replicas')],
    ],
    note: t(
      'Les StatefulSets utilisent des volumes persistants. La bascule est déclenchée manuellement par un script qui change la cible du service postgres-rw. Le client garde la même adresse.',
      'StatefulSets use persistent volumes. A manually triggered script switches the target of postgres-rw so clients keep the same address.',
    ),
    tags: ['Kubernetes', 'PostgreSQL', 'StatefulSet', 'PV/PVC'],
    source: github + '/DAC/blob/main/TP8/Q2/failover.sh',
    sourceLabel: t('Script de bascule sur GitHub', 'Failover script on GitHub'),
    slides: [
      capture('k8s-nginx', t('Répartition des pods', 'Pod placement'), t(
        'Le ReplicaSet affecte cinq pods Nginx aux deux nœuds de calcul. Deux sont sur le premier, trois sur le second.',
        'The ReplicaSet schedules five Nginx pods across the two workers, two on the first and three on the second.',
      )),
      capture('k8s-postgres', t('Services PostgreSQL', 'PostgreSQL services'), t(
        'Les trois pods PostgreSQL sont en cours d’exécution. Le service postgres-rw cible le primaire et postgres-ro les deux réplicas.',
        'All three PostgreSQL pods are running. The postgres-rw service targets the primary and postgres-ro targets the two replicas.',
      )),
      capture('k8s-readonly', t('Lecture seule', 'Read-only access'), t(
        'Le réplica lit la ligne ajoutée sur le primaire et refuse une tentative d’écriture directe.',
        'The replica reads the row inserted on the primary and rejects a direct write attempt.',
      )),
      capture('k8s-drain', t('Maintenance d’un nœud', 'Node maintenance'), t(
        'Pendant le drainage du second nœud, un réplica continue à servir les lectures. Les deux adresses réapparaissent après sa remise en service.',
        'One replica continues to serve reads while the second worker is drained. Both endpoints return after the worker rejoins.',
      )),
      capture('k8s-promote', t('Bascule manuelle', 'Manual failover'), t(
        'Le script arrête le primaire et lance la promotion du premier réplica. PostgreSQL confirme la promotion.',
        'The script stops the primary and promotes the first replica. PostgreSQL confirms the promotion.',
      )),
      capture('k8s-recovery', t('Vérification des rôles', 'Role check'), t(
        'La fonction pg_is_in_recovery confirme que le premier réplica a quitté le mode récupération. Le second y reste.',
        'The pg_is_in_recovery function confirms the first replica has left recovery mode while the second remains in recovery.',
      )),
      capture('k8s-write', t('Reprise des écritures', 'Writes restored'), t(
        'Après la bascule, l’insertion via postgres-rw réussit. La requête sur postgres-ro retrouve la ligne « after-failover » et les lignes précédentes.',
        'After failover, the insert through postgres-rw succeeds. A query through postgres-ro returns the “after-failover” row and earlier rows.',
      )),
    ],
  },
  {
    id: 'ansible',
    name: 'Ansible & MySQL',
    type: t('Réplication et accès via HAProxy', 'Replication and access through HAProxy'),
    summary: t(
      'J’ai réparti la configuration entre quatre rôles Ansible pour le serveur MySQL principal, son réplica, le proxy HAProxy et le client.',
      'I split the configuration into four Ansible roles for the MySQL primary, its replica, the HAProxy proxy and the client.',
    ),
    challenge: t(
      'Après avoir supprimé un fichier de configuration MySQL, j’ai relancé le playbook et vérifié que le fichier avait été restauré.',
      'I removed a MySQL configuration file, ran the playbook again and verified that the file had been restored.',
    ),
    tags: ['Ansible', 'MySQL', 'HAProxy', 'Linux'],
    flows: [['Client', 'HAProxy', 'MySQL']],
    source: github + '/DAC/blob/main/TP4/ansible/site.yml',
    sourceLabel: t('Playbook sur GitHub', 'Playbook on GitHub'),
    slides: [
      capture('ansible-playbook', t('Exécution du playbook', 'Playbook run'), t(
        'Le récapitulatif Ansible indique quatre hôtes joignables et aucune tâche en échec, y compris le test de connexion via le proxy.',
        'The Ansible recap shows four reachable hosts and no failed tasks, including the proxy connection test.',
      )),
      capture('ansible-restore', t('Restauration', 'Restoration'), t(
        'Le fichier mysqld.cnf est à nouveau présent après sa suppression et la réapplication de la configuration.',
        'The mysqld.cnf file is present again after deletion and configuration reapplication.',
      )),
    ],
  },
  {
    id: 'opentofu',
    name: 'OpenTofu',
    type: t('Machines virtuelles sur OpenStack', 'OpenStack virtual machines'),
    summary: t(
      'J’ai décrit deux machines virtuelles dans une configuration OpenTofu, puis supprimé l’une d’elles dans OpenStack pour tester la correction d’un écart avec l’état attendu.',
      'I defined two virtual machines in OpenTofu, then deleted one in OpenStack to test recovery from configuration drift.',
    ),
    challenge: t(
      'J’ai vérifié qu’OpenTofu recréait uniquement la machine manquante sans modifier ni détruire l’autre instance.',
      'I verified that OpenTofu recreated only the missing machine without changing or destroying the other instance.',
    ),
    tags: ['OpenTofu', 'OpenStack', 'Docker'],
    flows: [['OpenTofu', 'OpenStack', t('2 machines virtuelles', '2 virtual machines')]],
    source: github + '/DAC/blob/main/TP5/README.md',
    sourceLabel: t('Compte rendu sur GitHub', 'Lab report on GitHub'),
    slides: [
      capture('opentofu-create', t('Création des instances', 'Instance creation'), t(
        'La première exécution crée deux instances et affiche leurs adresses réseau.',
        'The first run creates two instances and returns their network addresses.',
      )),
      capture('opentofu-recreate', t('Recréation ciblée', 'Targeted recovery'), t(
        'Après la suppression, OpenTofu ajoute une seule ressource. Aucune autre ressource n’est modifiée ou détruite.',
        'After deletion, OpenTofu adds one resource. No other resource is changed or destroyed.',
      )),
    ],
  },
  {
    id: 'minikube',
    name: 'Minikube',
    type: t('Import de données dans PostgreSQL', 'PostgreSQL data import'),
    summary: t(
      'J’ai automatisé l’installation de Minikube avec Ansible, puis déployé PostgreSQL pour charger un jeu de données sur le catalogue Netflix.',
      'I automated Minikube setup with Ansible and deployed PostgreSQL to load a Netflix catalogue dataset.',
    ),
    challenge: t(
      'J’ai exposé PostgreSQL via un service NodePort et vérifié depuis l’hôte que la table contenait 11 868 lignes.',
      'I exposed PostgreSQL through a NodePort service and verified from the host that the table contained 11,868 rows.',
    ),
    tags: ['Minikube', 'PostgreSQL', 'SQL', 'NodePort'],
    flows: [[t('Hôte', 'Host'), 'NodePort', 'PostgreSQL']],
    source: github + '/DAC/blob/main/TP6/Q4.yml',
    sourceLabel: t('Manifeste du service sur GitHub', 'Service manifest on GitHub'),
    slides: [
      capture('minikube-import', t('Import SQL', 'SQL import'), t(
        'Les insertions par lots se terminent par un comptage de 11 868 lignes.',
        'The batch inserts finish with a count of 11,868 rows.',
      )),
      capture('minikube-count', t('Accès depuis l’hôte', 'Host access'), t(
        'La requête via l’adresse de Minikube renvoie le même nombre de lignes.',
        'A query through the Minikube address returns the same row count.',
      )),
    ],
  },
].map(project => ({ ...project, category: 'Infrastructure' }))
