# todo-api — TP1 + TP2 NestJS (RT4 2026/2027)

API REST NestJS : gestion de todos (TP1) + middleware d'authentification
simulée, gestionnaire de CVs et seed de données (TP2). Deux branches git :

- `master` (branche courante) — TP1, plus (TP2) middleware d'authentification
  **simulée** (header `auth-user` + JWT fait main), module CV manager
  (Cv/Skill/User + relations), seed de la base via une standalone application.
- `auth` — reprend tout ce qui précède avec une **vraie** authentification
  (AuthModule, Passport, JWT réel), des rôles, et la protection/propriété du
  module CV (`git checkout auth`).

Le détail du sujet, des choix d'architecture et l'explication du code ligne
par ligne sont dans `../TP1-explication.pdf` et `../TP2-explication.pdf`.

## Stack

- NestJS 11 (CommonJS, Jest) — généré avec `@nestjs/cli@11`
- TypeORM 0.3.x + SQLite (fichier `db.sqlite`, recréé automatiquement)
- Validation : `class-validator` / `class-transformer`
- Middleware d'authentification simulée : `jsonwebtoken`
- Seed : `@ngneat/falso` (standalone application, `ts-node`)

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

## Seed de la base de données (CVs/Skills/Users)

```bash
npm run seed:cvs
```

## Authentification simulée (middleware)

Avant qu'un vrai login n'existe (branche `auth`), les routes d'écriture de
`/todo` exigent un header `auth-user` contenant un JWT avec une propriété
`userId`. Un token de test peut être généré via :

```bash
curl http://localhost:3000/example/fake-token/1
# -> { "token": "..." }
curl -X POST http://localhost:3000/todo \
  -H "Content-Type: application/json" -H "auth-user: <token>" \
  -d '{"name":"todo1","description":"description valide ici"}'
```

## Endpoints — Todo (TP1)

| Méthode | Route | Description |
|---|---|---|
| POST | `/todo` 🔒 | Créer un todo (`repository.save(dto)`), owner = `userId` du token |
| POST | `/todo/alt` 🔒 | Créer un todo (`repository.create()` + `save()`) |
| GET | `/todo` | Liste des todos, filtrable par `search` (name/description) et `status`, paginée (`page`, `limit`) |
| GET | `/todo/stats/by-status` | Nombre de todos par statut, en une seule requête |
| GET | `/todo/:id` | Un todo par id (404 si absent) |
| PATCH | `/todo/:id` 🔒 | Mise à jour partielle (créateur uniquement) |
| DELETE | `/todo/:id` 🔒 | Suppression définitive (créateur uniquement) |
| DELETE | `/todo/:id/soft` 🔒 | Suppression douce (créateur uniquement) |
| PATCH | `/todo/:id/restore` 🔒 | Restauration d'un todo soft-deleted |

🔒 = nécessite le header `auth-user: <token>`.

## Endpoints — CV manager (TP2, pas encore protégés sur cette branche)

| Méthode | Route | Description |
|---|---|---|
| POST/GET/PATCH/DELETE | `/cv`, `/cv/:id` | CRUD des Cvs (skills via `skillIds`) |
| POST/GET/PATCH/DELETE | `/skill`, `/skill/:id` | CRUD des compétences |
| POST/GET | `/user`, `/user/:id` | Créer / lister les utilisateurs |

## Statuts possibles

`PENDING`, `IN_PROGRESS`, `DONE` (voir `src/todo/enums/status.enum.ts`).
