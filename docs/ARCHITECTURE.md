# Architecture

## Vue d’ensemble

Le dépôt prépare une architecture hybride React + Node.js. Vite produit toujours le site statique
dans `dist/`, afin de préserver le déploiement O2Switch actuel, et construit séparément le serveur
dans `server-dist/`.

```text
Navigateur
   │
   ├── production actuelle ──> fichiers statiques dist/
   │
   └── architecture préparée ─> serveur Node.js
                                  ├── ressources dist/
                                  ├── rendu React côté serveur
                                  └── API interne /api/*
```

La bascule de la production vers Node.js n’appartient pas à cette fondation. Elle sera réalisée
séparément dans l’issue #24, après validation de toutes les fonctionnalités dépendantes.

## Parcours d’une requête

1. Le serveur attribue un identifiant aléatoire à la requête.
2. Les routes `/api/*` sont traitées avant les fichiers et les pages.
3. Une ressource publique existante est servie depuis `dist/` avec une politique de cache adaptée.
4. Une page est rendue par React dans le modèle HTML produit par Vite.
5. Le navigateur hydrate le HTML existant ; le mode statique utilise toujours le rendu client.
6. Une route inconnue conserve un vrai statut HTTP `404` lorsque le serveur Node.js est utilisé.

Les journaux enregistrent seulement l’événement, l’identifiant de requête, la méthode, le chemin
sans paramètres de requête et le statut. Les en-têtes, corps, jetons et messages d’erreur internes
ne sont jamais journalisés.

## Responsabilités

- `src/content/` contient les données éditoriales et les fonctions de normalisation partagées ;
- `src/types/` décrit les contrats du contenu et de l’API ;
- `src/components/` contient les composants d’interface réutilisables ;
- `src/SiteRouter.tsx` résout les premières routes sans dépendance de routage supplémentaire ;
- `src/entry-server.tsx` rend une route en HTML et fournit son statut ;
- `src/main.tsx` hydrate le HTML serveur ou démarre le rendu client statique ;
- `server/config.ts` centralise et valide la configuration d’exécution ;
- `server/app.ts` traite l’API, les fichiers publics, le rendu et les erreurs ;
- `server/projects.ts` adapte provisoirement le contenu local au contrat d’API ;
- `server/index.ts` démarre le serveur de production et gère son arrêt ;
- `server-dist/` contient le bundle serveur généré et n’est jamais versionné.

## API interne

Les fondations exposent trois routes en lecture seule :

- `GET /api/health` : état minimal du processus ;
- `GET /api/projects` : collection normalisée issue du contenu local ;
- `GET /api/projects/:slug` : projet local ou erreur normalisée `404`.

Le service GitHub, son cache et l’actualisation automatique seront ajoutés dans l’issue #17 sans
modifier le contrat HTTP initial. Le détail des réponses se trouve dans [API.md](API.md).

## Cache HTTP

- les ressources Vite fingerprintées sous `/assets/` sont immuables pendant un an ;
- les autres fichiers publics utilisent un cache d’une heure ;
- les pages HTML sont revalidées à chaque visite ;
- l’API et la santé utilisent `no-store` à ce stade.

Le futur cache de données GitHub sera interne au serveur et indépendant de ces en-têtes.

## Invariants

- aucun secret ou jeton dans le client, une variable `VITE_*`, les logs ou les artefacts ;
- aucun projet privé présenté sans décision explicite du propriétaire ;
- aucune base de données ou authentification utilisateur ;
- les erreurs publiques ne contiennent ni pile, ni chemin local, ni message interne ;
- les chemins de fichiers sont résolus sous `dist/` et ne permettent pas de remontée de répertoire ;
- les liens externes ouverts dans un nouvel onglet utilisent `rel="noreferrer"` ;
- le site reste utilisable au clavier et à 320 px de large ;
- le build statique `dist/` reste publiable tant que la migration Node.js n’est pas autorisée ;
- une fonctionnalité prévue ne doit jamais être présentée comme déjà disponible.
