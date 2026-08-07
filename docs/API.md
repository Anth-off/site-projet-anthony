# Contrat de l’API interne

## Principes

L’API est en lecture seule et renvoie du JSON UTF-8. Chaque réponse possède un en-tête
`X-Request-Id`. Les méthodes acceptées sont `GET` et `HEAD`.

Les réponses réussies suivent cette forme :

```json
{
  "data": {},
  "meta": {
    "generatedAt": "2026-08-07T12:00:00.000Z"
  }
}
```

Une erreur ne révèle aucun détail interne :

```json
{
  "error": {
    "code": "PROJECT_NOT_FOUND",
    "message": "Ce projet est introuvable.",
    "requestId": "identifiant-aléatoire"
  }
}
```

## `GET /api/health`

Confirme uniquement que le processus peut répondre. Cette route ne publie ni version, ni
configuration, ni état des services externes.

```json
{
  "data": { "status": "ok" },
  "meta": { "generatedAt": "2026-08-07T12:00:00.000Z" }
}
```

## `GET /api/projects`

Renvoie une collection de résumés :

```json
{
  "data": [
    {
      "slug": "prepatrack",
      "name": "PrepaTrack",
      "description": "Description publique du projet.",
      "status": "disponible",
      "tags": ["TypeScript", "PWA"],
      "repositoryUrl": "https://github.com/N0thyTVOff/PrepaTrack",
      "featured": true
    }
  ],
  "meta": { "generatedAt": "2026-08-07T12:00:00.000Z" }
}
```

## `GET /api/projects/:slug`

Renvoie le même résumé pour un projet. Le slug est comparé sans tenir compte de la casse. Un
projet absent produit un statut `404` et le code `PROJECT_NOT_FOUND`.

## Erreurs communes

| Statut | Code                   | Signification                         |
| ------ | ---------------------- | ------------------------------------- |
| `400`  | `INVALID_PROJECT_SLUG` | Nom de projet mal encodé              |
| `404`  | `PROJECT_NOT_FOUND`    | Projet demandé introuvable            |
| `404`  | `API_ROUTE_NOT_FOUND`  | Route API inconnue                    |
| `405`  | `METHOD_NOT_ALLOWED`   | Méthode différente de `GET` ou `HEAD` |
| `500`  | `INTERNAL_ERROR`       | Erreur interne masquée                |

L’identifiant de requête peut être communiqué au mainteneur pour retrouver l’événement
correspondant sans publier de secret ni de contenu de requête.
