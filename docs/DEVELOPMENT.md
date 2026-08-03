# Développement

## Flux quotidien

1. créer une branche depuis `main` ;
2. effectuer un changement ciblé ;
3. ajouter ou adapter les tests ;
4. exécuter `npm run check` et `npm run audit:prod` ;
5. ouvrir une pull request avec un titre Conventional Commits.

## Conventions

- TypeScript strict, sans `any` implicite ;
- composants petits et accessibles ;
- contenu durable séparé de la présentation ;
- noms de code en anglais, textes visibles et documentation en français ;
- dépendances ajoutées uniquement lorsqu’une API native ne suffit pas ;
- formatage piloté par Prettier, sans retouches contradictoires.

## Tests

Les fonctions de contenu sont testées unitairement et le rendu principal est vérifié avec
Testing Library. Les tests doivent interroger l’interface comme un utilisateur, notamment par
les rôles et noms accessibles. Les seuils de couverture définis dans `vite.config.ts` ne doivent
pas être abaissés pour masquer un manque de tests.

## Validation manuelle

Avant une PR visuelle, vérifier au minimum : clavier, focus visible, mobile 320 px, contraste,
réduction des animations et absence d’erreur dans la console.
