import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { AbstractEntity } from '../../common/entities/base.entity';
import { StatusEnum } from '../enums/status.enum';

@Entity('todos')
export class TodoEntity extends AbstractEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column({
    type: 'simple-enum',
    enum: StatusEnum,
    default: StatusEnum.PENDING,
  })
  status: StatusEnum;

  // Id of the user who created this todo (extracted from the `auth-user`
  // JWT by AuthUserMiddleware). Nullable because todos created before this
  // exercise, or through calls that happen to bypass it, have no owner.
  @Column({ type: 'int', nullable: true })
  userId: number | null;
}
