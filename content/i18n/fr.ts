/**
 * French texts of the site: a machine-assisted translation of content/projects.ts and of the page texts in
 * content/i18n/en.ts. Every page in this language says so in a visible note (ui['translation.note']).
 * Project names, product names, code, commands and every number are kept as in the English; test/i18n.test.ts
 * compares the keys, the {placeholders} and the digits with the English.
 * Texts shown inside the projects' own apps (button labels, puzzle titles) may stay in English on purpose.
 *
 * Use: `ui` holds the page texts with {placeholders}; `localize(project)` returns a project with its texts in
 * this language; anything missing stays in English.
 */
import type { Project } from '../projects';

export const STATUS = 'machine-assisted translation' as const;
export const LANG = 'fr' as const;

export const ui = {
  "meta.title": "Found Skills : un projet par compétence",
  "meta.titleTemplate": "%s · Found Skills",
  "meta.description": "{count} projets terminés, chacun construit pour apprendre et montrer une compétence : jeux, outils et backends à essayer dans le navigateur.",
  "nav.skip": "Aller au contenu",
  "nav.projects": "Projets",
  "nav.github": "GitHub",
  "nav.language": "Langue",
  "foot.finished": "{count} des {planned} projets prévus sont terminés. Chacun a été vu en fonctionnement avant d’être listé ici.",
  "foot.builtWith": "Construit avec Next.js sous forme de simples fichiers.",
  "foot.source": "Code source de ce site",
  "home.eyebrow": "Lukas Brkovic Leighton · Un projet par compétence",
  "home.title": "Une compétence est plus facile à croire quand on peut jouer avec.",
  "home.lead": "Une liste de {planned} compétences demandées dans les offres d’emploi, et un projet pour chacune : petit, terminé, et utile ou amusant. {count} sont terminés. {live} d’entre eux fonctionnent directement ici, dans le navigateur.",
  "grid.heading": "Projets",
  "grid.all": "Tous",
  "grid.filterGroup": "Filtrer les projets",
  "grid.onlyLive": "Seulement ce qui fonctionne dans le navigateur",
  "grid.countAll": "Tous les {count} projets",
  "grid.countSome": "{shown} projets sur {count}",
  "grid.none": "Aucun projet ne correspond aux deux filtres. Retirez-en un.",
  "kind.game": "Jeux",
  "kind.tool": "Outils",
  "kind.library": "Bibliothèques",
  "kind.backend": "Backends",
  "kind.learning": "Apprendre en jouant",
  "card.live": "Fonctionne dans le navigateur",
  "card.recorded": "Une exécution enregistrée à regarder",
  "card.noLive": "Se lance avec une seule commande",
  "project.eyebrow": "Compétence {row} du plan : {skill}",
  "project.eyebrowExtra": "Au-delà du plan : {skill}",
  "project.readCode": "Lire le code",
  "project.what": "Ce que c’est",
  "project.noAddress": "Pas d’adresse publique.",
  "project.checked": "Comment il a été vérifié",
  "project.stack": "Construit avec",
  "project.pictures": "Images",
  "project.otherProjects": "Autres projets",
  "project.before": "Précédent",
  "project.next": "Suivant",
  "project.backTo": "Retour à",
  "project.allProjects": "tous les projets",
  "demo.title": "Essayez-le ici",
  "demo.stop": "L’arrêter",
  "demo.start": "Lancer {name} sur cette page",
  "demo.loadsFrom": "Il se charge depuis",
  "demo.iframeTitle": "{name}, en fonctionnement",
  "notFound.title": "Il n’y a pas de page à cette adresse.",
  "notFound.lead": "Le projet a peut-être été renommé.",
  "notFound.link": "Tous les projets sont listés sur la page d’accueil.",
  "translation.note": "Traduction assistée par machine."
} as const;

type Texts = {
  skill: string;
  tagline: string;
  summary: string[];
  checks: string[];
  noLive?: string;
  liveLabel?: string;
  shots?: Record<string, string>;
};

export const texts: Record<string, Texts> = {
  "one-query-world": {
    "skill": "PostgreSQL",
    "tagline": "Un roguelike dont toute la logique est en SQL.",
    "summary": [
      "Le client lit une touche, envoie une requête et affiche la réponse. Tout le reste se passe dans PostgreSQL : la grotte est générée, les monstres trouvent leur chemin avec une requête récursive, le champ de vision est calculé, l’écran est dessiné, la sécurité au niveau des lignes tient les autres joueurs à l’écart, et LISTEN/NOTIFY prévient ceux qui regardent.",
      "Sa construction a fait apparaître quatre bugs de base de données qui méritent d’être racontés, dont un plan de requête qui ne se terminait jamais et des dés qui dépendaient des identifiants séquentiels."
    ],
    "checks": [
      "Un bot joue six grottes entières à travers les trois fonctions du joueur et en gagne cinq.",
      "29 tests sur un vrai PostgreSQL 17, aussi dans GitHub Actions."
    ],
    "liveLabel": "Jouer dans le navigateur",
    "shots": {
      "one-query-world-1": "Le bot est sorti de la grotte 1 dans le navigateur : PostgreSQL 17.5 dans l’onglet, profondeur 3/3, 17 monstres tués, tour 238.",
      "one-query-world-2": "8 façons de tricher envoyées en tant que joueuse ana, chacune refusée par la base avec permission denied."
    }
  },
  "arcade-in-a-box": {
    "skill": "Docker",
    "tagline": "Cinq jeux, huit conteneurs, une commande. La plus petite image gagne.",
    "summary": [
      "Chaque jeu vit dans son propre conteneur, construit d’une façon différente : un serveur web maison en C (image de 92 kB), Rust, Go, nginx et Python (176 MB). Un lobby est la seule porte d’entrée ; un service de scores garde les meilleurs scores sur un volume ; un conteneur qui ne s’exécute qu’une fois mesure le tableau des tailles d’image.",
      "Chaque conteneur a un système de fichiers en lecture seule, aucune capability Linux et aucun utilisateur root, et les jeux sont sur un réseau sans sortie. La page ici est une copie statique du même lobby et des mêmes jeux."
    ],
    "checks": [
      "39 vérifications : Docker est interrogé sur chaque conteneur, chaque jeu est joué jusqu’au bout dans Chrome, les scores survivent à un arrêt et un redémarrage.",
      "Les sept conteneurs s’arrêtent en environ 1 seconde ; un conteneur de jeu ne peut ni joindre Internet ni écrire ses fichiers.",
      "Le même passage réussit sur le runner Linux de GitHub. A11y Sheriff : 0 problème."
    ],
    "liveLabel": "Jouer à la copie statique",
    "shots": {
      "arcade-in-a-box-1": "Le lobby : cinq jeux avec l’état de santé de leurs conteneurs, le tableau des tailles d’image et les meilleurs scores.",
      "arcade-in-a-box-2": "Le taquin joué dans le lobby, son score enregistré par le conteneur de scores."
    }
  },
  "podpets": {
    "skill": "Kubernetes",
    "tagline": "Un animal virtuel qui est un pod Kubernetes. Son estomac est la limite de mémoire.",
    "summary": [
      "Une ressource personnalisée appelée Pet décrit l’animal, et un opérateur maison s’en occupe. Chaque seconde, l’animal utilise plus de mémoire : c’est sa faim. Nourrissez-le et la mémoire est libérée. Oubliez de le nourrir et le noyau l’arrête parce qu’il utilise trop de mémoire, et l’animal s’évanouit. Supprimez son pod et il s’évanouit aussi, puis se réveille dans un nouveau pod après un court repos.",
      "kubectl get pets affiche l’espèce, l’humeur, la faim et le nombre d’évanouissements, et les événements racontent l’histoire : Born, Awake, Fed, Fainted, Revived."
    ],
    "checks": [
      "13 vérifications sur 13 sur un vrai cluster k3s (v1.31.4) dans Docker sur l’ordinateur portable : un pod éveillé 1,5 s après le Pet, nourri en 0,2 s, affamé par le noyau en 5,6 s.",
      "Le lancer ici a révélé une image sans le module json qui faisait planter l’opérateur ; corrigé."
    ],
    "liveLabel": "Voir le dernier passage",
    "shots": {
      "podpets-1": "Le dernier passage : quatre durées, kubectl get pets avec un capybara éveillé et un hamster évanoui, les 13 vérifications et le journal de l’opérateur."
    }
  },
  "boss-bars": {
    "skill": "Observabilité",
    "tagline": "Des services en marche devenus boss de raid, avec barres de vie tirées de leurs traces.",
    "summary": [
      "Quatre services envoient des spans OpenTelemetry. Un collecteur les compte, des règles Prometheus transforment les comptes en santé toutes les deux secondes et déclenchent des alertes, Alertmanager les signale au tableau, et Grafana trace les mêmes chiffres. Trois boutons par boss le cassent pour de vrai : lenteur, erreurs, mise à terre.",
      "Le tableau désigne la source du problème et ses victimes : avec oracle à terre, gate souffre de forge et forge d’oracle. Un boss que plus personne n’atteint est affiché comme silencieux, pas accusé. La page publiée rejoue un enregistrement d’un vrai passage."
    ],
    "checks": [
      "31 vérifications sur l’ordinateur portable et sur le runner GitHub Actions : la pile démarre, Chrome frappe deux boss, puis on attend les barres, les verdicts, les alertes et la guérison.",
      "9 tests de la logique des verdicts ; Prometheus indique que les 9 règles sont saines ; les cinq panneaux Grafana ont des données.",
      "Les traces sont comptées, pas stockées : aucun appel ne peut être ouvert individuellement. A11y Sheriff : 0 problème."
    ],
    "liveLabel": "Regarder le raid enregistré",
    "shots": {
      "boss-bars-1": "Oracle à terre : oracle est désigné comme la source, forge et gate comme ses victimes, vault va bien.",
      "boss-bars-2": "Le tableau de bord Grafana : santé, appels, échecs et 95e centile dans le temps, avec les alertes marquées."
    }
  },
  "dungeonmaster-mcp": {
    "skill": "Serveurs MCP",
    "tagline": "Un monde textuel dont les outils permettent à tout agent d’IA d’en être le maître du jeu.",
    "summary": [
      "Un serveur Model Context Protocol avec 18 outils, 4 ressources et un prompt. L’agent raconte l’histoire ; le serveur garde les faits : qui est où, ce qu’il y a dans le sac, ce qu’ont donné les dés à graine. Un outil qui ne peut pas faire ce qui est demandé répond avec ce qui marcherait à la place.",
      "Un second écran montre aux joueurs la table sans les secrets du maître du jeu."
    ],
    "checks": [
      "58 tests, la plupart sur le serveur lancé comme processus séparé.",
      "Une vraie session d’agent : 17 appels d’outils, aucun refusé. La transcription est dans le dépôt.",
      "L’écran des joueurs ouvert dans Chrome : 6 vérifications."
    ],
    "liveLabel": "Appeler les outils dans le navigateur",
    "shots": {
      "dungeonmaster-mcp-1": "L’écran des joueurs d’une aventure en cours.",
      "dungeonmaster-mcp-2": "Le serveur et le SDK MCP dans le navigateur : la session enregistrée rejouée, 16 réponses sur 16 identiques."
    }
  },
  "terraworld": {
    "skill": "Terraform",
    "tagline": "Un provider Terraform maison bâtit un monde de voxels ; terraform plan montre son diff.",
    "summary": [
      "resource \"world_castle\" place un château de blocs dans un fichier de monde. Montez un mur dans la configuration et terraform plan liste les blocs qu’il ajoute, avec une vue de côté du changement. Supprimez à la main le fichier d’un château et le prochain apply le reconstruit.",
      "Une visionneuse dans le navigateur dessine le monde à partir de l’état : trois châteaux, 1 314 blocs, rotation et zoom."
    ],
    "checks": [
      "23 vérifications sur 23 avec le vrai CLI terraform (v1.14.9) : plan, apply, dérive et destroy, dans Docker sur l’ordinateur portable et dans GitHub Actions.",
      "La visionneuse dans Chrome : 3 châteaux, 1 314 blocs, la rotation et le zoom la redessinent."
    ],
    "liveLabel": "Faire tourner le monde",
    "shots": {
      "terraworld-1": "La visionneuse dessinant trois châteaux de blocs à partir de l’état Terraform."
    }
  },
  "courtroom": {
    "skill": "LangChain et LangGraph",
    "tagline": "Trois agents d’IA font le procès d’un dilemme moral, et vous êtes le jury.",
    "summary": [
      "Un procureur et un avocat de la défense plaident à tour de rôle, un juge maintient l’ordre et instruit le jury, et le graphe LangGraph se met en pause avec interrupt jusqu’à ce que vous rendiez le verdict ; le juge clôt ensuite l’affaire. Le juge coupe aussi tout discours qui dépasse sa limite de mots.",
      "Les agents tournent sur un modèle ouvert gratuit sur votre propre ordinateur via Ollama, sans API payante. La démo publique rejoue des procès scénarisés et le dit."
    ],
    "checks": [
      "Premier passage avec un vrai modèle sur l’ordinateur portable : llama3.2:3b, 3,39 s par discours en médiane, 68 tokens/s ; un procès entier dans Chrome, 6 sur 6.",
      "30 tests et 6 vérifications de page dans Docker et sur GitHub Actions. Le modèle 3B a dépassé la limite de mots dans chaque discours."
    ],
    "liveLabel": "Regarder un procès scénarisé",
    "shots": {
      "courtroom-1": "Un procès écrit par llama3.2:3b : le procureur et la défense plaident l’affaire de la voiture autonome."
    }
  },
  "100k": {
    "skill": "Go",
    "tagline": "Un serveur de lobby en Go qui a tenu 100 000 joueurs WebSocket dans un seul processus.",
    "summary": [
      "Chaque joueur est une connexion WebSocket, placée dans une salle de 8. Le serveur répond aux pings et transmet les lignes de chat aux 7 autres. Le code WebSocket n’utilise que la bibliothèque standard de Go.",
      "Un profil du tas a montré que le serveur HTTP standard gardait 8 KB de tampons par connexion après l’upgrade. Une poignée de main maison a réduit la mémoire à 100 000 joueurs d’environ 1,7 GB à moins de 0,7 GB."
    ],
    "checks": [
      "100 000 joueurs tenus 60 s par un seul processus sur l’ordinateur portable (Docker, 4 CPU) : 0 échec, 664 035 pings sur 664 035 ont reçu une réponse, de 659 à 684 MB, aller-retour p99 de 3,13 ms.",
      "14 vérifications : tests de concurrence, deux passages plus petits, et la page en direct dans Chrome qui rejoint la partie comme joueur et discute."
    ],
    "liveLabel": "Regarder le passage enregistré",
    "shots": {
      "100k-1": "La page de graphiques qui rejoue le passage : les connexions montent jusqu’à 100 000, la mémoire jusqu’à environ 680 MB."
    }
  },
  "chilegraph": {
    "skill": "GraphQL",
    "tagline": "Une seule API GraphQL sur les séismes, la météo et les jours fériés du Chili.",
    "summary": [
      "Trois flux publics derrière un seul schéma. Une seule requête peut demander quels séismes ont eu lieu près d’une ville, quel temps il y fait maintenant et si le jour était férié. Une souscription rejoue les dernières heures puis envoie chaque nouveau séisme une seule fois.",
      "Quinze resolvers météo deviennent une seule requête, un flux en échec ne vide que ses propres champs, et une requête qui pourrait coûter trop cher est refusée avant que quoi que ce soit ne s’exécute. Le moteur tourne dans l’onglet du navigateur et, sans changement, derrière un serveur Node avec des server-sent events."
    ],
    "checks": [
      "15 tests sur des réponses enregistrées depuis les vrais flux, aussi dans un conteneur Node 24.",
      "41 vérifications dans Chrome : dans l’onglet, sur le serveur Node et sur les flux en direct. La page publiée est vérifiée avec le même script.",
      "A11y Sheriff : 0 problème après une correction."
    ],
    "liveLabel": "Interroger le graphe",
    "shots": {
      "chilegraph-1": "Une carte du Chili avec les séismes récents en cercles et quinze villes avec leur température, à côté d’une zone contenant une requête GraphQL.",
      "chilegraph-2": "Le flux en direct sous la carte : deux séismes rejoués listés avec la magnitude, le lieu et la ville la plus proche."
    }
  },
  "zoo-keeper": {
    "skill": "MLOps",
    "tagline": "Un petit modèle réentraîné chaque semaine, avec alarme de dérive, canary et rollbacks.",
    "summary": [
      "Le modèle prédit quels joueurs d’un jeu en ligne reviendront la semaine suivante. Chaque semaine, il évalue les joueurs actifs, compare le canary de la semaine précédente au champion avec un test apparié, vérifie la dérive et se réentraîne. MLflow suit chaque passage et garde le champion et le challenger comme alias du registre.",
      "Sur les 12 semaines simulées, un patch du jeu déclenche l’alarme de dérive en semaine 7, et un bug d’export qui passe le contrôle hors ligne est repéré par son canary et annulé en semaine 11."
    ],
    "checks": [
      "11 vérifications sur 11 sur l’ordinateur portable : 25 passages MLflow, 13 versions, 9 promotions, 2 retours arrière ; le modèle cassé n’a jamais servi.",
      "La répartition du service a envoyé 10,2 % de 3 000 joueurs au canary, 3 000 réponses sur 3 000 conformes au registre."
    ],
    "liveLabel": "Voir les 12 semaines",
    "shots": {
      "zoo-keeper-1": "La précision du champion sur 12 semaines : la chute en semaine 7, les colonnes de l’alarme de dérive et les retours arrière, avec le tableau semaine par semaine."
    }
  },
  "latam-job-report": {
    "skill": "ETL et pipelines de données",
    "tagline": "Des offres d’emploi de 9 pays latino-américains, nettoyées dans DuckDB, un rapport hebdo.",
    "summary": [
      "Extraire, charger, transformer, vérifier, publier : chaque jour arrive dans un fichier, est chargé en une seule transaction et est nettoyé en SQL. Les noms de pays en trois langues, les salaires en monnaie locale, les minimums et maximums inversés et les republications sont tous corrigés, et dix règles de qualité des données arrêtent une mauvaise journée avec le code de sortie 3.",
      "Le rapport s’appuie sur de vraies offres de Get on Board, un site d’offres d’emploi tech pour l’Amérique latine, lues via son API publique : 596 offres ouvertes le 11/12/2026, 318 offres distinctes sur 12 semaines une fois mises de côté les offres hors des 9 pays et les republications. Un échantillon synthétique, désordonné exprès, sert aux tests et aux mesures de temps."
    ],
    "checks": [
      "Sur l’ordinateur portable dans Docker : chaque nombre de lignes de l’échantillon retrouvé (5 571 lignes brutes, 5 213 offres), le rattrapage de 84 jours en 5,2 à 5,8 s, check.sh 8 sur 8.",
      "Le vrai rapport reconstruit à partir de l’instantané versionné est identique au rapport publié ; 11 vérifications dans Chrome."
    ],
    "liveLabel": "Ouvrir le rapport",
    "shots": {
      "latam-job-report-1": "Le rapport hebdomadaire sur de vraies offres Get on Board : 32 offres la semaine du 30 novembre, les offres par semaine et les pays."
    }
  },
  "coin-flip-casino": {
    "skill": "Statistiques et tests A/B",
    "tagline": "Apprendre les tests A/B en commençant par y perdre.",
    "summary": [
      "Trois petits jeux sur les façons dont une expérience ment : regarder le résultat trop souvent, la lancer avec trop peu de visiteurs, et distinguer un vrai écart de la chance. Les jeux font tourner des expériences simulées dans le navigateur pendant que vous regardez.",
      "En dessous se trouve une bibliothèque de statistiques sans dépendance : un test z, des intervalles de confiance, la taille d’échantillon et la puissance."
    ],
    "checks": [
      "Sur la page publiée : regarder 20 fois donne 25,8 % de faux gagnants, un seul regard environ 5 sur 100 ; taille d’échantillon 3 841 ; puissance 81 %.",
      "10 tests unitaires, aussi dans GitHub Actions."
    ],
    "liveLabel": "Y jouer",
    "shots": {
      "coin-flip-casino-1": "Le premier jeu du casino : le piège du coup d’œil en cours de route.",
      "coin-flip-casino-2": "Le deuxième jeu du casino : combien de visiteurs suffisent."
    }
  },
  "audit-quest": {
    "skill": "Conformité",
    "tagline": "Analyse un dépôt et un compte cloud, et relie les preuves à SOC 2 et ISO 27001.",
    "summary": [
      "32 vérifications : secrets dans les fichiers et l’historique git, fichiers clés, permissions des jetons de CI, MFA, anciennes clés d’accès, buckets publics, SSH ouvert, bases de données non chiffrées, et d’autres. Chacune est reliée à 12 contrôles SOC 2 et 21 contrôles ISO/IEC 27001:2022, et le résultat est un rapport HTML et un fichier de preuves JSON.",
      "Bibliothèque standard uniquement, aucune API cloud : la partie compte lit une description JSON. Le rapport dit clairement que réussir toutes les vérifications ne rend pas un système conforme."
    ],
    "checks": [
      "9 sur 9 sur l’ordinateur portable : le script de vérification dans Docker, 32 vérifications dans les preuves, le filtre du rapport dans Chrome.",
      "Il analyse son propre dépôt dans GitHub Actions ; cette analyse a conduit les workflows à épingler chaque action."
    ],
    "liveLabel": "Lire le rapport de démo",
    "shots": {
      "audit-quest-1": "Le rapport de démo : des encadrés de synthèse pour SOC 2, ISO 27001 et les 32 vérifications, puis les contrôles SOC 2 avec leurs preuves en échec."
    }
  },
  "will-it-reject-me": {
    "skill": "scikit-learn",
    "tagline": "Un classifieur sur mes propres candidatures, évalué honnêtement.",
    "summary": [
      "Quatre modèles scikit-learn essaient de dire lesquelles de mes candidatures seront refusées dans les cinq jours. Sur 115 candidatures ayant reçu une réponse, le meilleur ne fait pas mieux que le hasard, et le rapport le montre au lieu de le cacher.",
      "Validation croisée groupée par entreprise, un test de permutation qui répète le choix du meilleur modèle, une vérification sur des données inventées où la vérité est connue, et le nombre de candidatures qu’il faudrait pour en savoir plus. Seuls des totaux sont publiés."
    ],
    "checks": [
      "6 tests, dont un qui prouve qu’une entreprise ne se trouve jamais des deux côtés d’un découpage.",
      "11 vérifications dans Chrome sur la page construite et sur la page publiée.",
      "A11y Sheriff : 0 problème."
    ],
    "liveLabel": "Lire le rapport",
    "shots": {
      "will-it-reject-me-1": "Le rapport : la réponse, quatre totaux, un graphique de quatre modèles dans la plage du hasard, et des tableaux.",
      "will-it-reject-me-2": "Le graphique des quatre modèles en mode sombre."
    }
  },
  "jobsapp-public": {
    "skill": "FastAPI",
    "tagline": "Un serveur FastAPI qui tourne dans votre onglet de navigateur.",
    "summary": [
      "Une partie nettoyée de ma propre application de recherche d’emploi, avec une personne inventée et des offres inventées. Chaque offre reçoit un score de 0 à 100 et une phrase pour chaque point, un CV adapté est produit en réordonnant, et chaque CV est vérifié pour repérer les compétences et les chiffres que le CV de référence ne montre pas.",
      "La page publiée charge la vraie application Python (FastAPI, Pydantic, SQLite) dans l’onglet et montre chaque requête à laquelle elle répond. Le même code tourne sans changement comme un serveur normal."
    ],
    "checks": [
      "12 tests avec le client de test de FastAPI, dont un via le pont sans socket qu’utilise l’onglet.",
      "La même visite dans Chrome deux fois, dans l’onglet et sur le vrai serveur : 41 sur 41. 20 sur 20 sur la page publiée.",
      "A11y Sheriff : 0 problème sur la page d’ouverture."
    ],
    "liveLabel": "Utiliser l’application",
    "shots": {
      "jobsapp-public-1": "La liste des offres, meilleur score en premier, avec à droite un panneau qui liste chaque requête envoyée par la page à l’API.",
      "jobsapp-public-2": "La vérification du CV, en rouge : elle a trouvé Kubernetes et le nombre 4 000, que le CV de référence ne montre pas."
    }
  },
  "a11y-sheriff": {
    "skill": "Playwright",
    "tagline": "Parcourt un site web et consigne ce qui en exclut des personnes.",
    "summary": [
      "Un crawler basé sur Playwright qui ouvre chaque page dans un vrai navigateur, la teste selon des règles d’accessibilité (contraste, pièges au clavier, tailles des cibles, ordre des titres, et d’autres) et rédige un rapport avec une image de chaque problème, le pire en premier.",
      "Les autres projets de ce site y sont passés avant d’être publiés. Ce site aussi."
    ],
    "checks": [
      "Sur ses deux sites de test publiés : 19 problèmes sur la Bad Bakery, 0 sur la Good Bakery, 0 sur son propre rapport.",
      "13 tests avec un vrai navigateur, aussi dans GitHub Actions, qui publie les deux rapports à chaque push."
    ],
    "liveLabel": "Lire un rapport",
    "shots": {
      "a11y-sheriff-1": "Un rapport du shérif avec ses problèmes classés.",
      "a11y-sheriff-2": "Un constat tel que le rapport le montre : un texte avec trop peu de contraste."
    }
  },
  "deadlock-zoo": {
    "skill": "MySQL",
    "tagline": "Huit bugs de verrous et d’isolation sous vitrine. Un bouton, et ils mordent.",
    "summary": [
      "Chaque vitrine lance deux vraies transactions sur un vrai MySQL et montre, étape par étape, où elles attendent, échouent ou perdent des données : un interblocage, une mise à jour perdue, une lecture sale, une anomalie d’écriture (write skew), un verrou d’intervalle (gap lock) et trois autres. Un second bouton rejoue la même histoire avec la correction. Rien n’est enregistré ni simulé."
    ],
    "checks": [
      "Les 8 vitrines lancées dans les deux sens dans Chrome : le problème se produit comme constaté, et pas avec la correction.",
      "18 tests sur un vrai MySQL 8.4, aussi dans GitHub Actions."
    ],
    "liveLabel": "Voir l’exécution enregistrée",
    "shots": {
      "deadlock-zoo-1": "La vitrine de l’interblocage du zoo, avec les instructions des deux sessions.",
      "deadlock-zoo-2": "La vitrine du verrou d’intervalle du zoo.",
      "deadlock-zoo-3": "La page de relecture : les 8 vitrines exécutées des deux façons sur MySQL 8.4, avec les verdicts."
    }
  },
  "deckless": {
    "skill": "C# et .NET",
    "tagline": "Changer de scène OBS depuis un jeu avec des raccourcis globaux, sans Stream Deck.",
    "summary": [
      "Une application Windows de la zone de notification, en C#, qui enregistre des raccourcis avec RegisterHotKey, pour qu’ils fonctionnent pendant qu’un jeu a le focus, et pilote OBS via son API WebSocket : aller à une scène, revenir à la précédente ou passer à la suivante. Elle parle elle-même le protocole obs-websocket 5, poignée de main avec mot de passe comprise, et se reconnecte quand OBS redémarre.",
      "deckless-cli exécute le même code depuis un terminal sous Windows, macOS et Linux."
    ],
    "checks": [
      "Avec un vrai OBS 33 sur l’ordinateur portable : les raccourcis pressés pendant qu’une autre fenêtre avait le focus ont changé la scène 40 fois sur 40 ; elle s’est reconnectée après le redémarrage d’OBS. 13 sur 13.",
      "40 tests xUnit et 12 vérifications en ligne de commande sur un faux serveur OBS, aussi dans GitHub Actions."
    ],
    "liveLabel": "Voir l’exécution enregistrée",
    "shots": {
      "deckless-1": "L’image d’OBS de sa sortie programme après un appui sur F22 avec l’application de la barre des tâches : Starting Soon.",
      "deckless-2": "La page de relecture : compilation, 40 tests, deckless-cli et les raccourcis face à un vrai OBS 33, 13 sur 13."
    }
  },
  "dbt-job-report": {
    "skill": "dbt",
    "tagline": "Pipeline du rapport d’emploi en projet dbt : 11 modèles, 33 tests de données, site de doc.",
    "summary": [
      "Le même nettoyage que le LatAm Tech Job Report, écrit sous forme de modèles dbt sur DuckDB : staging, core et quatre marts hebdomadaires, avec des seeds pour les tables de correspondance, des tests de données sur chaque règle et deux tests unitaires. Une offre datée dans le futur ou un identifiant en double arrête le build.",
      "dbt docs generate écrit la documentation dans un seul fichier HTML qui s’ouvre hors ligne, avec le lignage de chaque modèle."
    ],
    "checks": [
      "dbt build PASS=53, aucun avertissement ni erreur, 2,7 à 3,4 s sur l’ordinateur portable ; check.sh 7 sur 7.",
      "Sur l’échantillon et sur les vraies offres Get on Board, les 8 tables sont identiques au pipeline simple ligne par ligne (EXCEPT ALL dans les deux sens) ; le site de documentation vérifié dans Chrome."
    ],
    "liveLabel": "Ouvrir le site de documentation",
    "shots": {
      "dbt-job-report-1": "Le site de documentation dbt généré, sur le modèle des offres avec ses colonnes."
    }
  },
  "arena-de-sal": {
    "skill": "Rust",
    "tagline": "Un monde de sable qui tombe, en Rust et WebAssembly.",
    "summary": [
      "Dix matériaux, dont le sel, l’eau, la saumure, la vapeur, la lave, le pétrole et les plantes, chacun avec quelques petites règles par cellule. Ensemble, ils reproduisent ce qui se passe dans les salars de l’Atacama : la saumure coule sous l’eau douce, le soleil la fait évaporer, et une croûte de sel reste. Peignez avec le pointeur et regardez.",
      "Environ 500 lignes de Rust sans dépendance ; le fichier WebAssembly fait 33 KB."
    ],
    "checks": [
      "Sur la page publiée : 120 images par seconde, aucune erreur dans la console, peindre avec le pointeur fonctionne.",
      "7 tests Rust, aussi dans GitHub Actions."
    ],
    "liveLabel": "Y jouer",
    "shots": {
      "arena-de-sal-1": "La scène du volcan d’Arena de Sal.",
      "arena-de-sal-2": "La scène du lac salé d’Arena de Sal."
    }
  },
  "jam-board": {
    "skill": "Django",
    "tagline": "Organise des game jams, avec un classement juste pour les jeux qui ont peu de notes.",
    "summary": [
      "Un site Django avec les quatre phases d’une jam : un thème secret, le rendu, une semaine de vote, les résultats. Trois amis qui donnent 5 ne battent pas trente inconnus qui donnent 4,6 : chaque moyenne est tirée vers la moyenne de la jam, fortement avec peu de notes et à peine avec beaucoup.",
      "Les règles qui ne doivent jamais être enfreintes sont des contraintes de base de données, et la démo en ligne est un instantané que le site écrit de lui-même."
    ],
    "checks": [
      "51 tests, dont un parcours complet dans un vrai navigateur.",
      "L’image Docker a été construite et lancée.",
      "A11y Sheriff : 0 problème sur 24 pages."
    ],
    "liveLabel": "Ouvrir l’instantané",
    "shots": {
      "jam-board-1": "Les résultats d’une jam terminée : places, scores ajustés et le meilleur jeu par critère.",
      "jam-board-2": "La notation d’un jeu de 1 à 5 sur les critères de la jam."
    }
  },
  "raft-royale": {
    "skill": "Systèmes distribués",
    "tagline": "Un cluster Raft que vous êtes invité à casser.",
    "summary": [
      "Cinq nœuds se mettent d’accord sur un journal avec une implémentation maison de l’algorithme Raft. Tuez le leader, coupez le réseau en deux, lâchez un chaos monkey : la page montre ce que croit chaque serveur, et un arbitre vérifie les quatre règles de sûreté de l’article sur Raft à chaque étape."
    ],
    "checks": [
      "Sur la page publiée : élection, écritures, un leader tué, une scission avec deux leaders, un retour à cinq journaux identiques.",
      "14 tests, dont 300 guerres aléatoires avec 0 règle enfreinte.",
      "Trois défauts introduits exprès dans l’algorithme ont tous été repérés par les tests."
    ],
    "liveLabel": "Le casser",
    "shots": {
      "raft-royale-1": "Un réseau coupé en deux : l’ancien leader du côté le plus petit, un nouveau leader élu du côté le plus grand.",
      "raft-royale-2": "Raft Royale avec le chaos monkey lâché."
    }
  },
  "chat-plays": {
    "skill": "Kafka",
    "tagline": "Une foule guide un rover sur un champ par vote, et chaque vote compte une seule fois.",
    "summary": [
      "Cinq mille spectateurs simulés votent toutes les deux secondes ; chaque vote passe par Kafka. Deux compteurs les additionnent et écrivent les nouveaux totaux et leur position de lecture dans une seule transaction. On peut les faire planter au milieu d’une écriture et ils comptent quand même chaque vote une seule fois.",
      "Mesuré avec des compteurs qui se tuent eux-mêmes à des moments aléatoires : 360 757 votes envoyés, 360 757 comptés à travers 232 plantages. Le même test sans la transaction a compté 51 028 votes deux fois. La page publiée rejoue un enregistrement d’un vrai passage."
    ],
    "checks": [
      "29 vérifications sur l’ordinateur portable et sur le runner GitHub Actions : une preuve dans les deux modes, le jeu en direct dans Chrome avec les deux compteurs plantés depuis la page.",
      "16 tests unitaires de l’arbitre, des règles du jeu, de la foule et du tableau.",
      "Un seul broker avec un facteur de réplication de 1 : exactly-once malgré les plantages des compteurs, pas malgré la perte du broker. A11y Sheriff : 0 problème."
    ],
    "liveLabel": "Regarder le passage enregistré",
    "shots": {
      "chat-plays-1": "Le jeu en direct : le champ, les votes du dernier tour, et les votes envoyés face aux votes comptés pour chaque tour.",
      "chat-plays-2": "La page d’enregistrement avec ses commandes de lecture et la comparaison mesurée des deux façons d’écrire."
    }
  },
  "one-ms-leaderboard": {
    "skill": "Redis",
    "tagline": "Un million de joueurs, et votre rang en moins d’une milliseconde.",
    "summary": [
      "Les trois choses dont presque tout jeu en ligne a besoin de la part de Redis, construites et mesurées : un classement sur un sorted set, un limiteur de débit sans situation de concurrence possible et une file de matchmaking qui ne donne jamais un joueur à deux matchs, ces deux derniers étant chacun un script Lua. La page montre la durée de chaque appel."
    ],
    "checks": [
      "Avec 1 000 000 de joueurs au classement : un appel de rang prend 0,37 ms en médiane. 200 requêtes au même instant contre une limite de 10 : exactement 10 passent.",
      "11 tests sur un vrai Redis, aussi dans GitHub Actions."
    ],
    "liveLabel": "Voir l’exécution enregistrée",
    "shots": {
      "one-ms-leaderboard-1": "La page du classement avec la durée de chaque appel Redis.",
      "one-ms-leaderboard-2": "20 requêtes à la fois : le limiteur de débit en laisse passer exactement 5, lors d’une exécution enregistrée.",
      "one-ms-leaderboard-3": "La page de relecture : un million de joueurs dans Redis, le journal du serveur et les appels de rang mesurés."
    }
  },
  "excel-dungeon": {
    "skill": "Excel (avancé)",
    "tagline": "Un dungeon crawler en formules de tableur, avec LAMBDA, Power Query et macros.",
    "summary": [
      "Tapez des déplacements dans une cellule et environ 8 700 formules calculent les combats, les clés, les portes, l’or et le brouillard de guerre. Le même jeu existe aussi en une seule formule : des fonctions LAMBDA nommées appliquées aux déplacements avec REDUCE, la carte dessinée avec MAKEARRAY, et une cellule qui indique si les deux moteurs sont d’accord.",
      "Power Query charge de nouveaux niveaux depuis des fichiers texte. Le classeur à macros ajoute des boutons de déplacement, les touches fléchées sur la feuille de jeu, Annuler et un chargeur de niveaux ; le classeur simple n’a aucune macro."
    ],
    "checks": [
      "410 parties de test correspondent à une copie des règles en Python, dans LibreOffice et dans le vrai Excel, cellule par cellule ; le vrai Excel a révélé une limite de 255 caractères de CHOOSE, corrigée avec HSTACK.",
      "Power Query 5 sur 5 et chaque macro 12 sur 12 dans un Excel masqué sur l’ordinateur portable."
    ],
    "liveLabel": "Jouer au classeur dans le navigateur",
    "shots": {
      "excel-dungeon-1": "La feuille Dungeon après 40 déplacements : la carte sous le brouillard, les PV, l’or, les clés et le dernier événement.",
      "excel-dungeon-2": "Les formules du classeur recalculées dans le navigateur après la solution enregistrée : You escaped! Score: 80."
    }
  },
  "death-heatmap": {
    "skill": "Game design et level design",
    "tagline": "Cinq niveaux de plateforme, un document de conception, la télémétrie des lieux de mort.",
    "summary": [
      "Des bots testeurs de trois niveaux de compétence ont joué chaque version de chaque niveau, 5 600 tentatives en tout, et chaque mort a été enregistrée avec son lieu et sa cause. Les cartes de chaleur ont montré quoi changer : une pointe deux cases après un trou, un plafond qui ne laissait pas la place de sauter. Le document de conception explique pourquoi chaque niveau a changé et ce que les chiffres ont fait.",
      "Les testeurs sont des bots, un modèle de l’erreur humaine et non une mesure de celle-ci. Le jeu enregistre les morts de quiconque y joue dans le même format."
    ],
    "checks": [
      "Le playtest à graine fixe, relancé sur l’ordinateur portable, a redonné à l’octet près les 14 fichiers de télémétrie, le résumé, les cartes de chaleur et les deux tableaux de résultats.",
      "Joué dans Chrome avec de vraies pressions de touches : déplacement, mort sur la première pointe, mort enregistrée, carte de chaleur affichée, saut."
    ],
    "liveLabel": "Y jouer",
    "shots": {
      "death-heatmap-1": "Le premier niveau après une mort, la carte de chaleur qui brille autour de la première pointe.",
      "death-heatmap-2": "Le rapport des tests de jeu avec les taux de réussite par version et la carte de chaleur de chaque version."
    }
  },
  "shader-aquarium": {
    "skill": "Shaders et rendu",
    "tagline": "Douze shaders écrits à la main, qui nagent dans votre navigateur.",
    "summary": [
      "Des caustiques sur l’eau, le brouillard camanchaca du nord du Chili, une planète en toon shading, de la lave, une aurore et sept autres : chacun est un fragment shader, sans image chargée, sans moteur. Cliquez sur l’un d’eux pour le voir en grand, à côté de son code et d’une note sur son fonctionnement."
    ],
    "checks": [
      "Dans Chrome headless : les 12 shaders compilent et chaque tuile affiche une image."
    ],
    "liveLabel": "Regarder à l’intérieur",
    "shots": {
      "shader-aquarium-1": "La galerie des douze shaders en marche.",
      "shader-aquarium-2": "Un shader dans la grande vue."
    }
  },
  "proof-of-score": {
    "skill": "Blockchain et Solidity",
    "tagline": "Des scores sur une chaîne de test qui rejoue chaque partie avant de garder le score.",
    "summary": [
      "Un contrat Solidity stocke une graine pour chaque nouvelle partie de snake. Le joueur envoie les déplacements, deux bits par tick, et le contrat rejoue toute la partie ; il ne garde que le score donné par sa propre relecture, et refuse un score faux, une partie envoyée deux fois ou des déplacements après la mort du serpent.",
      "La page joue la même partie en JavaScript, et les tests vérifient que les deux sont d’accord sur 300 parties aléatoires. Pas de vrai réseau ni d’argent : tout tourne sur une chaîne Hardhat locale. Rejouer coûte du gas en proportion de la partie : de 762 677 à 2 266 880 pour des parties de 497 à 1 582 ticks."
    ],
    "checks": [
      "20 tests et 21 vérifications sur l’ordinateur portable dans Docker ; dans Chrome, une partie de bot et une partie jouée ont été acceptées et un score faux a été refusé.",
      "La page publiée rejoue 12 parties enregistrées sur 12 jusqu’au score du contrat. Elle prouve qu’une partie est valide, pas qu’une personne l’a jouée."
    ],
    "liveLabel": "Regarder des parties enregistrées rejouées",
    "shots": {
      "proof-of-score-1": "La page en direct : le plateau du snake, le top 10 gardé par le contrat et la dernière réponse.",
      "proof-of-score-2": "La page d’enregistrement qui rejoue une partie et montre que les deux scores correspondent."
    }
  },
  "beat-grid": {
    "skill": "Vue",
    "tagline": "Une boîte à rythmes dont les morceaux sont des liens.",
    "summary": [
      "Huit percussions sur seize pas, chaque son étant produit par du code au moment où il joue. Tout le morceau est stocké dans l’adresse, donc envoyer un rythme à quelqu’un, c’est envoyer un lien. Il peut aussi être enregistré en fichier WAV."
    ],
    "checks": [
      "Sur la page publiée, son coupé : clic, glisser, tête de lecture, lien, rechargement depuis le lien, un téléchargement WAV qui n’est pas silencieux.",
      "10 tests unitaires, aussi dans GitHub Actions."
    ],
    "liveLabel": "Créer un rythme",
    "shots": {
      "beat-grid-1": "Le motif house sur la grille de huit percussions et seize pas.",
      "beat-grid-2": "La grille pendant la lecture."
    }
  },
  "login-lab": {
    "skill": "OAuth / OIDC",
    "tagline": "Suivez une connexion message par message, puis cassez-la de sept façons.",
    "summary": [
      "Un fournisseur OpenID Connect et une application qui lui fait confiance, écrits d’après les spécifications en TypeScript sans bibliothèque d’authentification. Dans la page, les deux tournent sur un faux réseau avec le navigateur d’une victime et celui d’un attaquant, ce qui permet de montrer chaque redirection et chaque jeton.",
      "Sept attaques sont lancées contre neuf interrupteurs de défense, selon vos réglages. Le même code tourne aussi sous forme de deux vrais serveurs."
    ],
    "checks": [
      "15 tests : chaque attaque fonctionne avec les défenses désactivées et est arrêtée par sa propre défense ; les règles du protocole ; une connexion sur de vrais sockets.",
      "19 vérifications dans Chrome sur le bac à sable et sur les vrais serveurs ; les vérifications du bac à sable tournent aussi sur la page publiée.",
      "A11y Sheriff : 0 problème sur la page à son ouverture."
    ],
    "liveLabel": "Ouvrir le labo",
    "shots": {
      "login-lab-1": "Un tableau de sept attaques face à neuf défenses, avec les cases qui arrêtent une attaque marquées.",
      "login-lab-2": "Une fiche d’attaque : arrêtée, avec les messages du passage listés."
    }
  },
  "gig-board": {
    "skill": "Ruby on Rails",
    "tagline": "Groupes et salles du nord du Chili se réservent ; la base empêche la double réservation.",
    "summary": [
      "Les salles publient les soirs où elles sont libres, d’Arica à La Serena. Les groupes demandent une date, les salles acceptent ou refusent, et les salles peuvent aussi inviter un groupe qui leur plaît. Vingt personnes qui appuient sur Accept au même instant ne réservent toujours qu’un seul concert : la règle est dans la base de données, pas seulement dans le code.",
      "Du Rails 8.1 simple avec SQLite, des pages rendues côté serveur et sa propre connexion. Le test de concurrence envoie 20 acceptations à la fois pour une date, et 20 pour un groupe à une date, et trouve à chaque fois 1 acceptée et 19 refusées."
    ],
    "checks": [
      "23 tests (74 assertions), le test de concurrence et Brakeman avec 0 avertissement dans Docker ; le lancer ici a fait passer la version épinglée de Ruby à 3.3.14 à cause d’une CVE signalée.",
      "11 vérifications dans Chrome sur le build de production : un groupe demande une date, la salle accepte, la date est marquée réservée. Non hébergé : il faut un serveur."
    ],
    "liveLabel": "Voir l’exécution enregistrée",
    "shots": {
      "gig-board-1": "Les dates libres dans le nord du Chili avec le filtre par ville.",
      "gig-board-2": "Le tableau de bord de la salle après avoir accepté la demande d’un groupe.",
      "gig-board-3": "La page de relecture : les tests, la vérification de concurrence avec 20 processus et l’application dans Chrome, pas à pas."
    }
  },
  "webhook-theater": {
    "skill": "Flask",
    "tagline": "Attrape des webhooks et les rejoue sur une scène.",
    "summary": [
      "Pointez un service vers lui et chaque webhook apparaît en direct sur une frise : en-têtes, corps, validité de sa signature. N’importe lequel peut être renvoyé vers votre propre serveur, autant de fois que le bug l’exige."
    ],
    "checks": [
      "Sur l’application en marche dans Chrome : quatre webhooks arrivent en direct, détails, vérification de signature, renvoi vers un serveur récepteur.",
      "24 tests, aussi dans GitHub Actions. L’image Docker a été construite et lancée."
    ],
    "liveLabel": "Voir l’exécution enregistrée",
    "shots": {
      "webhook-theater-1": "Une scène de Webhook Theater avec des webhooks attrapés sur sa frise.",
      "webhook-theater-2": "Quatre webhooks arrivés sur la frise en direct d’une scène, lors d’une exécution enregistrée.",
      "webhook-theater-3": "La page de relecture : le journal et les images de l’exécution enregistrée, pas à pas."
    }
  },
  "party-finder": {
    "skill": "NestJS",
    "tagline": "Des salons avec places par rôle, un appel « prêt » et une liste toujours en direct.",
    "summary": [
      "Un backend NestJS pour former des groupes de jeu. REST pour les actions, WebSockets pour tout ce qui change pendant que vous regardez. Les règles sont dans une seule classe sans framework ; le temps est un provider injecté, ce qui permet aux tests de faire passer 30 secondes en une ligne."
    ],
    "checks": [
      "11 tests des règles et 20 tests de bout en bout sur du vrai HTTP et de vrais sockets.",
      "Trois fenêtres Chrome forment un groupe sur le serveur construit : 16 vérifications.",
      "L’image Docker a été construite et lancée. A11y Sheriff : 0 problème."
    ],
    "liveLabel": "Voir l’exécution enregistrée",
    "shots": {
      "party-finder-1": "Trois joueurs dans un appel « prêt », avec les places, le compte à rebours et le chat.",
      "party-finder-2": "La liste des salons, filtrée par jeu et par rôle.",
      "party-finder-3": "La page de relecture : le journal du serveur et les 16 vérifications de trois navigateurs qui forment un groupe."
    }
  },
  "pixel-ui": {
    "skill": "Tailwind CSS",
    "tagline": "Cinquante composants de jeu rétro sous forme de plugin Tailwind.",
    "summary": [
      "Barres de vie, boîtes de dialogue, cases d’inventaire, menus et boutons, dessinés uniquement en CSS : aucune image. Quatre thèmes, chacun vérifié pour le contraste, et une seule unité qui met à l’échelle tout le style.",
      "Jam Board, sur ce site, est construit avec."
    ],
    "checks": [
      "11 tests sur le CSS compilé et 24 vérifications dans le navigateur sur la page publiée.",
      "Installé depuis GitHub dans un projet vide.",
      "A11y Sheriff : 0 problème dans les quatre thèmes."
    ],
    "liveLabel": "Voir les composants",
    "shots": {
      "pixel-ui-1": "Les composants dans le thème dusk.",
      "pixel-ui-2": "Les mêmes composants dans le thème arcade."
    }
  },
  "boleteria": {
    "skill": "PHP et Laravel",
    "tagline": "Billets à QR code signé, et une page d’entrée qui les scanne avec la caméra du téléphone.",
    "summary": [
      "Les acheteurs reçoivent un QR code par billet ; le personnel à l’entrée pointe un téléphone dessus et obtient un grand « Let in » (entrée autorisée) en vert ou une raison en rouge. La vente et l’enregistrement à l’entrée sont chacun une seule mise à jour conditionnelle en base de données, donc 40 acheteurs en concurrence pour 50 places obtiennent exactement 50 billets, et 20 scans d’un même billet ne font entrer qu’une personne.",
      "Le texte du QR code est signé, donc un code modifié est refusé avant toute lecture de la base de données. Le lancer sur l’ordinateur portable a montré que le code imprimé sous chaque QR code ne pouvait pas être saisi à l’entrée ; c’est désormais possible."
    ],
    "checks": [
      "20 tests, les deux tests de concurrence et les QR codes décodés et scannés via HTTP, dans Docker ; composer audit sans problème.",
      "13 vérifications dans Chrome : deux billets achetés, et la fausse caméra de Chrome qui montre le QR code d’un billet à la page d’entrée : Let in, puis Already used. Une vraie caméra de téléphone n’a pas été essayée."
    ],
    "liveLabel": "Voir l’exécution enregistrée",
    "shots": {
      "boleteria-1": "La page d’entrée après la lecture d’un billet par la caméra : Let in, et le nombre de personnes à l’intérieur.",
      "boleteria-2": "La page du billet avec deux QR codes et le code imprimé sous chacun.",
      "boleteria-3": "La page de relecture : 2 billets achetés dans Chrome et admis à l’entrée via la fausse caméra de Chrome."
    }
  },
  "ledger-kata": {
    "skill": "Spring Boot",
    "tagline": "La même demande de paiement, une, deux ou trente fois à la fois : l’argent bouge une fois.",
    "summary": [
      "Un registre de paiements en Spring Boot sur PostgreSQL. Chaque virement porte une clé ; le registre réserve la clé, verrouille les deux comptes et écrit deux écritures dans une seule transaction. Une demande répétée reçoit la réponse enregistrée et ne déplace rien. Un audit compare les soldes, les écritures et l’argent de tous les comptes.",
      "Mesuré avec 48 threads : 10 376 requêtes pour 6 000 virements en 5,4 secondes, et les comptes concordent. La même rafale sans la clé a payé 1 864 clés deux fois. Les tests ont trouvé deux bugs dans la première version : un interblocage entre verrous de ligne et verrous de clé étrangère, et un montant de 10,5 devenu 10."
    ],
    "checks": [
      "987 exécutions de tests TestNG sur un vrai PostgreSQL, via HTTP : 16 requêtes invalides venant d’un data provider, et des rafales de 60, 300 et 600 requêtes venant de pools de threads.",
      "Sur l’ordinateur portable et à chaque push dans GitHub Actions : les tests, une preuve dans les deux modes, la page en direct dans Chrome avec 30 requêtes au même instant (1 exécutée, 29 répétitions).",
      "Une seule copie du service sur un seul ordinateur ; pas de connexion ; les clés sont gardées pour toujours. A11y Sheriff : 0 problème."
    ],
    "liveLabel": "Regarder le passage enregistré",
    "shots": {
      "ledger-kata-1": "La page en direct : les tuiles de l’audit, huit comptes, les derniers virements et le formulaire avec ses trois boutons qui répètent une demande.",
      "ledger-kata-2": "La page d’enregistrement à la fin d’un passage : 1 503 virements et l’argent de tous les comptes inchangé."
    }
  },
  "bullet-stream": {
    "skill": "gRPC",
    "tagline": "Le même trafic de jeu via gRPC, WebSocket et REST, compté sur le réseau.",
    "summary": [
      "Un serveur de jeu envoie ses projectiles 30 fois par seconde, de quatre façons : gRPC, WebSocket avec protobuf, WebSocket avec JSON, et REST avec JSON. Un relais entre le client et le serveur compte chaque octet, en-têtes et framing compris.",
      "Le résultat : c’est l’encodage qui décide, pas le transport. JSON demande deux fois plus d’octets que protobuf ; gRPC et un WebSocket en protobuf sont à 1 % l’un de l’autre ; REST paie ses en-têtes quand les messages sont petits. Lancé en local, le graphique bouge en direct."
    ],
    "checks": [
      "11 tests : chaque transport livre le même monde tick par tick ; le relais compte les octets exactement.",
      "35 vérifications dans Chrome sur le graphique en direct et la page enregistrée ; les graphiques et le tableau doivent concorder.",
      "Une seule machine en loopback : aucun vrai réseau n’a été mesuré. A11y Sheriff : 0 problème."
    ],
    "liveLabel": "Voir les mesures",
    "shots": {
      "bullet-stream-1": "Quatre courbes d’octets par seconde, le tableau de la dernière seconde et des barres par transport.",
      "bullet-stream-2": "La page enregistrée : des barres pour les deux sens, le monde, les constats et chaque mesure."
    }
  },
  "150-in-150": {
    "skill": "Entraînement aux entretiens de code",
    "tagline": "150 problèmes d’entretien résolus deux fois chacun, dessinés pas à pas dans le navigateur.",
    "summary": [
      "Chaque problème a une solution rapide et une force brute lente, et les tests lancent les deux sur des entrées aléatoires à graine, 200 par problème pour la plupart, et sur les exemples écrits. Les problèmes qui ont plus d’une bonne réponse utilisent un vérificateur au lieu d’une simple égalité.",
      "La page de visualisation n’a pas besoin de serveur : choisissez un problème, tapez votre propre entrée en JSON et avancez pas à pas dans des tableaux, des grilles, des listes, des arbres et des graphes. « Compare with brute force » lance les deux sur votre entrée et indique s’ils sont d’accord."
    ],
    "checks": [
      "11 vérifications sur l’ordinateur portable : les tests, une entrée tapée, une entrée invalide refusée, la recherche, et la force brute d’accord dans Chrome.",
      "La page publiée a passé les 9 mêmes vérifications dans Chrome. Les entrées aléatoires sont petites pour que les forces brutes se terminent."
    ],
    "liveLabel": "Ouvrir la visualisation",
    "shots": {
      "150-in-150-1": "La visualisation qui avance pas à pas dans une solution, avec son tableau et ses variables dessinés."
    }
  },
  "ant-colony": {
    "skill": "Scala",
    "tagline": "Chaque fourmi est un acteur : une colonie Pekko qui tient quand 50 fourmis plantent.",
    "summary": [
      "À chaque tick, l’acteur de la colonie dit à chaque fourmi ce qu’elle voit et attend toutes les réponses, puis les applique dans l’ordre des fourmis, donc une même graine donne toujours la même colonie. On peut faire lever une exception aux fourmis ; leur superviseur les redémarre et la page compte les redémarrages.",
      "Mesuré sur l’ordinateur portable dans Docker avec 4 CPU : environ 3 millions de messages par seconde de 1 000 à 100 000 fourmis, et un million de fourmis tenues dans 1,2 GB. Avec 500 fourmis et la graine 1, la colonie rapporte 787 unités de nourriture en 1 500 ticks."
    ],
    "checks": [
      "19 tests ScalaTest et 28 vérifications dans Docker ; dans Chrome, un clic a déposé 300 unités de nourriture et « Make 50 ants sick » a donné 50 redémarrages pendant que la colonie continuait d’avancer.",
      "La page publiée rejoue l’enregistrement jusqu’aux mêmes 787 unités de nourriture."
    ],
    "liveLabel": "Regarder la colonie enregistrée",
    "shots": {
      "ant-colony-1": "La colonie en direct : fourmis, traces d’odeur, nourriture et compteurs à côté de la carte."
    }
  },
  "10000-cursors": {
    "skill": "Elixir",
    "tagline": "Le curseur de chaque visiteur en direct sur un seul canevas, en Elixir et OTP purs.",
    "summary": [
      "Un petit serveur écrit uniquement sur OTP : son propre code HTTP et WebSocket, un tableau des positions, et des shards de diffusion qui écrivent chaque lot directement dans des milliers de sockets en parallèle. Un client trop lent à lire est déconnecté et se reconnecte à partir d’un nouvel instantané, au lieu de bloquer tout le monde.",
      "Le lancer ici a révélé que chaque connexion se fermait sur OTP 26 et 27, alors que la machine de build avait OTP 25 : le pilote de socket attend désormais un en-tête à chaque écriture. Corrigé et testé sur les trois. Sur l’ordinateur portable, il a tenu 19 000 curseurs avec 0 échec."
    ],
    "checks": [
      "16 tests sur OTP 25, 26 et 27 ; la matrice de tests de charge deux fois sur l’ordinateur portable, jusqu’à 19 000 curseurs, p50 de 66 ms.",
      "8 vérifications avec deux fenêtres Chrome : bouger la souris dans l’une dessine son curseur dans l’autre. Non hébergé : il faut un serveur."
    ],
    "liveLabel": "Voir l’exécution enregistrée",
    "shots": {
      "10000-cursors-1": "La fenêtre B qui montre le curseur de la fenêtre A sur le canevas partagé.",
      "10000-cursors-2": "La fenêtre A d’une exécution enregistrée : 2 en ligne, et son propre curseur sur la toile partagée.",
      "10000-cursors-3": "La page de relecture : les vérifications et deux fenêtres Chrome qui partagent leurs curseurs, pas à pas."
    }
  },
  "airflow-job-report": {
    "skill": "Airflow",
    "tagline": "Rapport d’emploi sur Airflow 3 : passages quotidiens, relances, rattrapage, contrôles.",
    "summary": [
      "Un passage par jour : extraction, un contrôle de volume qui arrête une journée avec beaucoup moins d’offres que d’habitude, chargement, transformation, un contrôle qualité avec dix règles de données, et le rapport hebdomadaire le dimanche. Les échecs passagers sont relancés ; un contrôle en échec arrête la journée immédiatement, avant qu’elle n’atteigne le rapport.",
      "Les vérifications lancent Airflow pour de vrai : une source qui échoue deux fois, une qui ne répond jamais, une offre datée dans le futur, un lundi presque vide, et des rattrapages via le scheduler."
    ],
    "checks": [
      "Le rattrapage complet de 84 jours sur l’ordinateur portable : 84 passages sur 84, 588 tâches, 0 relance, chaque table identique à un passage direct.",
      "Le lancer a révélé une situation de concurrence SQLite « database is locked » dans l’ordre du rattrapage ; corrigée. check.sh 8 sur 8 ; l’interface vérifiée dans Chrome."
    ],
    "liveLabel": "Voir l’exécution enregistrée",
    "shots": {
      "airflow-job-report-1": "Le DAG dans l’interface d’Airflow après le rattrapage de 84 jours : chaque tâche en vert, 0 passage en échec.",
      "airflow-job-report-2": "Une page de rapport hebdomadaire écrite par le DAG lors d’une exécution enregistrée, avec les offres d’exemple : semaine du 30 novembre 2026.",
      "airflow-job-report-3": "La page de relecture : les vérifications et les rattrapages de 88 et 84 jours par l’ordonnanceur, pas à pas."
    }
  },
  "damn-vulnerable-guild": {
    "skill": "Tests d’intrusion",
    "tagline": "Un site de guilde à dix failles volontaires, avec write-ups et règles Semgrep.",
    "summary": [
      "Injection SQL, MD5 sans sel, XSS stockée, injection de template, traversée de répertoires, injection de commandes, fichiers de sauvegarde pickle, une clé de session codée en dur, une redirection ouverte et une vérification du propriétaire manquante. Chacune a un write-up (ce que c’est, comment l’exploiter, l’impact, la correction) et une règle Semgrep avec son propre test.",
      "Un script d’exploitation attaque les deux builds. Il ne tourne que sur 127.0.0.1 et refuse toute autre adresse."
    ],
    "checks": [
      "Sur l’ordinateur portable : 10 exploits sur 10 ont fonctionné sur le build vulnérable et 0 sur 10 sur le build corrigé.",
      "Semgrep a signalé 11 lignes marquées sur 11 et rien dans le build corrigé ; 8 tests unitaires."
    ],
    "liveLabel": "Voir les résultats",
    "shots": {
      "damn-vulnerable-guild-1": "Le tableau des résultats : chaque faille, le résultat de l’exploit sur le build vulnérable en rouge, le même exploit qui échoue sur le build corrigé en vert, et la règle Semgrep."
    }
  },
  "chilean-localization": {
    "skill": "Outils de traduction",
    "tagline": "Un jeu open source traduit en espagnol du Chili avec un glossaire, une mémoire et OmegaT.",
    "summary": [
      "Un utilisateur chilien de GNOME Mines reçoit aujourd’hui la traduction en espagnol d’Espagne, avec usted et des mots propres à l’Espagne. Cette traduction es_CL utilise tú et les mots qu’emploient les Chiliens, faite comme travaille une équipe de localisation : un glossaire de 21 termes, des mémoires de traduction, un projet OmegaT et un guide de style.",
      "Des vérifications automatiques font respecter le glossaire dans tout le fichier et cherchent les formes propres à l’Espagne ; OmegaT reconstruit la traduction à partir de la seule mémoire."
    ],
    "checks": [
      "80 entrées, toutes traduites, 52 segments sur 81 différents de l’espagnol d’Espagne ; glossaire utilisé 71 fois avec 0 oubli.",
      "Sur l’ordinateur portable, OmegaT a rempli 80 entrées sur 80 à partir de la mémoire en 1,4 s ; les captures d’écran ont été refaites depuis le vrai jeu."
    ],
    "liveLabel": "Voir avant et après",
    "shots": {
      "chilean-localization-1": "GNOME Mines qui demande en espagnol du Chili s’il faut commencer une nouvelle partie.",
      "chilean-localization-2": "La page avant/après : l’écran de taille du plateau en espagnol d’Espagne et dans cette traduction."
    }
  },
  "stream-schedule": {
    "skill": "WordPress",
    "tagline": "Un bloc WordPress qui montre quand un streamer est en direct, dans le fuseau du visiteur.",
    "summary": [
      "Un bloc dynamique : le serveur dessine la semaine, une ligne « Live now » ou le prochain stream avec un compte à rebours, et la page fonctionne sans JavaScript. Un script de 3 KB garde la ligne à jour et ajoute chaque stream à l’heure du visiteur. Les streams qui passent minuit et les changements d’heure été/hiver sont gérés.",
      "Les règles horaires sont écrites deux fois, en PHP et en JavaScript, et les deux donnent la même réponse sur 3 000 cas aléatoires, dont 40 % proches d’un changement d’heure. Le bloc ajoute moins de 1 ms à une page."
    ],
    "checks": [
      "Les normes de codage WordPress, 9 tests PHP et 8 tests JavaScript, la vérification croisée et 18 vérifications dans WordPress 7.2, dans Docker.",
      "10 vérifications dans le vrai éditeur dans Chrome : le bloc ajouté depuis l’outil d’insertion, deux streams saisis, Aperçu, publication, et un visiteur à Manille qui voit les heures de Manille."
    ],
    "liveLabel": "Ouvrir WordPress avec le bloc",
    "shots": {
      "stream-schedule-1": "Le bloc dans l’éditeur WordPress avec deux streams et sa barre latérale.",
      "stream-schedule-2": "La page publiée pour un visiteur à Manille : Live now, et chaque stream à l’heure de Manille.",
      "stream-schedule-3": "WordPress fonctionnant dans l’onglet du navigateur avec l’extension : le programme de démonstration affiche Live now.",
      "stream-schedule-4": "La page de démonstration dans l’éditeur de blocs du WordPress de l’onglet, avec les quatre diffusions du bloc."
    }
  },
  "docs-site": {
    "skill": "Rédaction technique",
    "tagline": "La documentation de 26 de ces projets, avec un tutoriel dont chaque sortie est réelle.",
    "summary": [
      "Une page par projet, faite à partir de son README, un tutoriel complet qui attrape un modèle cassé avant que les joueurs ne le voient, et une référence d’API pour une API HTTP, une API Python à partir de ses docstrings et une ressource Kubernetes à partir de sa CRD.",
      "Chaque commande du tutoriel et de la référence HTTP est exécutée pendant la construction du site et sa sortie réelle est écrite dans la page ; une commande qui échoue arrête la construction. MkDocs en mode strict, rien n’est chargé depuis d’autres sites web."
    ],
    "checks": [
      "Reconstruit sur l’ordinateur portable à partir des projets dans leur état actuel : check.py 11 sur 11, 14 commandes du tutoriel et 9 commandes HTTP exécutées pour de vrai.",
      "5 sur 5 dans Chrome sur le site publié : chaque projet listé, le tutoriel, la recherche, rien venant d’autres sites web."
    ],
    "liveLabel": "Lire la documentation",
    "shots": {
      "docs-site-1": "La page d’accueil du site de documentation avec son tableau des projets."
    }
  },
  "preguntale-al-codigo": {
    "skill": "LlamaIndex",
    "tagline": "Interrogez le code du travail chilien en espagnol courant ; l’article vient mot pour mot.",
    "summary": [
      "Le Código del Trabajo est téléchargé depuis LeyChile, découpé en ses 737 articles et indexé avec LlamaIndex et BM25 avec un racinisateur espagnol. Une table d’environ 40 mots courants ajoute le terme propre au code, donc vacaciones trouve aussi feriado.",
      "La réponse est toujours le texte même de la loi avec son numéro d’article, jamais une paraphrase, et rien n’a besoin d’un modèle de langage, d’un GPU ou d’une API payante."
    ],
    "checks": [
      "Sur l’ordinateur portable : la loi téléchargée le jour même (737 articles), le bon article en premier pour 19 questions sur 43, parmi les trois premiers pour 28.",
      "Le lancer a révélé des notes de marge dans le texte cité ; corrigé. 9 vérifications dans Chrome : la question sur les vacances obtient l’Art. 67."
    ],
    "liveLabel": "Poser une question dans le navigateur",
    "shots": {
      "preguntale-al-codigo-1": "La question sur les vacances, avec comme réponse l’article 67 du code du travail.",
      "preguntale-al-codigo-2": "Le moteur, qui tourne dans le navigateur avec Pyodide, répond à la question des vacances avec l’Art. 67."
    }
  },
  "air-drums": {
    "skill": "Vision par ordinateur",
    "tagline": "Une batterie dont on joue dans le vide devant sa webcam.",
    "summary": [
      "Six pads sont suspendus au-dessus de l’image de la caméra. La page trouve vos mains en mouvement, en suit jusqu’à deux, et joue un pad quand une main le frappe, plus fort quand elle va plus vite. La vision est écrite de zéro : aucune bibliothèque de vision ni modèle entraîné, et l’image ne quitte jamais la page.",
      "Un batteur généré joue un rythme connu, ce qui permet aux tests de compter chaque coup manqué et chaque coup en trop. Il joue aussi pour les visiteurs sans caméra."
    ],
    "checks": [
      "13 tests : 30 rythmes entendus de 20 à 90 images par seconde avec du bruit, aucun coup manqué, aucun en trop.",
      "15 vérifications dans Chrome sur la page publiée ; le chemin caméra est alimenté par un clip généré, pas par une caméra.",
      "Pas encore essayé avec une vraie caméra et de vraies mains. A11y Sheriff : 0 problème."
    ],
    "liveLabel": "Jouer de la batterie",
    "shots": {
      "air-drums-1": "Ce que voit l’ordinateur : les pixels modifiés en jaune, des cadres autour, et les deux mains suivies.",
      "air-drums-2": "Le chemin caméra avec deux pads frappés et la liste des derniers coups."
    }
  },
  "taqueria": {
    "skill": "Microservices",
    "tagline": "Une commande de tacos à travers six services : terminée ou annulée, jamais à moitié faite.",
    "summary": [
      "Un service exécute chaque commande comme une saga de cinq étapes entre le garde-manger, les paiements, la cuisine et la livraison. Chacun d’eux peut dire non, perdre sa réponse après avoir fait le travail, ou le service qui gère la commande peut être tué en plein milieu. Chaque service a sa propre base de données, et un audit compare tous leurs comptes.",
      "Mesuré avec 15 % des réponses perdues et le service des commandes qui se tue lui-même à 1 % de ses étapes : 1 000 commandes, 936 appels répétés, 104 plantages, et l’argent et le stock concordent exactement. Le même passage sans clés de requête a facturé 125 commandes deux fois. Ses traces apparaissent dans Boss Bars."
    ],
    "checks": [
      "34 vérifications sur l’ordinateur portable et sur le runner GitHub Actions : une preuve dans les deux modes, la page en direct dans Chrome avec un plantage et des réponses perdues, et les six services qui apparaissent dans Boss Bars.",
      "15 tests unitaires de la saga et de l’audit, dont une saga arrêtée et relue après chaque étape.",
      "Tous les services tournent sur un seul ordinateur ; les paiements sont un substitut qui écrit une ligne. A11y Sheriff : 0 problème."
    ],
    "liveLabel": "Regarder le passage enregistré",
    "shots": {
      "taqueria-1": "La page en direct : les tuiles de l’audit, les dernières commandes avec leurs cinq étapes, et les molettes qui cassent des choses.",
      "taqueria-2": "La page d’enregistrement à la fin d’un passage avec deux plantages : l’argent et le stock concordent."
    }
  },
  "packet-zoo": {
    "skill": "Réseaux",
    "tagline": "Un serveur DNS écrit de zéro, un traceroute avec carte du monde et un labo WireGuard.",
    "summary": [
      "zoodns est un serveur faisant autorité et un résolveur récursif : il lit et écrit lui-même les messages DNS, suit les renvois depuis la racine, trouve les serveurs de noms fournis sans glue, et répond en UDP et en TCP, en marquant une réponse trop grande pour UDP pour que le client redemande en TCP. hops est un traceroute qui n’a pas besoin de droits administrateur sous Linux ni sous Windows, et la carte place chaque routeur à l’aide d’une base d’adresses IP gratuite et marque les lieux que le temps d’aller-retour exclut.",
      "Le write-up sur WireGuard parcourt un tunnel capturé champ par champ, et une lecture maison de la poignée de main Noise retrouve la clé et l’horodatage à partir des octets capturés."
    ],
    "checks": [
      "Sur le vrai Internet, le résolveur, partant des serveurs racine, a donné les mêmes réponses que 1.1.1.1 pour 6 noms sur 6 ; hops sous Windows a donné le même résultat que tracert.",
      "29 vérifications de labo sur 29 dans Docker et la carte dans Chrome ; le lancer ici a révélé et corrigé une bande dessinée à travers l’Asie et une vérification instable."
    ],
    "liveLabel": "Ouvrir la carte des routes",
    "shots": {
      "packet-zoo-1": "La carte des routes avec une route de test à travers le Pacifique, un saut marqué en rouge, et le tableau des sauts."
    }
  },
  "one-command-lab": {
    "skill": "Ansible",
    "tagline": "Une commande Ansible met sur trois serveurs Ubuntu neufs jeu, supervision et sauvegardes.",
    "summary": [
      "Un petit jeu de dés sous systemd avec son propre utilisateur, Prometheus qui collecte les métriques de chaque serveur avec cinq règles d’alerte, et des sauvegardes restic quotidiennes vers un serveur de sauvegarde qui n’autorise que le transfert de fichiers. Un second passage ne change rien, et restore.yml restaure les données.",
      "Il est testé sur trois conteneurs qui jouent le rôle de serveurs neufs : les playbooks s’exécutent via SSH, puis 18 vérifications, dont celle que l’alerte GameServerDown se déclenche quand le jeu s’arrête et disparaît quand il revient."
    ],
    "checks": [
      "18 sur 18 lors des 6 derniers passages d’affilée sur l’ordinateur portable ; première installation en 91 à 104 s, alerte en 17 à 19 s.",
      "Ouvert : 2 passages sur 9 sur l’ordinateur portable se sont arrêtés quand le jeu n’a pas répondu à la première requête après la seconde installation ; la cause n’est pas encore trouvée."
    ],
    "liveLabel": "Voir l’exécution enregistrée",
    "shots": {
      "one-command-lab-1": "Le Prometheus du labo répond que GameServerDown se déclenche après l’arrêt du serveur de jeu.",
      "one-command-lab-2": "La page de relecture : trois serveurs configurés par Ansible et les 18 vérifications, pas à pas."
    }
  },
  "break-fix-dojo": {
    "skill": "Administration Linux",
    "tagline": "Vingt machines Linux cassées. Vous recevez un shell root et une histoire.",
    "summary": [
      "Chaque énigme est un conteneur avec une seule chose qui ne va pas : un disque plein que personne ne voit, un fichier supprimé qui occupe encore de la place, un fichier pid périmé, une faute de frappe dans sudoers. La commande check vous dit quand la machine est réparée, puis pourquoi elle était cassée.",
      "Chaque énigme est prouvée par un test : cassée au départ, réparée par sa solution. Dix refusent aussi une mauvaise correction tentante comme chmod 777 ou lancer le service en root. Les solutions ne sont pas dans l’image."
    ],
    "checks": [
      "20 énigmes sur 20 prouvées sur l’ordinateur portable et sur le runner GitHub Actions ; 10 mauvaises corrections refusées.",
      "18 vérifications : une énigme jouée dans le shell, puis la page du catalogue dans Chrome.",
      "Un conteneur n’est pas une machine complète : pas de systemd, de paramètres du noyau ni de vrais disques. A11y Sheriff : 0 problème."
    ],
    "liveLabel": "Lire les énigmes",
    "shots": {
      "break-fix-dojo-1": "La page du catalogue avec une énigme, ses indices et sa ligne de preuve.",
      "break-fix-dojo-2": "L’énigme 07, « The database moved », avec un indice et l’explication ouverts."
    }
  },
  "terremoto": {
    "skill": "AWS serverless",
    "tagline": "Un système d’alerte serverless pour les séismes au Chili, avec une page de carte.",
    "summary": [
      "Toutes les quelques minutes, une planification EventBridge lance une fonction Lambda qui lit le flux de l’USGS, écrit une alerte avec un court résumé en espagnol pour chaque nouveau séisme au Chili et se souvient de ce qu’elle a déjà envoyé. La page de carte est servie depuis S3 et dessine les séismes sur un simple contour SVG du Chili, colorés selon la profondeur.",
      "Tout est en Terraform et a tourné sur LocalStack dans Docker, pas sur le vrai AWS, avec un échantillon enregistré du flux USGS (30 jours, 22 séismes, 12 au Chili). L’étape de résumé peut utiliser un gabarit ou un modèle local gratuit ; Qwen2.5 3B a ajouté à chaque résumé des affirmations que les données ne soutiennent pas, sur un CPU comme sur le GPU de l’ordinateur portable, donc le gabarit reste le choix par défaut."
    ],
    "checks": [
      "11 vérifications sur 11 sur LocalStack à partir de zéro, sous Linux et sur un ordinateur portable Windows : apply en 14,0 s sous Linux (26,1 s sur l’ordinateur portable), 12 alertes pour les 12 séismes au Chili, aucune répétée au second passage, et la planification a réécrit seule les données de la carte 55 s après leur suppression (40 s sur l’ordinateur portable).",
      "14 tests hors ligne. Une fois contre le flux USGS en direct sur l’ordinateur portable : la fonction a lu 1 séisme dans la région, en Argentine, donc elle a écrit 0 alerte, comme une requête directe.",
      "Qwen2.5 3B sur Ollama a écrit 12 résumés : 44,1 s chacun sur un CPU dans le cloud, 1,3 s chacun sur le GPU de l’ordinateur portable (34 fois plus vite), et 12 sur 12 disaient toujours qu’il n’y avait pas de dégâts. Pas lancé contre le vrai AWS ; Bedrock est écrit mais jamais appelé ; CloudFront est écrit mais pas appliqué."
    ],
    "liveLabel": "Ouvrir la carte enregistrée",
    "shots": {
      "terremoto-1": "La page de carte servie par le site S3 de LocalStack : des séismes dans le nord et le centre du Chili avec leurs résumés en espagnol.",
      "terremoto-2": "Tous les séismes du mois dans la région, y compris ceux en Argentine et en Bolivie."
    }
  },
  "jobatlas": {
    "skill": "Bases de données vectorielles",
    "tagline": "Des offres d’emploi tech sous forme de carte, cherchées par le sens.",
    "summary": [
      "Chacune des 596 vraies offres de Get on Board devient un vecteur de 256 nombres sur le CPU, avec un modèle livré dans un paquet Python. L’outil en ligne de commande les stocke dans Qdrant et cherche par le sens, avec des filtres par pays, type de télétravail, niveau et salaire.",
      "Demandez « protect the company from hackers » et les postes en sécurité arrivent en tête, alors qu’aucun ne dit « hackers ». Sur 12 questions en mots simples, la recherche vectorielle obtient une précision à 10 de 0,66 et la recherche par mots-clés BM25 0,34 ; un modèle MiniLM multilingue obtient 0,76. La page statique fait la même recherche dans le navigateur : un portage du tokenizer et de l’embedder, vérifié contre Python. Les questions ont été écrites pour ce projet, ce n’est pas un benchmark public."
    ],
    "checks": [
      "see_it_run.py : Qdrant dans Docker, recherches filtrées, l’évaluation et la page dans Chromium ; 11 vérifications sur 11. La page et Qdrant ont donné des listes top-10 identiques pour 8 questions sur 12 ; les 4 autres ne diffèrent que par des échanges d’offres dont les scores sont à moins de 0,001 d’écart.",
      "14 tests Python avec Qdrant en mode local ; le tokenizer du navigateur donne le même résultat que celui de Python sur 618 textes sur 618. Une recherche Qdrant prend 2,60 ms en médiane sur une machine de build Linux et 14,71 ms sur l’ordinateur portable Windows. Pas lancé sous macOS."
    ],
    "liveLabel": "Chercher dans la carte",
    "shots": {
      "jobatlas-1": "La carte des 596 offres en 12 régions, nommées d’après leurs compétences les plus typiques.",
      "jobatlas-2": "La recherche « games plus security » : les offres les plus proches sont des postes en sécurité, numérotés sur la carte.",
      "jobatlas-3": "La recherche « build iPhone and Android apps », en télétravail seulement."
    }
  },
  "eval-arena": {
    "skill": "Évaluation de LLM",
    "tagline": "Les mêmes tâches pour plusieurs modèles : notées, chronométrées et votées à l’aveugle.",
    "summary": [
      "Une petite interface envoie une tâche via le SDK Anthropic ou le SDK OpenAI et enregistre la réponse, ses tokens, son temps et le temps jusqu’au premier token. Quarante tâches écrites pour le projet sont notées par du code : calcul, étiquettes, champs JSON, fonctions Python exécutées contre des tests dans un processus séparé, et règles de format.",
      "Le passage enregistré a envoyé les 40 tâches à quatre modèles gratuits dans Ollama sur un CPU dans le cloud : qwen3-0.6b a obtenu 0,71, smollm2-360m 0,35, sans aucun appel en échec. Les mêmes 40 tâches ont ensuite tourné sur le GPU de l’ordinateur portable via les deux SDK : les 160 réponses ont reçu la même note par chacun, et la réponse médiane a pris de 0,11 à 0,12 s contre 0,80 à 2,08 s sur le CPU. Aucune API payante n’a été appelée. La page rejoue le passage sur CPU comme un vote à l’aveugle entre deux réponses, les noms n’étant montrés qu’après le vote, avec un classement Elo tiré des votes."
    ],
    "checks": [
      "19 tests Python, dont les 40 tâches via les deux SDK contre un serveur de substitution, avec chaque note à 1,0.",
      "see_it_run.py dans Chromium : 15 vérifications sur 15 sur l’ordinateur portable avec les quatre modèles en direct dans Ollama ; 11 sur 11 sans Ollama.",
      "Les classements du vote à l’aveugle ne sont pas encore produits : il faut une personne pour voter. Pas lancé : macOS, toute API payante."
    ],
    "liveLabel": "Voter sur les réponses",
    "shots": {
      "eval-arena-1": "Une paire à l’aveugle sur une tâche de code : deux réponses côte à côte, sans nom de modèle, et les boutons de vote.",
      "eval-arena-3": "Le classement : score par type de tâche, temps médian, temps jusqu’au premier token, tokens par seconde et coût pour quatre modèles locaux.",
      "eval-arena-4": "Réponses à la tâche de code merge-ranges avec leurs notes et les résultats des tests."
    }
  },
  "github-archaeology": {
    "skill": "BigQuery",
    "tagline": "Du SQL BigQuery qui fouille les événements GitHub.",
    "summary": [
      "Sept requêtes BigQuery Standard SQL sur la table des événements de GH Archive : l’activité des bots, quand les gens poussent du code, les dépôts les plus étoilés, combien de temps les pull requests fusionnées ont attendu, les dépôts restés silencieux pendant des semaines puis revenus, les mots des messages de commit et les délais de fermeture des issues.",
      "Le rapport montre deux vrais jours de GH Archive (10 et 11 septembre 2024, 48 fichiers horaires, 9 925 745 événements), pas un mois. Le SQL BigQuery, inchangé, a tourné sur DuckDB via sqlglot sur un ordinateur portable, ni sur BigQuery ni sur son émulateur. Sur deux jours, la requête « déterrés » n’a rien à trouver."
    ],
    "checks": [
      "11 vérifications sur 11 sur 112 159 événements inventés : colonnes du chargeur, les 7 requêtes traduites, résultats égaux au générateur, page du rapport remplie.",
      "529 139 événements inventés : 8 résultats égaux sur 8, 12 dépôts silencieux plantés trouvés sur 12, les 7 requêtes en 0,77 s au total.",
      "Deux vrais jours (5,05 GB compressés en gzip) : 6 groupes de résultats sur 6 égaux à un recomptage sans SQL ; passage complet en 460,7 s. Pas lancé sur BigQuery ni sur l’émulateur BigQuery, et aucun mois entier n’a été lu."
    ],
    "liveLabel": "Ouvrir le rapport (deux vrais jours)",
    "shots": {
      "github-archaeology-1": "Les 20 dépôts les plus étoilés sur GitHub les 10 et 11 septembre 2024, d’après de vrais fichiers GH Archive."
    }
  },
  "every-chess-move": {
    "skill": "Apache Spark",
    "tagline": "Chaque coup d’un mois d’échecs en ligne, compté par Spark.",
    "summary": [
      "Spark lit un fichier mensuel de parties au format de la base ouverte de Lichess, le découpe en parties entières en parallèle, retire les commentaires d’horloge et de moteur et compte chaque coup : les cases où vont les pièces, combien de fois le joueur le mieux classé gagne par rapport à ce que prévoit la formule Elo, les ouvertures, les finales et la pièce qui donne le mat.",
      "Le rapport montre toutes les parties standard classées jouées sur lichess.org en janvier 2013 : 121 332 parties et 8 155 187 coups, comptés par Spark en 11,7 s sur 16 cœurs dans un conteneur Linux. Les 9 groupes de comptes ont été vérifiés avec python-chess, qui a rejoué les parties séparément. Seul ce mois-là a été traité."
    ],
    "checks": [
      "13 vérifications sur 13 sur 2 000 parties inventées : décompression, nombres de parties et de coups, 8 groupes de comptes égaux à python-chess, page du rapport remplie.",
      "20 000 parties inventées : 8 groupes de comptes sur 8 égaux à python-chess. Vrai fichier de janvier 2013 : 9 groupes sur 9 égaux.",
      "Pas lancé : aucun mois après janvier 2013, ni Spark directement sous Windows (les passages sur l’ordinateur portable étaient dans un conteneur Linux)."
    ],
    "liveLabel": "Ouvrir le rapport de janvier 2013",
    "shots": {
      "every-chess-move-1": "Carte de chaleur de la case d’arrivée de chaque coup joué dans les parties classées de Lichess en janvier 2013."
    }
  },
  "lakehouse-of-loot": {
    "skill": "Databricks",
    "tagline": "Des logs de jeu sales en entrée, des tables Delta propres et une liste de bots en sortie.",
    "summary": [
      "Les logs inventés d’un petit jeu en ligne (3 204 868 lignes, avec des copies, des lignes cassées, deux formats d’heure et des arrivées tardives) passent par des tables Delta Lake bronze, silver et gold. Silver garde exactement une ligne par événement réel, les lignes cassées sont mises de côté avec une raison, et relancer l’ingestion n’ajoute rien.",
      "Un modèle Spark MLlib cherche ensuite les 100 bots plantés. Avec seulement des caractéristiques de timing, il trouve 31 des 34 bots mis de côté et signale 5 personnes par erreur, contre 18 trouvés par une règle écrite à la main ; l’or que les joueurs signalés ont envoyé mène aux 6 comptes mules plantés. Le modèle avec les 12 caractéristiques obtient un score parfait, ce qui dit seulement que les bots inventés sont faciles à distinguer. Il a tourné sur Delta Lake avec Spark en local dans un conteneur Linux ; Databricks lui-même n’a pas été utilisé."
    ],
    "checks": [
      "14 vérifications sur 14 : chaque couche recomptée en Python simple à partir des fichiers bruts, une relance n’ajoute rien, time travel, mules plantées trouvées. 6 tests.",
      "Passage en taille réelle : 3 204 868 lignes en entrée, 3 166 873 événements uniques en sortie, 6 438 rejets, 76,4 s pour tout le pipeline sur 16 cœurs Spark (ordinateur portable, conteneur Linux).",
      "Pas lancé : Databricks, Auto Loader, Unity Catalog, Delta Live Tables, plus d’une machine ou plus de 1 000 joueurs."
    ],
    "liveLabel": "Ouvrir le rapport du passage",
    "shots": {
      "lakehouse-of-loot-1": "Précision et rappel de trois façons de trouver les bots plantés : toutes les caractéristiques, seulement celles de timing, et une règle écrite à la main."
    }
  },
  "patch-notes-search": {
    "skill": "Elasticsearch",
    "tagline": "Vingt-deux ans de notes de patch de jeux, trouvées même avec une faute de frappe.",
    "summary": [
      "Les journaux de modifications de cinq jeux open source (OpenTTD, Warzone 2100, FreeOrion, OpenRCT2, OpenLoco), écrits de quatre façons différentes, deviennent 16 691 entrées consultables de 2004 à 2026. Chaque mot d’une recherche peut avoir une ou deux lettres fausses ; les mots exacts et les phrases entières restent en tête, et le moteur propose « did you mean ».",
      "Les résultats se filtrent par jeu, type de changement et année, avec un compte pour chacun. Le même code tourne sur Elasticsearch 9.5.7 et sur OpenSearch 2.19.1 via les points d’accès REST qu’ils ont en commun ; la page publiée rejoue un enregistrement de vraies recherches faites sur Elasticsearch."
    ],
    "checks": [
      "see_it_run.py sur l’ordinateur portable : 18 vérifications sur 18 avec OpenSearch et 17 sur 17 avec Elasticsearch. Les 16 691 entrées sont indexées en environ 1 s.",
      "Banc d’essai des fautes de frappe : le mot voulu dans le top 10 pour 23 fautes sur 24, 1 sur 24 sans tolérance aux fautes ; « did you mean » avait raison pour 21 sur 24. Pareil sur les trois passages machine et moteur.",
      "13 tests, dont 7 contre un vrai moteur. Une recherche a pris 6 ms en médiane dans OpenSearch sur une machine de build Linux. Pas lancé : un service Elasticsearch ou OpenSearch hébergé."
    ],
    "liveLabel": "Regarder les recherches enregistrées",
    "shots": {
      "patch-notes-search-1": "Une recherche avec la faute « multipalyer desync » : douze entrées trouvées et « did you mean multiplayer desync »."
    }
  },
  "honeypot-chile": {
    "skill": "Opérations de sécurité",
    "tagline": "Un honeypot SSH, Telnet et web avec des règles Sigma reliées à MITRE ATT&CK.",
    "summary": [
      "Trois portes qui ne font qu’écouter : un serveur SSH avec un faux shell, une connexion Telnet de routeur et une page de connexion web de routeur. Rien de ce que tape un visiteur n’est exécuté, et chaque tentative est une ligne JSON.",
      "18 règles Sigma, dont 3 qui comptent les événements par adresse dans le temps, transforment ces lignes en alertes marquées avec des techniques ATT&CK. Une page de carte rejoue le passage enregistré : d’où venait chaque attaquant, ce qu’il a tapé et quelle règle s’est déclenchée.",
      "Chaque attaquant était simulé : neuf conteneurs sur un réseau sans route vers Internet, avec des lieux inventés sur la carte. Il n’a pas tourné sur un vrai serveur ouvert sur Internet."
    ],
    "checks": [
      "27 vérifications sur 27 dans see_it_run.py sous Linux et sur un ordinateur portable Windows : 9 attaquants simulés sur 9 déclenchent exactement les règles attendues, 24 alertes venant de 16 règles d’alerte sur 16, 0 alerte venant d’autres adresses. 35 tests unitaires ; la page vérifiée dans Chromium.",
      "pySigma 2.4.0 a lu les 18 règles avec 0 erreur. Les requêtes qu’il a produites, lancées dans Elasticsearch 9.5.7 sur les 161 événements enregistrés, ont trouvé les mêmes adresses d’attaquants que l’évaluateur Python : 16 règles ES|QL sur 16, 13 règles Lucene à événement unique sur 13.",
      "Pas lancé : un vrai serveur ouvert sur Internet, des lieux tirés du vrai fichier DB-IP, les requêtes dans un Elasticsearch chargé avec d’autres logs."
    ],
    "liveLabel": "Rejouer le passage enregistré",
    "shots": {
      "honeypot-chile-1": "La carte au tiers du passage : des arcs depuis les lieux inventés des attaquants jusqu’au honeypot, avec ses alertes et ses commandes listées à côté.",
      "honeypot-chile-2": "Chaque attaquant simulé avec les règles Sigma qu’il a déclenchées, et les techniques ATT&CK que couvrent ces règles."
    }
  },
  "iam-escape-room": {
    "skill": "Sécurité cloud (IAM)",
    "tagline": "Six niveaux AWS IAM cassés exprès : échappez-vous de chacun, puis réparez-le.",
    "summary": [
      "Chaque niveau est une vraie erreur IAM écrite en Terraform : un Allow avec NotAction, PutUserPolicy sur tous les utilisateurs, un rôle qui fait confiance à n’importe qui, et trois autres. Pour chacun, il y a un exploit qui atteint un drapeau qu’il ne devrait pas atteindre, une correction dans le même Terraform et une règle de scanner qui trouve l’erreur avant.",
      "Il tourne sur moto avec l’application de l’IAM activée, pas sur le vrai AWS ; LocalStack community a été essayé d’abord et n’applique pas l’IAM. La page rejoue un passage enregistré, niveau par niveau."
    ],
    "checks": [
      "30 vérifications sur 30 en une commande sous Linux (21,7 s) et sur un ordinateur portable Windows (25,2 s) : 6 niveaux sur 6 franchis tant qu’ils sont cassés, 6 sur 6 bloqués après la correction, trouvailles du scanner 6 puis 0.",
      "8 tests hors ligne du scanner. Le premier passage sous Windows a pris 506,5 s parce que les clients essayaient d’abord localhost en IPv6 ; les diriger vers 127.0.0.1 a réglé le problème.",
      "Pas lancé contre le vrai AWS (rien n’a été créé dans aucun compte), ni sous macOS."
    ],
    "liveLabel": "Regarder l’évasion enregistrée",
    "shots": {
      "iam-escape-room-1": "Le niveau 1 dans la rediffusion : l’autorisation NotAction, la transcription de l’exploit et le drapeau qu’il a lu.",
      "iam-escape-room-2": "Niveau 4 : un rôle dont la politique de confiance permet à n’importe qui de l’assumer."
    }
  },
  "tiny-corp": {
    "skill": "Windows Server et Active Directory",
    "tagline": "Un petit domaine Active Directory en PowerShell, avec une attaque en quatre étapes.",
    "summary": [
      "Des scripts PowerShell sont écrits pour construire une forêt isolée : 22 personnes dans cinq services, des groupes reliés à la manière AGDLP, le tier 0 tenu à part, et un mot de passe aléatoire pour chaque compte. La logique de l’annuaire est séparée dans une couche de plan qui tourne et est testée sans contrôleur de domaine.",
      "Quatre erreurs courantes sont ajoutées exprès (un compte de service Kerberoastable, un utilisateur sans pré-authentification Kerberos, un mot de passe dans une description, et des droits de réinitialisation du helpdesk sur les admins). Le récit les enchaîne d’un compte ordinaire jusqu’à Domain Admin et donne la correction de chacune.",
      "Le 2026-12-15, le laboratoire a été construit pour de vrai sur deux VM Hyper-V : Windows Server 2025 comme contrôleur de domaine et un poste Windows 11 joint au domaine, avec les 27 comptes et les quatre faiblesses vérifiés par rapport au plan. Les attaques n’ont pas été lancées."
    ],
    "checks": [
      "15 tests du plan sur 15 passent sous PowerShell 7, Windows PowerShell 5.1 et Pester 6.3.0 ; les deux secrets volontairement faibles tombent dans la liste générée de 112 mots.",
      "La page statique dessine les 22 personnes, 9 groupes, 4 faiblesses et le chemin d’attaque en 4 étapes, vérifiée 7 sur 7 dans Chromium.",
      "Construction réelle : la forêt promue en 157 s, le poste joint en 77 s, 13 OU, 9 groupes et 27 comptes comme prévu ; elle a trouvé 3 bogues que les tests avaient manqués, chacun corrigé avec un test. Pas lancé : les attaques."
    ],
    "liveLabel": "Voir le domaine et le chemin d’attaque",
    "shots": {
      "tiny-corp-1": "Le domaine d’un coup d’œil : nombres de personnes, de comptes admin, de groupes, d’OU, de comptes de service et d’entrées de la liste de mots.",
      "tiny-corp-2": "Les quatre faiblesses volontaires, chacune avec sa technique ATT&CK et sa correction."
    }
  },
  "tinydreamer": {
    "skill": "Modèles de diffusion",
    "tagline": "Un modèle de diffusion écrit de zéro qui dessine des monstres de 32x32 pixels.",
    "summary": [
      "Le calendrier de bruit, le U-Net avec attention, la boucle d’entraînement, la moyenne glissante des poids et l’échantillonneur sont tous écrits dans le projet, en PyTorch. Il part d’un bruit pur et le retire pas à pas jusqu’à ce qu’il ne reste qu’un monstre.",
      "Les monstres d’entraînement sont dessinés par du code : quatre familles de corps, des yeux, des dents, des cornes et des ailes, toujours symétriques en miroir. Les données sont donc originales, et les règles qu’elles suivent se mesurent sur ce que dessine le modèle."
    ],
    "checks": [
      "Un entraînement sur le GPU d’un ordinateur portable RTX 5090 : 6 472 195 paramètres, 60 000 pas de 256 images en 5 605 s.",
      "64 nouveaux monstres obtiennent 1,000 en symétrie miroir contre 0,006 pour le bruit, 0,974 en fond propre, 7 couleurs contre 6 pour les monstres faits par du code, et aucun n’est une copie des 50 000 monstres d’entraînement.",
      "15 vérifications sur 15 dans tools/see_it_run.py, 11 tests. Un entraînement sur CPU du petit modèle (628 299 paramètres) atteignait 0,822 en symétrie."
    ],
    "liveLabel": "Regarder un dessin enregistré",
    "shots": {
      "tinydreamer-1": "64 monstres dessinés par le modèle à partir du bruit, à côté de monstres faits par du code.",
      "tinydreamer-2": "Huit monstres qui sortent du bruit en 1 000 pas de débruitage.",
      "tinydreamer-3": "La perte d’entraînement qui baisse et le tableau des mesures face aux monstres faits par du code et au bruit."
    }
  },
  "chileno-lm": {
    "skill": "Fine-tuning LoRA",
    "tagline": "¿Tienes novio? devient ¿Tenís pololo? Un adaptateur LoRA pour l’espagnol du Chili.",
    "summary": [
      "Un adaptateur LoRA entraîné avec PEFT sur un Qwen2.5-1.5B-Instruct gelé transforme l’espagnol neutre en espagnol chilien familier : voseo, po, cachai, pololo, pega, carrete, la micro, una luca.",
      "Le jeu de données parallèle a été écrit pour le projet et est sous CC0. Seize de ses soixante-dix modèles de phrases sont mis de côté, et le test note séparément les mots chiliens, la grammaire chilienne et les noms conservés, face à une liste de mots qui ne peut pas changer la grammaire."
    ],
    "checks": [
      "Sur le GPU d’un ordinateur portable RTX 5090, la LoRA entraîne 18 464 768 des 1 543 714 304 paramètres en 307,1 s. Sur 83 phrases mises de côté, le chrF passe de 45,1 pour le modèle de base seul à 83,7, et les réponses exactes de 0 à 44,6 %.",
      "La liste de mots obtient un chrF un peu plus haut (84,5) mais n’écrit aucune grammaire chilienne ; la LoRA en écrit 23 % et garde tous les noms.",
      "13 vérifications sur 13 dans tools/see_it_run.py, 8 tests. Pas encore relu par un locuteur natif chilien."
    ],
    "liveLabel": "Lire chaque phrase de test",
    "shots": {
      "chileno-lm-1": "Les mesures sur le jeu de test mis de côté pour les deux références, le modèle de base seul et le modèle de base avec LoRA.",
      "chileno-lm-2": "Des phrases de test avec leur référence et la sortie du modèle.",
      "chileno-lm-3": "La perte d’entraînement de la LoRA sur le GPU."
    }
  },
  "galaxy": {
    "skill": "CUDA",
    "tagline": "Deux galaxies entrent en collision, chaque étoile attirant toutes les autres.",
    "summary": [
      "La gravité de toutes les paires avec deux noyaux CUDA écrits dans le projet : un naïf et un en tuiles qui partage 256 étoiles à la fois par la mémoire partagée. La même fonction de force tourne sur le CPU, et chaque backend doit correspondre à la référence CPU à un seul thread à 0,1 % près.",
      "Un pas leapfrog conserve l’énergie du système : une collision enregistrée de 8 192 étoiles sur 7 000 pas n’a jamais dérivé de plus de 0,024 %. La page rejoue cet enregistrement et montre les temps CPU contre GPU."
    ],
    "checks": [
      "Sur le GPU d’un ordinateur portable RTX 5090, le noyau en tuiles prend 1 218,992 ms pour un pas de 1 048 576 étoiles (naïf 1 643,200 ms). À 16 384 étoiles il prend 0,288 ms, contre 189,204 ms sur un thread CPU et 57,058 ms sur 24.",
      "Les deux noyaux GPU correspondent à la référence CPU (pire écart relatif 8.121e-06) ; 13 vérifications sur 13 dans tools/see_it_run.py sur l’ordinateur portable.",
      "Pas encore d’enregistrement de 1 million d’étoiles : la page rejoue celui de 8 192 étoiles."
    ],
    "liveLabel": "Rejouer la collision enregistrée",
    "shots": {
      "galaxy-1": "Deux galaxies à disque avant leur rencontre, l’une bleue et l’autre orange.",
      "galaxy-2": "Le premier passage rapproché : des queues de marée arrachées aux deux disques.",
      "galaxy-3": "Le reste fusionné, avec des étoiles projetées tout autour.",
      "galaxy-5": "Le temps par pas selon le nombre d’étoiles : un thread CPU, 24 threads, le noyau GPU naïf et le noyau en tuiles."
    }
  },
  "latam-salary-paper": {
    "skill": "Article de recherche reproductible",
    "tagline": "Un court article sur de vraies offres d’emploi, refait des données brutes en une commande.",
    "summary": [
      "La question : une fois connus le niveau d’un poste et son lieu, ses étiquettes de compétences disent-elles quelque chose de plus sur le salaire affiché ? Les données sont 596 vraies offres de Get on Board issues du projet JobAtlas précédent, dont 216 avec un salaire. Le niveau et le lieu expliquent 0,395 de la variance du logarithme du salaire ; 12 étiquettes de compétences ajoutent 0,033 et ne sont pas significatives ensemble (Wald p = 0,787), et les vraies listes de compétences ne font pas mieux que des listes mélangées (test de permutation p = 0,483).",
      "python reproduce.py lance l’analyse et écrit l’article en HTML et en PDF. Aucun nombre du texte n’est tapé à la main, une deuxième exécution écrit des fichiers identiques octet pour octet, et les vérifications confirment aussi que les affirmations du texte en toutes lettres correspondent toujours aux nombres."
    ],
    "checks": [
      "see_it_run.py : deux reconstructions complètes comparées fichier par fichier, 9 tests unitaires, 9 affirmations du texte vérifiées par rapport aux nombres, et la page HTML dans Chromium ; 24 vérifications sur 24.",
      "prove.py : les 15 nombres du README sont égaux à ceux d’une nouvelle exécution de l’analyse."
    ],
    "liveLabel": "Lire l’article",
    "shots": {
      "paper-1-title": "L’article en HTML : titre, auteur et résumé avec les chiffres principaux.",
      "paper-3-skill-table": "Tableau 3 : effet brut et ajusté, intervalle, valeur p et valeur p de Holm pour chacune des 12 compétences.",
      "paper-4-pdf-pages": "Deux pages de la version PDF, la page de titre et les résultats du rééchantillonnage."
    }
  },
  "truco": {
    "skill": "React Native ou Flutter",
    "tagline": "Le jeu de cartes chilien en Flutter, en ligne de navigateur à navigateur, sans serveur.",
    "summary": [
      "Truco chilien à deux joueurs avec truco, envido, flor et les options des trois 4 jouées dans le sud du Chili. On joue contre l’ordinateur, on se passe un appareil à deux, ou on joue en ligne : l’hôte envoie un code d’invitation, l’invité renvoie un code de réponse, et les deux navigateurs se parlent directement par un canal de données WebRTC.",
      "Le moteur de règles est du Dart pur sans import Flutter, donc le même code tourne dans les tests, dans le navigateur et sur un téléphone. L’hôte garde la seule copie de la partie et n’envoie à l’invité que sa propre vue, si bien que l’invité ne reçoit jamais les cartes de l’hôte."
    ],
    "checks": [
      "44 tests automatisés : 33 pour les règles, 6 pour la simulation et le protocole en ligne, 5 pour les écrans.",
      "3 000 parties contre l’ordinateur (50 039 mains, 345 221 coups) avec 0 erreur de comptabilité des règles en 3,65 s ; le joueur ordinateur a gagné 991 des 1 000 parties contre des coups légaux au hasard.",
      "Version web de release servie en fichiers statiques et vérifiée par tools/see_it_run.py (16 sur 16). Pas encore lancé : une vraie connexion entre deux navigateurs, la page dans un vrai navigateur, l’APK Android (téléchargement du SDK Android bloqué dans l’espace de construction) et la version iPhone (il faut un Mac et un compte Apple payant)."
    ],
    "liveLabel": "Jouer dans le navigateur",
    "shots": {
      "truco-1": "L’écran d’accueil avec les trois façons de jouer et les options de règles.",
      "truco-2": "Une main contre l’ordinateur : la première levée, le journal de la partie et le résultat de l’envido.",
      "truco-3": "Le rival chante truco et le joueur peut répondre quiero, no quiero ou retruco.",
      "truco-4": "Deux joueurs sur un seul appareil : les cartes restent cachées jusqu’à ce que le joueur suivant soit prêt.",
      "truco-5": "La fin d’une main avec les cartes de l’ordinateur révélées."
    }
  },
  "open-source-patches": {
    "skill": "Contributions open source",
    "tagline": "Dix correctifs pour des tickets ouverts de Playwright et Godot, avec test ou vérif de doc.",
    "summary": [
      "Quatre corrections de bogues pour Playwright : les chemins tsconfig pour les fichiers de test .mts et .cts, les clés paths exactes avant les clés avec joker, toHaveJSProperty qui réessaie quand un parent est null, et l’attribut [active] dans toMatchAriaSnapshot. Chacune vient avec un test qui échouait sans le changement ; les fichiers de spécification modifiés passent dans Chromium.",
      "Six corrections de la référence des classes de Godot, écrites d’après le code source du moteur, toutes acceptées par le vérificateur de référence des classes de Godot ; celle de RegEx ajoute un test unitaire, qui passe dans une version compilée de Godot, et une sonde en C de la bibliothèque PCRE2 incluse. La page liste chaque ticket, ses vérifications et son état : préparé, pas encore ouvert."
    ],
    "checks": [
      "see_it_run.py --browser : fichiers de correctif, auteurs, numéros de tickets, données de la page reconstruites à partir des journaux, la page dans Chromium ; 18 vérifications sur 18. L’application de chaque correctif à son commit de base en amont a été vérifiée lors de la construction, pas sur cet ordinateur portable.",
      "prove.py : chaque nombre du README relu dans les journaux de tests enregistrés."
    ],
    "liveLabel": "Voir le suivi",
    "shots": {
      "open-source-patches-1": "Le suivi : 10 correctifs préparés, 0 demande de fusion ouverte, comment les tickets ont été choisis, et les premiers tickets avec leur état.",
      "open-source-patches-2": "Le correctif de toHaveJSProperty ouvert : les vérifications lancées, avec les nouveaux tests qui échouent sans le changement et 66 tests qui passent avec lui.",
      "open-source-patches-3": "Le visualiseur de correctif montrant le changement dans injectedScript.ts et le nouveau test."
    }
  },
  "fan-crm": {
    "skill": "HubSpot",
    "tagline": "Synchronise les abonnés d’une chaîne avec le CRM gratuit de HubSpot et écrit des tâches.",
    "summary": [
      "Une application Python en ligne de commande sur le SDK officiel de HubSpot : elle crée ses propres propriétés de contact, insère ou met à jour les abonnés par lots grâce à un identifiant unique, les range en quatre stades de fans et écrit des tâches et des notes à partir de ses propres règles de suivi, puisque les workflows de HubSpot demandent une offre payante.",
      "Tous les abonnés sont inventés. La page web rejoue une exécution enregistrée contre un faux local de l’API HubSpot, présentée comme un enregistrement ; une exécution contre un vrai compte HubSpot n’a pas encore été faite."
    ],
    "checks": [
      "8 vérifications sur 8 en une commande : 31 tests sur 31, l’enregistrement correspond à une nouvelle exécution appel par appel, données des abonnés marquées comme inventées.",
      "Synchronisation de la semaine 2 : 256 contacts envoyés, 42 tâches et 50 notes en 97 appels d’API ; une synchronisation répétée fait 0 appel. Compte HubSpot réel et test dans un navigateur pas encore faits."
    ],
    "liveLabel": "Regarder l’exécution enregistrée",
    "shots": {
      "fan-crm-1": "Sortie du terminal de la synchronisation de la semaine 2, avec la liste des règles de suivi déclenchées.",
      "fan-crm-2": "Un tableau de contacts en quatre colonnes de stades de fans : New follower, Regular, Superfan, Lapsed."
    }
  },
  "jira-quest": {
    "skill": "Jira",
    "tagline": "Une appli Forge pour Jira qui change les tickets en quêtes de RPG, avec XP et classement.",
    "summary": [
      "Chaque ticket reçoit une valeur d’XP et un rang selon son type, sa priorité et ses points d’histoire. Fermer un ticket rémunère la personne assignée ; le rouvrir reprend l’XP. Une page de projet montre les quêtes ouvertes et le groupe avec niveaux, classes et succès, et un panneau de ticket montre un ticket sous forme de carte de quête.",
      "L’appli est complète mais n’a pas encore été déployée : le déploiement demande une connexion Forge et un site Jira. Les tests et la rediffusion font tourner le code de l’appli contre une API Jira simulée avec des tickets et des personnes inventés, et la page du navigateur utilise le même fichier de règles que l’appli."
    ],
    "checks": [
      "22 tests automatisés : règles du jeu, déclencheur et résolveurs contre une API Jira simulée, copie des règles pour le site et rediffusion.",
      "Exécution de test enregistrée le 2026-12-16 (Jira simulé, données inventées) : 18 événements, 56 appels d’API, 15 écritures de stockage, 1 256 XP versés et 90 repris ; un événement dupliqué n’a rien écrit.",
      "Pas encore lancé : forge lint, le déploiement et l’installation, un vrai site Jira, les écrans dans Jira."
    ],
    "liveLabel": "Rejouer l’exécution de test ou essayer les règles",
    "shots": {
      "jira-quest-1": "Le tableau de quêtes au début du sprint de test enregistré : 14 tickets ouverts (13 quêtes et une épopée) avec rangs et XP, et un groupe vide.",
      "jira-quest-2": "Bram ferme un bogue de rang S, gagne 220 XP, passe au niveau 2 et obtient le succès Dragon Slayer.",
      "jira-quest-3": "Un ticket fermé est rouvert et ses 90 XP sont repris à Ana.",
      "jira-quest-4": "La fin du sprint : seule l’épopée est encore ouverte, et quatre héros figurent au classement.",
      "jira-quest-5": "L’onglet d’essai après la fermeture de trois tickets inventés dans le navigateur."
    }
  },
  "chile-job-market-powerbi": {
    "skill": "Power BI",
    "tagline": "Un rapport Power BI sur de vraies offres tech chiliennes, avec DAX et sécurité par ligne.",
    "summary": [
      "596 vraies offres ouvertes sur Get on Board le 11 décembre 2026 deviennent un schéma en étoile avec une table de liaison pour les compétences. 22 mesures DAX couvrent les comptages, les percentiles de salaire, les rangs de compétences, les primes de salaire et l’intelligence temporelle ; trois rôles de sécurité au niveau des lignes, dont un dynamique sur USERPRINCIPALNAME(), décident quelles offres chaque utilisateur voit.",
      "Chaque mesure est aussi écrite en Python, qui liste la valeur que Power BI devrait afficher pour 10 contextes de filtre. La page statique reconstruit le tableau de bord en JavaScript simple et retrouve les 762 valeurs ; la page dit quelles parties sont Power BI et lesquelles sont la copie du navigateur."
    ],
    "checks": [
      "see_it_run.py : modèle reconstruit à partir de l’instantané brut, 9 tests Python, les mesures du navigateur égales à la référence Python sur 762 valeurs sur 762, et la page dans Chromium pour cinq rôles et segments ; 16 vérifications sur 16.",
      "Version Power BI Desktop : pas encore lancée (Windows seulement) ; BUILD_STEPS.md la compare aux mêmes valeurs attendues."
    ],
    "liveLabel": "Ouvrir le tableau de bord",
    "shots": {
      "dashboard-1": "Le tableau de bord sans rôle : six cartes, les 15 compétences les plus demandées et le salaire mensuel par niveau.",
      "dashboard-3": "Le même tableau de bord vu comme le Country Manager du Pérou, de la Colombie et de l’Équateur : 24 offres.",
      "dashboard-4": "Le tableau des primes de salaire par compétence et la liste des parties qui sont Power BI et de celles qui sont la copie du navigateur."
    }
  },
  "gravity-courier": {
    "skill": "Unity",
    "tagline": "Un jeu de plateforme-réflexion où l’on inverse la gravité pour porter des colis.",
    "summary": [
      "Un projet Unity 6 écrit à la main : les règles vivent dans un assembly sans moteur, en calcul sur nombres entiers, et le jeu, le script de build de l’éditeur et les tests ont chacun leur assembly. Les sprites et les sons sont faits en code.",
      "Un chercheur de trajets explore le vrai code des règles et prouve que les six niveaux peuvent être terminés. La page web rejoue une exécution enregistrée de ces trajets, présentée comme un enregistrement ; la version WebGL d’Unity n’a pas encore été lancée."
    ],
    "checks": [
      "9 vérifications sur 9 en une commande : 28 tests de règles sur 28, les 6 niveaux résolus avec 0 mort, l’enregistrement correspond à une nouvelle exécution pas à pas.",
      "Chercheur de trajets : 231 003 états en 436 ms pour les six niveaux. Version Unity et test dans un navigateur pas encore faits."
    ],
    "liveLabel": "Regarder l’exécution enregistrée",
    "shots": {
      "gravity-courier-1": "Le coursier porte un colis à travers une salle avec des pointes au sol et au plafond.",
      "gravity-courier-2": "Le coursier est la tête en bas sous une corniche dans le niveau Service Shaft."
    }
  },
  "one-button-fishing": {
    "skill": "Godot",
    "tagline": "Un jeu de rythme à un seul bouton : appuyez en rythme pour ferrer le poisson.",
    "summary": [
      "Fait avec Godot 4.3 pour une game jam en solo sur le thème «  un seul bouton  ». Des anneaux se resserrent sur le flotteur en rythme avec la musique ; un appui à 50 ms près est Perfect, à 110 ms près est Good. Trois chansons originales sont synthétisées en Python, et le même fichier de chanson produit la partition des touches.",
      "Il tourne dans l’onglet comme un export WebAssembly à un seul thread, si bien que GitHub Pages peut l’héberger sans en-têtes spéciaux. Les règles sont testées sans écran, et un robot joue au vrai jeu sans écran dans la CI."
    ],
    "checks": [
      "10 vérifications sur 10 en une commande : 10 tests GDScript, le robot attrape chaque poisson sur les 3 chansons, l’export web est à un seul thread et complet.",
      "Robot à 30 ms près : 168 poissons sur 168 en 9 exécutions ; jusqu’à 250 ms d’écart : 50 sur 168. Pas encore ouvert dans un navigateur."
    ],
    "liveLabel": "Jouer dans le navigateur",
    "shots": {
      "one-button-fishing-1": "Le menu avec les trois chansons, la barque et le flotteur au crépuscule.",
      "one-button-fishing-2": "Un poisson pris jaillit de l’eau pendant que des anneaux de touche se resserrent sur le flotteur."
    }
  },
  "roadie": {
    "skill": "Salesforce (Lightning et Apex)",
    "tagline": "Un gestionnaire de tournée pour groupes sur Salesforce : concerts, contrats et argent.",
    "summary": [
      "Roadie est un projet Salesforce DX pour l’édition Developer gratuite. Tournées, salles, concerts et dépenses sont des objets personnalisés ; Apex règle chaque concert (le plus grand du cachet garanti et de la part de la porte sur les recettes de billets) et un déclencheur refuse les doubles réservations, les dates hors tournée et les salles trop remplies. Un tableau de tournée Lightning montre recettes, paiement, dépenses, net et taux de remplissage par tournée.",
      "La page de démonstration fait tourner les vrais composants web Lightning, compilés avec LWC open source, contre une copie JavaScript de la logique Apex sur des données inventées. Ce n’est pas l’enregistrement d’une organisation : les tests Apex et le déploiement vers une organisation Developer Edition n’ont pas encore été lancés."
    ],
    "checks": [
      "see_it_run.py : analyse Apex de 12 fichiers, conversion des métadonnées par la CLI sf (50 fichiers), 14 tests Jest, 5 tests de la copie, une reconstruction de la page identique octet pour octet, et la page dans Chromium ; 21 vérifications sur 21.",
      "prove.py : les 13 nombres du README sont égaux à ceux d’une nouvelle exécution.",
      "Pas encore lancé : les 21 méthodes de test Apex et la couverture, qui demandent une organisation."
    ],
    "liveLabel": "Ouvrir le tableau de tournée",
    "shots": {
      "roadie-1-tour-board": "Le tableau de tournée : trois tournées à gauche, Salt and Static Tour avec ses tuiles d’argent et ses six concerts à droite.",
      "roadie-2-double-booking-refused": "L’ajout d’un deuxième concert le 2 mars est refusé avec le message : «  This tour already has a show on that date.  » (message de l’appli, en anglais).",
      "roadie-3-show-added": "Un concert ajouté le 7 mars ; les tuiles de paiement et de net ont changé.",
      "roadie-4-over-budget": "Winter Coast Run, affiché en dépassement de budget de 600 $."
    }
  },
  "showcase-analytics": {
    "skill": "PostHog",
    "tagline": "PostHog pour ce site, sans données personnelles, avec rapport d’entonnoir et de rétention.",
    "summary": [
      "posthog-js ne tourne que si le build reçoit une clé de projet : pages vues plus deux événements, «  Essayez-le ici  » pressé et un filtre utilisé. Pas de cookies, pas de profils de personnes, pas d’enregistrement de session, et chaque adresse est envoyée sans sa chaîne de requête.",
      "La page de rapport montre un entonnoir et la rétention hebdomadaire à partir d’un export CSV. Ses nombres sont simulés : 120 visiteurs scriptés ont envoyé leurs événements par le vrai code vers un faux local de PostHog, et la page le dit."
    ],
    "checks": [
      "see_it_run.py : les correctifs s’appliquent et passent, événements via le faux local, pas de cookies ni de chaînes de requête, rien d’envoyé avec Do Not Track ou sans clé, rapport reconstruit, page dans Chromium, auteurs des commits ; 30 vérifications sur 30.",
      "prove.py : chaque nombre du README mesuré de nouveau, y compris une nouvelle exécution des 120 visiteurs scriptés."
    ],
    "liveLabel": "Voir le rapport (données simulées)",
    "shots": {
      "showcase-analytics-1": "Le rapport, marqué comme données simulées : 120 visiteurs, 84,2 % ont ouvert une page de projet, 59,2 % ont pressé «  Essayez-le ici  », et le tableau de rétention hebdomadaire.",
      "showcase-analytics-2": "Pages vues par semaine, les démos les plus lancées et les filtres utilisés.",
      "showcase-analytics-3": "Le rapport en mode sombre : pages vues par langue et la liste de ce que le site envoie."
    }
  },
  "merch-drop": {
    "skill": "Shopify",
    "tagline": "Un thème et une appli Shopify pour un drop de merch minuté : compte à rebours et bouton.",
    "summary": [
      "Le thème compte à rebours jusqu’à l’heure du drop et garde le bouton Add to cart verrouillé jusque-là, le déverrouillant sans recharger la page. L’appli stocke l’heure du drop dans une métadonnée de la boutique, programme les produits du drop sur la boutique en ligne et ajoute un bloc de compte à rebours pour tout thème Online Store 2.0.",
      "Le groupe et ses six produits sont inventés. L’aperçu affiche les propres fichiers Liquid du thème avec LiquidJS et le dit sur chaque page ; l’essai sur une boutique de développement Shopify n’a pas encore été fait."
    ],
    "checks": [
      "see_it_run.py : Theme Check sur le thème et le bloc d’appli, paquet du thème, build de l’appli, 19 tests de l’appli, 15 pages d’aperçu, 14 vérifications dans le navigateur, auteurs des commits ; 13 vérifications sur 13.",
      "prove.py : chaque nombre du README mesuré de nouveau."
    ],
    "liveLabel": "Essayer l’aperçu de la boutique (pas la boutique Shopify)",
    "shots": {
      "merch-drop-1": "Page d’accueil de l’aperçu : Tour merch 2027 avec un compte à rebours de 1 jour 2 heures avant le drop, et les quatre produits du drop.",
      "merch-drop-2": "Comet Tail Tee avant le drop : le compte à rebours et un bouton gris verrouillé qui indique Not yet.",
      "merch-drop-3": "Comet Tail Tee à l’heure du drop : The drop is live, taille M ajoutée, et le panier à 1.",
      "merch-drop-4": "Le bloc Drop countdown de l’appli affiché avec ses réglages par défaut."
    }
  },
  "maze-voice": {
    "skill": "Robotique (ROS)",
    "tagline": "Piloter un robot de labyrinthe à la voix, hors ligne, dans ROS 2 et le navigateur.",
    "summary": [
      "Dites «  forward two  », «  turn right  » ou «  go home  » et le robot traverse le labyrinthe. La parole est transformée en texte hors ligne par PocketSphinx, limitée aux phrases que le robot comprend, et un petit contrôleur transforme chaque commande en vitesses de roues, s’arrête avant les murs et planifie le chemin du retour.",
      "Les nœuds ROS 2 et le monde Gazebo sont écrits mais n’ont pas encore été lancés, parce que ROS 2 n’a pas pu être installé là où le projet a été construit. Le même cœur Python pilote un simulateur 2D qui, lui, a été lancé, et la page du navigateur exécute une copie JavaScript de ce cœur qu’un test garde identique."
    ],
    "checks": [
      "57 tests automatisés : analyseur, contrôleur, parité entre le navigateur et Python, monde et fichiers du paquet, parole, et rediffusion du journal enregistré.",
      "Parole hors ligne : 128 commandes synthétisées sur 156 correctes (82,1 %), 75 sur 78 pour la voix en anglais américain, médiane de 30,4 ms par phrase.",
      "Exécution enregistrée du simulateur 2D le 2026-12-16 : 19 commandes parlées sur 19 correctes, but atteint, 0 choc contre un mur. Pas encore lancé : les nœuds ROS 2, Gazebo, Vosk, un vrai microphone."
    ],
    "liveLabel": "Piloter le simulateur 2D ou regarder l’enregistrement",
    "shots": {
      "maze-voice-1": "Le labyrinthe au départ, avec le robot sur la case START et une liste vide de commandes entendues.",
      "maze-voice-2": "Après six commandes tapées, le robot a parcouru une partie du trajet ; son chemin est tracé en bleu.",
      "maze-voice-3": "La commande «  forward five  » heurte un mur et le robot s’arrête devant lui.",
      "maze-voice-4": "L’exécution enregistrée à mi-parcours, avec les commandes transcrites listées et l’étiquette d’enregistrement.",
      "maze-voice-5": "L’exécution enregistrée à la fin : le robot sur la case GOAL."
    }
  },
  "cielo": {
    "skill": "Google Cloud",
    "tagline": "Une prévision d’observation des étoiles pour l’Atacama sur Cloud Run et Pub/Sub.",
    "summary": [
      "Chaque matin, une tâche planifiée appelle un service Cloud Run qui prévoit la couverture nuageuse des sept prochaines nuits en cinq lieux du nord du Chili avec un petit modèle scikit-learn, calcule les heures d’obscurité et le clair de lune à partir de formules astronomiques, et stocke dans Firestore un score de 0 à 100 par nuit. Un push Pub/Sub renvoie le résultat au service, qui enregistre une alerte pour chaque nuit qui vaut la sortie.",
      "Il a fonctionné sur les émulateurs officiels Firestore et Pub/Sub, sans compte Google ; un minuteur local remplace Cloud Scheduler. Les données météo sont simulées parce que la machine de construction ne pouvait pas joindre Open-Meteo ; un script récupère l’historique réel pour un réentraînement."
    ],
    "checks": [
      "17 vérifications sur 17 sur les émulateurs : 35 prévisions dans Firestore, le push Pub/Sub a enregistré 9 alertes, la deuxième exécution planifiée a mis à jour les mêmes documents.",
      "25 tests. Soleil et Lune à 0,01 et 0,4 degré près de la bibliothèque ephem. Non exécuté sur le vrai Google Cloud ni sur de vraies données météo."
    ],
    "liveLabel": "Ouvrir la prévision enregistrée",
    "shots": {
      "cielo-1": "La grille des prévisions sur sept nuits pour cinq lieux du nord du Chili, colorée selon le score, issue de l’exécution enregistrée.",
      "cielo-2": "Le calculateur dans l’onglet montrant une nuit de nouvelle lune à San Pedro de Atacama avec 7,67 heures d’obscurité sans lune."
    }
  },
  "voz": {
    "skill": "Azure",
    "tagline": "Un interprète vocal espagnol-anglais en Azure Functions chaînées par des files.",
    "summary": [
      "Envoyez un fichier WAV en espagnol ou en anglais et recevez la traduction parlée. Une fonction HTTP stocke l’audio comme blob et met une tâche en file ; trois fonctions déclenchées par la file l’écoutent ensuite avec Whisper small, le traduisent avec Qwen3 1.7B et le disent avec une voix Piper, en écrivant chaque résultat dans la fiche de la tâche.",
      "Il a fonctionné sur le runtime Azure Functions avec Azurite et sans compte Azure. Azure Speech et Azure OpenAI ont été remplacés par des modèles gratuits sur la même machine. L’entrée espagnole est de la parole synthétique ; les deux enregistrements humains sont en anglais."
    ],
    "checks": [
      "35 vérifications sur 35 sur le runtime Functions avec Azurite : 8 requêtes à travers les trois étapes en file, 6,3 s en médiane chacune, files vides ensuite.",
      "1 erreur de mot sur 85 mots sur les échantillons ; chrF 73,2 (espagnol vers anglais) et 80,2 (anglais vers espagnol) sur 12 paires de phrases. 16 tests. Non exécuté sur Azure même."
    ],
    "liveLabel": "Voir l’exécution enregistrée",
    "shots": {
      "voz-1": "Trois tâches enregistrées : la parole espagnole en entrée, la transcription, la traduction anglaise et la sortie parlée en anglais avec les formes d’onde.",
      "voz-2": "La relecture de la file montrant transcription, traduction et parole pour huit requêtes, au-dessus de la liste des vérifications réussies."
    }
  },
  "pocketseismo": {
    "skill": "Swift",
    "tagline": "Un sismomètre de poche : détecter la secousse, chronométrer, estimer la magnitude.",
    "summary": [
      "Un paquet Swift fait ce qu’une agence sismologique fait avec une seule station : il filtre le mouvement par un passe-bande, se déclenche sur un saut du rapport d’énergie court terme sur long terme (STA/LTA), repère les arrivées P et S, déduit la distance du temps qui les sépare et estime la magnitude locale avec un sismographe Wood-Anderson simulé. La page rejoue une exécution enregistrée de ce code Swift sur un vrai enregistrement de sismographe et sur des séismes simulés, et le dit en haut.",
      "Le même paquet est testé sous Linux et utilisé sans changement par une application iPhone SwiftUI et CoreMotion. GitHub Actions construit l’application iPhone sur macOS sans signature, mais elle n’a pas tourné sur un téléphone. La page est une relecture parce que le SDK Swift WebAssembly n’a pas pu être téléchargé là où elle a été faite."
    ],
    "checks": [
      "Sur un vrai enregistrement de sismographe à trois axes (station RJOB, Bavière, données d’exemple ObsPy), le passe-bande Swift correspond à SciPy et le STA/LTA Swift à ObsPy à moins de 1e-11 près, avec des temps de déclenchement identiques (tools/prove.py).",
      "500 séismes simulés de magnitude 4 à 6 entre 10 et 120 km : 284 déclenchés, erreur de magnitude moyenne 0,02 et au pire 0,19, erreur de distance moyenne 0,8 km (tools/prove.py).",
      "14 tests Swift sur 14 sous Linux et 11 vérifications sur 11 de la page de relecture dans Chromium sans écran. SwiftWasm, l’application iPhone sur un téléphone et un vrai téléphone dans un vrai séisme ne sont pas encore testés."
    ],
    "liveLabel": "Lire l’enregistrement",
    "shots": {
      "pocketseismo-1": "Le vrai enregistrement RJOB avec le rapport de déclenchement qui monte à l’arrivée du séisme.",
      "pocketseismo-2": "Un séisme simulé de magnitude 5 à 40 km, avec les arrivées, la distance et la magnitude trouvées.",
      "pocketseismo-3": "Un séisme de magnitude 5,8 à 95 km, avec les arrivées P et S marquées."
    }
  },
  "snow-day": {
    "skill": "Snowflake",
    "tagline": "Neige et gel à Seattle et New York (données NOAA), avec Snowpark et Streamlit.",
    "summary": [
      "Un pipeline Snowpark for Python transforme 2 922 jours de météo NOAA en résumés mensuels et hivernaux, en séries de jours de gel (une fenêtre ROW_NUMBER) et en une règle de neige d’une ligne choisie sur 2012-2014 et évaluée sur 2015.",
      "Chaque transformation s’exécute dans le mode de test local de Snowpark et est comparée à pandas, sans aucun compte Snowflake. L’application Streamlit s’exécute dans la page avec stlite ; le SQL Snowflake (stages, rôles, une politique d’accès aux lignes par ville) est écrit, non exécuté."
    ],
    "checks": [
      "5 vérifications sur 5 en une commande : 30 tests sur 30 (2 bugs du test local figés en xfail), une nouvelle exécution redonne les mêmes 7 fichiers, streamlit run répond à son contrôle de santé.",
      "La règle de neige sur 2015, une année jamais vue : 17 jours de neige sur 20, précision 0,61, rappel 0,85. Non exécuté sur un compte Snowflake."
    ],
    "liveLabel": "Ouvrir l’application",
    "shots": {
      "snow-day-1": "L’application dans le navigateur : jours de neige, jours de gel et plus longue série de gel pour New York et Seattle.",
      "snow-day-2": "Les jours de neige par mois et la commande « va-t-il neiger », qui répond 82 % pour un maximum de 3 C avec pluie ou neige.",
      "snow-day-3": "Précision, rappel et F1 de la règle de neige selon la température, au-dessus du tableau des plus longues séries de gel."
    }
  },
  "hud-kit": {
    "skill": "Figma",
    "tagline": "Un système de design de HUD de jeu : jetons, 8 composants, plugins Figma et Penpot.",
    "summary": [
      "Des jetons de design au format W3C (un jeu de base et deux thèmes, Cyan et Amber) et 8 composants de HUD avec 32 variantes, conservés comme données. Un plugin Figma et un plugin Penpot lisent les mêmes données et construisent les variables ou jeux de jetons, les thèmes, les styles de texte ou typographies et les composants, chaque calque lié à ses jetons.",
      "Le plugin Penpot a tourné dans Penpot 2.20.0, auto-hébergé dans Docker sans aucun compte ; cette exécution a été enregistrée et est rejouée sur une seconde page, penpot-run/. Le plugin Figma est testé contre une doublure de Figma et n’a pas encore tourné dans Figma, parce que Figma exige une connexion."
    ],
    "checks": [
      "50 tests : 27 pour le plugin Figma contre une doublure de Figma (inchangés) et 23 pour le plugin Penpot contre une doublure de Penpot, avec une vérification de types stricte contre les typages de plugin des deux applications.",
      "Exécution enregistrée dans Penpot 2.20.0 le 2026-12-18 : 13 vérifications sur 13 ; 74 jetons, 9 typographies, 8 composants avec 32 variantes et 380 liaisons de jetons ; le changement de thème recolore le canevas ; l’export restitue les 73 jetons.",
      "Pas encore exécuté : le plugin Figma dans Figma (connexion requise), l’exécution Penpot sous Windows 11."
    ],
    "liveLabel": "Ouvrir les jetons et les composants",
    "shots": {
      "hud-kit-1": "La page HUD Kit dans le Penpot local après le plugin : 8 composants avec leurs variantes et une planche d’aperçu, thème Cyan.",
      "hud-kit-2": "Le composant Health Bar dans Penpot, 4 variantes, après le passage du thème de jetons à Amber.",
      "hud-kit-3": "Le panneau Tokens de Penpot avec le thème HUD / Amber actif et les jetons de couleur créés par le plugin."
    }
  },
  "desert-compass": {
    "skill": "Kotlin",
    "tagline": "La course du Soleil et les étoiles brillantes, partout et à toute heure.",
    "summary": [
      "Choisissez un lieu et une heure, et la page dessine la course du Soleil sur la journée et les 1 630 étoiles les plus brillantes du Yale Bright Star Catalogue telles qu’elles se tiennent au-dessus de ce lieu ; faites glisser le ciel pour regarder autour. L’astronomie est écrite en Kotlin d’après Meeus, Astronomical Algorithms, et compilée en WebAssembly : elle tourne dans l’onglet, sans serveur.",
      "Le même module Kotlin tourne sur la JVM pour les tests et est partagé avec une application Android dont la boussole et les capteurs d’inclinaison orientent la vue. GitHub Actions construit l’application Android et la version web Compose ; l’application n’a pas encore tourné sur un téléphone."
    ],
    "checks": [
      "La direction du Soleil comparée à Skyfield avec l’éphéméride JPL DE421, chaque heure de 2025 à 2030 au-dessus d’Iquique : pire écart 0,010 degré sur 52 584 instants (tools/prove.py).",
      "15 tests unitaires sur 15, dont les exemples traités de Meeus et le lever et le coucher du Soleil à moins de 30 s de l’éphéméride sur 5 dates.",
      "8 vérifications sur 8 de la page construite dans Chromium sans écran : hauteur du Soleil à 0,001 degré de la référence, 837 étoiles au-dessus de l’horizon, le glissement tourne la vue de l’angle attendu. GitHub Actions construit l’APK et la version web Compose ; les capteurs du téléphone ne sont pas encore testés."
    ],
    "liveLabel": "Ouvrir le ciel",
    "shots": {
      "desert-compass-1": "La nuit à Iquique vers le sud, avec les étoiles australes et leurs noms.",
      "desert-compass-2": "Le Soleil couchant à l’ouest d’Iquique, avec sa course et les heures marquées.",
      "desert-compass-3": "La course entière du Soleil au solstice de décembre, passant presque au zénith à midi."
    }
  },
  "on-air-light": {
    "skill": "Embarqué / IoT (ESP32)",
    "tagline": "Firmware ESP32 d’une lampe rouge pendant le direct, sur un ESP32 émulé.",
    "summary": [
      "Un anneau de 16 LED : les trois quarts deviennent rouges et respirent pendant que le direct est en cours, et le dernier quart montre le résultat GitHub Actions le plus récent (ambre en cours, vert réussi, violet en échec). Un PC ou une tâche de CI informe la lampe par une petite API web avec un jeton.",
      "Le firmware a tourné sur le QEMU d’Espressif, un émulateur gratuit de l’ESP32, avec de l’Ethernet émulé à la place du Wi-Fi ; les couleurs de LED calculées ont été imprimées sur son port série et sont rejouées sur la page. Il n’a pas encore tourné sur une vraie carte ni un vrai anneau de LED."
    ],
    "checks": [
      "330 vérifications sur l’hôte sous AddressSanitizer et UndefinedBehaviorSanitizer, 200 000 requêtes HTTP aléatoires et 30 000 réponses GitHub abîmées sans plantage, 19 vérifications au simulateur.",
      "Exécution enregistrée sur le QEMU d’Espressif le 2026-12-17 : 9 requêtes web sur 9 ont reçu une réponse, 12 vérifications d’état des LED sur 12, 25 images par seconde, courant estimé maximal 387 mA.",
      "La version pour la carte (Wi-Fi, mDNS, pilote de LED) compile avec ESP-IDF 6.1 et Arduino-ESP32 4.0.0. Pas encore exécuté : un vrai ESP32, de vraies LED, le Wi-Fi, l’interrogation de GitHub."
    ],
    "liveLabel": "Voir l’exécution QEMU enregistrée",
    "shots": {
      "on-air-light-1": "Direct en cours : douze LED rouges, après que le firmware a répondu 200 à la requête de direct.",
      "on-air-light-2": "CI en cours : une LED ambre tourne dans le dernier quart pendant que le direct reste rouge.",
      "on-air-light-3": "La fin de l’exécution : direct coupé, CI verte, et les 12 vérifications réussies de cette exécution."
    }
  },
  "job-market-model": {
    "skill": "Looker",
    "tagline": "Un modèle sémantique Malloy d’offres tech d’Amérique latine, dans le navigateur.",
    "summary": [
      "Le modèle repose sur l’entrepôt DuckDB que LatAm Tech Job Report construit à partir de 318 vraies offres de Get on Board : des sources jointes aux pays et aux compétences, des dimensions, des mesures, des vues imbriquées et un tableau de bord. Les nombres d’offres et les moyennes de salaire restent justes à travers la jointure un-à-plusieurs sur les compétences.",
      "Sur la page en ligne, Malloy compile le modèle en SQL dans l’onglet et DuckDB-WASM l’exécute, avec le SQL affiché pour chaque requête et un champ pour en écrire de nouvelles. 698 valeurs sont vérifiées contre du SQL simple, et le même modèle est écrit en LookML, non exécuté car Looker est payant."
    ],
    "checks": [
      "8 vérifications sur 8 en une commande : entrepôt reconstruit avec le pipeline de la ligne 17, 698 valeurs Malloy égales au SQL simple, 11 requêtes sur 11 identiques sur DuckDB-WASM et le fichier DuckDB.",
      "Page vérifiée dans Chromium sous Windows 11 ; Looker non exécuté (payant)."
    ],
    "liveLabel": "Ouvrir le tableau de bord",
    "shots": {
      "job-market-model-1": "Tableau de bord dessiné à partir d’une vraie exécution DuckDB-WASM : 318 offres, 90 entreprises, offres par semaine et compétences les plus demandées, SQL en tête.",
      "job-market-model-2": "Profils par pays : chaque pays avec ses cinq compétences principales et ses modes de travail, à partir de deux vues Malloy imbriquées.",
      "job-market-model-3": "Une requête tapée dans la page et exécutée dans l’onglet : nombre d’offres et salaire moyen par tranche de salaire."
    }
  },
  "draft-desk": {
    "skill": "Applications de help desk",
    "tagline": "Prépare des réponses aux tickets d’aide depuis les articles, dans Zammad.",
    "summary": [
      "Quand un client ouvre un ticket dans Zammad (open source, dans Docker), un déclencheur appelle un webhook signé. Draft Desk cherche dans la base de connaissances avec BM25 et ajoute au ticket un brouillon de réponse en note interne, ou dit qu’aucun article ne convient et laisse le ticket à une personne.",
      "La page en ligne rejoue une vraie exécution enregistrée avec Zammad 7.3.1 et permet d’essayer le même rédacteur dans le navigateur ; un test de parité maintient la version navigateur conforme à la version Python."
    ],
    "checks": [
      "6 vérifications sur 6 en une commande : 29 tests unitaires sur 29, sur le jeu de test le bon article en premier 24 fois sur 24 avec 0 brouillon faux, un ticket Zammad réel reçoit une note rédigée.",
      "Zammad n’a pas de barre latérale d’extension, la barre latérale est donc une page séparée, non intégrée à la vue du ticket. Aucun vrai ticket client utilisé."
    ],
    "liveLabel": "Ouvrir la relecture et la démo",
    "shots": {
      "draft-desk-1": "Un ticket dans la vraie interface web de Zammad avec la réponse préparée en note interne et l’article consulté.",
      "draft-desk-2": "La page de relecture : 8 tickets ouverts, 8 notes postées, 4 réponses préparées, 4 envoyés à une personne, médiane 4,7 secondes.",
      "draft-desk-3": "La page latérale avec la question du client, la réponse proposée et les articles consultés."
    }
  },
  "bodega": {
    "skill": "SAP",
    "tagline": "Un inventaire pour deux entrepôts sur SAP CAP, UI Fiori elements sans serveur.",
    "summary": [
      "Un service CAP OData V4 sur SQLite contient les produits, le stock par entrepôt et un journal des mouvements. Le stock ne change que par les actions de réception, de sortie et de transfert, qui refusent de sortir plus qu’un entrepôt ne contient.",
      "La liste et la page d’objet Fiori elements viennent uniquement d’annotations. Sur la page en ligne, un service worker joue le service OData avec un simulacre, et 50 tests vérifient que ce simulacre répond aux mêmes requêtes exactement comme le vrai serveur CAP."
    ],
    "checks": [
      "7 vérifications sur 7 en une commande : 67 tests sur 67 (17 tests du service, 50 comparaisons simulacre contre CAP), linter UI5 sans remarque, réception de stock par HTTP avec cds-serve.",
      "La page en ligne a été ouverte dans Chrome : la liste et la page d’un produit s’affichent avec le simulacre. SAP BTP pas encore exécuté."
    ],
    "liveLabel": "Ouvrir l’application",
    "shots": {
      "bodega-1": "La liste Fiori elements de 16 produits avec stock, minimum et un état de stock coloré.",
      "bodega-2": "La page d’un produit, LED bulb 9 W : ses détails, le stock par entrepôt et l’historique des mouvements."
    }
  },
  "grokking-lab": {
    "skill": "Recherche en apprentissage automatique",
    "tagline": "Un petit transformer généralise tard : mesurer quand, et ce qu’il a appris.",
    "summary": [
      "Un transformer à une couche, écrit à la main en PyTorch, est entraîné sur (a + b) mod 97 avec une partie de toutes les paires de nombres. Il apprend tôt les paires d’entraînement et échoue encore sur les paires jamais vues ; des milliers d’étapes plus tard, sa précision sur elles bondit. Ce phénomène s’appelle le grokking.",
      "Des ablations avec des contrôles à fréquences aléatoires testent ce que calcule le modèle entraîné : son plongement utilise quelques fréquences en sinus et cosinus. Cela reproduit et prolonge des travaux publiés ; ce n’est pas une découverte nouvelle."
    ],
    "checks": [
      "Exécution principale : précision d’entraînement de 99 % atteinte à l’étape 150, précision hors entraînement à l’étape 8 250 ; précision finale sur 6 586 paires jamais entraînées : 100,0 %.",
      "3 fréquences sur 48 portent 98,1 % de l’énergie du plongement. En ne gardant qu’elles, la précision hors entraînement est de 100,0 %, en les retirant 1,0 %, en retirant autant de fréquences aléatoires 100,0 % (moyenne de 5).",
      "Une formule en cosinus sur ces fréquences explique 98,5 % de la variance des scores de sortie ; avec des fréquences aléatoires 0,0 %."
    ],
    "liveLabel": "Lire le compte rendu",
    "shots": {
      "grokking-lab-1": "Précision et perte sur 20 000 étapes d’entraînement : les paires d’entraînement sont apprises tout de suite, les paires jamais vues bien plus tard.",
      "grokking-lab-2": "L’énergie du plongement entraîné par fréquence de Fourier : presque tout en k = 1, 10 et 45.",
      "grokking-lab-3": "La grille du nombre médian d’étapes jusqu’à 99 % de précision selon le weight decay et la part des paires utilisées pour l’entraînement."
    }
  }
};

/** The project with every reader-facing text in this language; anything missing stays in English. */
export function localize(project: Project): Project {
  const t = texts[project.slug];
  if (!t) return project;
  return {
    ...project,
    skill: t.skill,
    tagline: t.tagline,
    summary: t.summary,
    checks: t.checks,
    noLive: project.noLive ? (t.noLive ?? project.noLive) : undefined,
    live: project.live ? { ...project.live, label: t.liveLabel ?? project.live.label } : undefined,
    shots: project.shots.map((shot) => ({ ...shot, alt: t.shots?.[shot.file] ?? shot.alt })),
  };
}

/** Puts values into a ui text: fill(ui['grid.countAll'], { count: 61 }). */
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (whole, key: string) => (key in values ? String(values[key]) : whole));
