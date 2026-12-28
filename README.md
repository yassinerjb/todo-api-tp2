# todo-api — TP1 + TP2 NestJS (RT4 2026/2027)

API REST NestJS : gestion de todos (TP1) + authentification Passport/JWT,
rôles et gestionnaire de CVs (TP2). Deux branches git :

- `master` — TP1, plus (TP2) middleware d'authentification **simulée**,
  module CV manager, seed via standalone application.
- `auth` (branche courante) — TP1 + TP2 avec une **vraie** authentification
  (AuthModule, Passport, JWT), rôles, et protection/propriété du module CV.

Le détail du sujet, des choix d'architecture et l'explication du code ligne
par ligne sont dans `../TP1-explication.pdf` et `../TP2-explication.pdf`.

## Stack

- NestJS 11 (CommonJS, Jest) — généré avec `@nestjs/cli@11`
- TypeORM 0.3.x + SQLite (fichier `db.sqlite`, recréé automatiquement)
- Validation : `class-validator` / `class-transformer`
- Auth (branche `auth`) : `@nestjs/passport`, `@nestjs/jwt`, `passport-jwt`, `bcrypt`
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

## Endpoints — Todo (TP1)

| Méthode | Route | Description |
|---|---|---|
| POST | `/todo` 🔒 | Créer un todo (`repository.save(dto)`), owner = user connecté |
| POST | `/todo/alt` 🔒 | Créer un todo (`repository.create()` + `save()`) |
| GET | `/todo` | Liste des todos, filtrable par `search` (name/description) et `status`, paginée (`page`, `limit`) |
| GET | `/todo/stats/by-status` | Nombre de todos par statut, en une seule requête |
| GET | `/todo/:id` | Un todo par id (404 si absent) |
| PATCH | `/todo/:id` 🔒 | Mise à jour partielle (créateur uniquement) |
| DELETE | `/todo/:id` 🔒 | Suppression définitive (créateur uniquement) |
| DELETE | `/todo/:id/soft` 🔒 | Suppression douce (créateur uniquement) |
| PATCH | `/todo/:id/restore` 🔒 | Restauration d'un todo soft-deleted |

🔒 = nécessite `Authorization: Bearer <token>` (branche `auth`).

## Endpoints — Auth (TP2, branche `auth`)

| Méthode | Route | Description |
|---|---|---|
| POST | `/auth/register` | Inscription (username/email uniques, password ≥ 8 car.) |
| POST | `/auth/login` | Connexion, retourne un vrai JWT (`accessToken`) |

## Endpoints — CV manager (TP2)

| Méthode | Route | Description |
|---|---|---|
| POST | `/cv` 🔒 | Créer un Cv (owner = user connecté) |
| GET | `/cv` 🔒 | Ses Cvs, ou tous les Cvs si admin |
| GET | `/cv/:id` 🔒 | Un Cv (403 si pas owner et pas admin) |
| PATCH | `/cv/:id` 🔒 | Mise à jour (owner ou admin) |
| DELETE | `/cv/:id` 🔒 | Suppression (owner ou admin) |
| POST/GET/PATCH/DELETE | `/skill`, `/skill/:id` | CRUD des compétences |
| GET | `/user`, `/user/:id` | Liste / détail des utilisateurs |
| PATCH | `/user/:id/role` 🔒👑 | Change le rôle d'un user (admin uniquement) |

👑 = nécessite en plus le rôle `admin` (`AdminGuard`).

## Statuts / rôles

- Statuts de todo : `PENDING`, `IN_PROGRESS`, `DONE` (`src/todo/enums/status.enum.ts`)
- Rôles connus du code : `user`, `admin` (`src/user/enums/role.enum.ts`) — un
  admin peut assigner n'importe quelle autre valeur de rôle via
  `PATCH /user/:id/role` (pas de contrainte d'enum en base).
