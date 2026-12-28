import {
  CreateDateColumn,
  DeleteDateColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * Reusable base class for the `createdAt` / `updatedAt` / `deletedAt`
 * bookkeeping columns.
 *
 * Every entity that needs this trio (there will be more than just Todo)
 * extends this abstract class instead of redeclaring the same three columns
 * over and over. TypeORM maps a subclass's inherited columns exactly as if
 * they had been declared directly on the subclass, so `TodoEntity extends
 * AbstractEntity` is enough to get all three.
 */
export abstract class AbstractEntity {
  // `update: false` is what makes createdAt immutable: TypeORM will never
  // include this column in the generated UPDATE statement again, no matter
  // what the application code does.
  @CreateDateColumn({ update: false })
  createdAt: Date;

  // Automatically set by TypeORM to "now" on every `save()`/`update()` call.
  @UpdateDateColumn()
  updatedAt: Date;

  // Stays `null` while the row is active. TypeORM's `softDelete()` /
  // `softRemove()` fill it with the deletion date instead of removing the
  // row, and `restore()` sets it back to `null`.
  @DeleteDateColumn()
  deletedAt: Date | null;
}
