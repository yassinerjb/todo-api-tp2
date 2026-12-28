import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { AbstractEntity } from '../../common/entities/base.entity';
import { CvEntity } from '../../cv/entities/cv.entity';

@Entity('skills')
export class SkillEntity extends AbstractEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  designation: string;

  // Inverse side of the relation: the join table itself is owned by
  // CvEntity (see cv.entity.ts), so this side only needs `mappedBy`.
  @ManyToMany(() => CvEntity, (cv) => cv.skills)
  cvs: CvEntity[];
}
