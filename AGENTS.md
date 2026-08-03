# Consignes pour les agents

## Architecture

Site vitrine statique React + TypeScript + Vite. Le contenu de projets est dans
`src/content/projects.ts`, ses types dans `src/types/`, l’interface dans `src/components/` et
`src/App.tsx`. Le build publiable est `dist/` et ne doit pas être versionné.

## Validation obligatoire

```bash
npm ci
npm run check
npm run audit:prod
```

Vérifier aussi les liens Markdown et les YAML GitHub lors de leur modification.

## Conventions

- documentation et interface en français ; code et identifiants techniques en anglais ;
- TypeScript strict, composants accessibles, contenu séparé de l’interface ;
- Conventional Commits, sujet commençant par une minuscule ;
- aucune dépendance ou abstraction sans besoin concret ;
- chaque correction ou logique nouvelle reçoit un test proportionné.

## Fichiers sensibles

- `.github/workflows/deploy.yml` : garde la séquence release → validation → production ;
- `.github/workflows/release-please.yml` et fichiers Release Please : ne pas publier par PR ;
- `LICENSE` : texte officiel AGPL-3.0, à conserver intact ;
- `NOTICE` : copyright et URL du dépôt officiel ;
- `.env.example` : documentation publique uniquement, jamais de valeur réelle ;
- `CODEOWNERS` et protections GitHub : gouvernance de `@N0thyTVOff`.

## Invariants

- aucune base de données, authentification ou API runtime sans décision explicite ;
- aucun projet privé ou renseignement personnel supplémentaire publié sans autorisation ;
- aucun secret dans Git, les logs, les artefacts ou les variables `VITE_*` ;
- aucune production avant une GitHub Release issue de la fusion manuelle de la Release PR ;
- le check agrégateur requis reste nommé exactement `CI` ;
- les actions GitHub tierces restent épinglées par SHA complet.

## Autorisation requise

Ne jamais rendre le dépôt public, ajouter un collaborateur, fusionner une PR, créer ou supprimer
une release, déployer, modifier les secrets/environnements de production, réécrire l’historique
ou réduire une protection sans autorisation explicite d’Anthony.
