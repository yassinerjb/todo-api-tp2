# todo-api — TP1 NestJS (RT4 2026/2027)

API REST de gestion de todos, réalisée avec NestJS + TypeORM + SQLite.
Le détail du sujet, des choix d'architecture et une explication ligne par
ligne du code se trouvent dans `../TP1-explication.pdf`.

## Stack

- NestJS 11 (CommonJS, Jest) — généré avec `@nestjs/cli@11`
- TypeORM 0.3.x + SQLite (fichier `db.sqlite`, recréé automatiquement)
- Validation : `class-validator` / `class-transformer`

## Installation

```bash
npm install
```

## Lancer le projet

```bash
npm run start:dev     # mode watch (développement)
npm run build          # compilation
npm run start:prod     # exécution du build
```

L'API écoute sur `http://localhost:3000`.

## Tests

```bash
npm test        # tests unitaires
npm run test:e2e
```

## Endpoints

| Méthode | Route | Description |
|---|---|---|
| GET | `/example/uuid` | Démo d'injection du provider `uuid` (CommonModule) |
| POST | `/todo` | Créer un todo (`repository.save(dto)`) |
| POST | `/todo/alt` | Créer un todo (`repository.create()` + `save()`) |
| GET | `/todo` | Liste des todos, filtrable par `search` (name/description) et `status`, paginée (`page`, `limit`) |
| GET | `/todo/stats/by-status` | Nombre de todos par statut, en une seule requête |
| GET | `/todo/:id` | Un todo par id (404 si absent) |
| PATCH | `/todo/:id` | Mise à jour partielle |
| DELETE | `/todo/:id` | Suppression définitive |
| DELETE | `/todo/:id/soft` | Suppression douce (soft delete) |
| PATCH | `/todo/:id/restore` | Restauration d'un todo soft-deleted |

## Statuts possibles

`PENDING`, `IN_PROGRESS`, `DONE` (voir `src/todo/enums/status.enum.ts`).
