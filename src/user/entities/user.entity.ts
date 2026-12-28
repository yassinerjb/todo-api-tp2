import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { AbstractEntity } from '../../common/entities/base.entity';
import { CvEntity } from '../../cv/entities/cv.entity';

/**
 * Minimal User entity for this stage of the TP (master branch): just
 * enough to be the "1" side of the User(1) --- (*)Cv relation required by
 * the CV manager schema. It is intentionally NOT the final shape: the
 * `auth` branch "updates" it with username/password/email/role once real
 * authentication (Passport) is introduced (see the TP2 subject, slide 10).
 */
@Entity('users')
export class UserEntity extends AbstractEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  username: string;

  @OneToMany(() => CvEntity, (cv) => cv.user)
  cvs: CvEntity[];
}
