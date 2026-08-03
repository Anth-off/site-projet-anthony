# Contribuer

Les signalements et idées dans les issues publiques sont bienvenus. La réalisation des
changements et la fusion des pull requests sont réservées au mainteneur `@N0thyTVOff`.

Un dépôt public permet toujours techniquement de proposer une PR depuis un fork. Cela
n’accorde aucun droit de push direct, de fusion, d’accès aux secrets ou d’exécution privilégiée.
Les workflows de forks restent sans secret et peuvent nécessiter une approbation du mainteneur.

## Issues

Choisissez le formulaire adapté et vérifiez les doublons. Ne publiez jamais de vulnérabilité,
de secret ou de donnée personnelle dans une issue publique. Les failles suivent SECURITY.md.

## Pull requests du mainteneur

- partez d’une branche à jour avec `main` ;
- liez l’issue concernée ;
- gardez un périmètre cohérent ;
- exécutez `npm run check` et `npm run audit:prod` ;
- laissez la CI réussir avant la fusion ;
- utilisez un titre Conventional Commits dont le sujet commence par une minuscule.

Types autorisés : `feat`, `fix`, `docs`, `refactor`, `test`, `build`, `ci`, `chore`, `perf` et
`revert`. Ajoutez `!` ou un pied de message `BREAKING CHANGE:` pour une rupture.

## Releases groupées

Les PR fonctionnelles sont fusionnées individuellement par squash. Release Please rassemble
ensuite leurs Conventional Commits dans une seule PR `chore(main): release X.Y.Z`. Les PR
suivantes mettent à jour cette même Release PR. Elle n’est ni fermée ni fusionnée automatiquement.

Sa fusion manuelle est l’autorisation de publier : Release Please crée alors le tag et la GitHub
Release. La production O2Switch ne démarre qu’après cette publication. Pour regrouper davantage
de changements, laissez simplement la Release PR ouverte.
