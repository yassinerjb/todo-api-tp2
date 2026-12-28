/**
 * Known role names used by the application's own code (guards, defaults).
 *
 * `UserEntity.role` is stored as a plain string column, NOT a TypeORM/DB
 * enum: the subject explicitly notes "le propriétaire de l'application
 * peut ajouter des rôles à tout moment" (new roles can be introduced at any
 * time). A DB-level enum would need a migration every time a new role is
 * added; a plain string lets the app owner introduce e.g. 'moderator'
 * tomorrow without touching the schema. This const object just documents
 * the two roles the app currently *understands*.
 */
export const Role = {
  USER: 'user',
  ADMIN: 'admin',
} as const;

export type RoleType = (typeof Role)[keyof typeof Role];
