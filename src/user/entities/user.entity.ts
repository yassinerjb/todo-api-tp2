import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { AbstractEntity } from '../../common/entities/base.entity';
import { CvEntity } from '../../cv/entities/cv.entity';
import { Role } from '../enums/role.enum';

/**
 * Updated (per TP2 subject, slide 10, `auth` branch) with the fields a real
 * authentication flow needs: a unique username/email to log in with, a
 * (hashed) password, and a role used by AdminGuard/CvService.
 */
@Entity('users')
export class UserEntity extends AbstractEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column({ unique: true })
  email: string;

  // Always a bcrypt hash — never the plain password. `select: false` keeps
  // it out of every ordinary query result (findAll/findOne, and the `user`
  // relation nested inside Cv responses); AuthService.login() opts back
  // in explicitly with `.addSelect('user.password')` since it is the only
  // place that legitimately needs the hash.
  @Column({ select: false })
  password: string;

  // Plain string column on purpose: see Role enum's doc comment.
  @Column({ default: Role.USER })
  role: string;

  @OneToMany(() => CvEntity, (cv) => cv.user)
  cvs: CvEntity[];
}
