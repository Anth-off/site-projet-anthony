# Architecture

## Vue d’ensemble

Le projet est un site statique React rendu côté navigateur et construit par Vite. Il n’emploie
aucun serveur applicatif, aucune base de données et aucune authentification.

```text
src/content/projects.ts ──> composants React ──> App.tsx ──> dist/
src/types/project.ts   ───────┘                    │
src/styles.css         ────────────────────────────┘
```

## Responsabilités

- `content` contient les données éditoriales vérifiables ;
- `types` décrit leur contrat sans dépendre de l’interface ;
- `components` affiche une unité réutilisable ou isole une erreur ;
- `App.tsx` compose la page, sans appel réseau ni état métier ;
- `styles.css` porte les tokens visuels, le responsive et l’accessibilité au mouvement.

## Invariants

- aucun secret, jeton ou identifiant d’hébergement dans le client ;
- aucun projet privé présenté sans décision explicite du propriétaire ;
- les liens externes ouverts dans un nouvel onglet utilisent `rel="noreferrer"` ;
- le site doit rester utilisable au clavier et à 320 px de large ;
- le build doit rester statique et publiable depuis `dist/` ;
- le contenu ne doit pas présenter une fonctionnalité prévue comme déjà disponible.

## Évolution

Les nouveaux projets sont ajoutés dans `src/content/projects.ts`. Si le journal devient
volumineux, une collection Markdown locale pourra être ajoutée sans CMS ni base de données.
