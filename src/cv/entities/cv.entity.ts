import {
  Column,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { AbstractEntity } from '../../common/entities/base.entity';
import { SkillEntity } from '../../skill/entities/skill.entity';
import { UserEntity } from '../../user/entities/user.entity';

@Entity('cvs')
export class CvEntity extends AbstractEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  firstname: string;

  @Column({ type: 'int' })
  age: number;

  @Column()
  cin: string;

  @Column()
  job: string;

  // Path to the stored CV file (upload not implemented in this TP: just the
  // path/filename field required by the schema).
  @Column()
  path: string;

  // Owning side of the Cv <-> Skill many-to-many: `@JoinTable()` must be on
  // exactly one side, it is the one that owns the join table (`cv_skills`).
  @ManyToMany(() => SkillEntity, (skill) => skill.cvs, { cascade: true })
  @JoinTable({ name: 'cv_skills' })
  skills: SkillEntity[];

  // Owner of this Cv. Nullable on this (master) branch, where there is no
  // real authentication yet to assign it automatically; the `auth` branch
  // sets it from the connected user on creation (see AuthGuard + CvService).
  @ManyToOne(() => UserEntity, (user) => user.cvs, { nullable: true })
  @JoinColumn({ name: 'userId' })
  user: UserEntity | null;

  @Column({ type: 'int', nullable: true })
  userId: number | null;
}
