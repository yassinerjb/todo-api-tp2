import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CvEntity } from './entities/cv.entity';
import { SkillEntity } from '../skill/entities/skill.entity';
import { CreateCvDto } from './dto/create-cv.dto';
import { UpdateCvDto } from './dto/update-cv.dto';
import { AuthenticatedUser } from '../common/types/request-with-user';
import { Role } from '../user/enums/role.enum';

@Injectable()
export class CvService {
  constructor(
    @InjectRepository(CvEntity)
    private readonly cvRepository: Repository<CvEntity>,
    @InjectRepository(SkillEntity)
    private readonly skillRepository: Repository<SkillEntity>,
  ) {}

  async create(createCvDto: CreateCvDto, userId: number): Promise<CvEntity> {
    const { skillIds, ...cvData } = createCvDto;

    const cv = this.cvRepository.create({ ...cvData, userId });
    cv.skills = await this.resolveSkills(skillIds);

    return this.cvRepository.save(cv);
  }

  /**
   * TP2 slide 14: an admin sees every Cv; a regular user only sees their
   * own — enforced here by filtering the query, not by blocking access
   * (unlike AdminGuard, which is a hard yes/no gate on a whole route).
   */
  findAll(user: AuthenticatedUser): Promise<CvEntity[]> {
    const where = user.role === Role.ADMIN ? {} : { userId: user.userId };

    return this.cvRepository.find({ where, relations: ['skills', 'user'] });
  }

  async findOne(id: number, user: AuthenticatedUser): Promise<CvEntity> {
    const cv = await this.cvRepository.findOne({
      where: { id },
      relations: ['skills', 'user'],
    });

    if (!cv) {
      throw new NotFoundException(`Cv with id ${id} not found`);
    }

    this.ensureOwnerOrAdmin(cv, user);

    return cv;
  }

  async update(
    id: number,
    updateCvDto: UpdateCvDto,
    user: AuthenticatedUser,
  ): Promise<CvEntity> {
    const cv = await this.findOne(id, user);
    const { skillIds, ...cvData } = updateCvDto;

    Object.assign(cv, cvData);
    if (skillIds !== undefined) {
      cv.skills = await this.resolveSkills(skillIds);
    }

    return this.cvRepository.save(cv);
  }

  async remove(id: number, user: AuthenticatedUser): Promise<void> {
    // Loads the Cv first so ownership can be checked before deleting.
    await this.findOne(id, user);

    await this.cvRepository.delete(id);
  }

  /**
   * TP2 slide 12: a regular user may only read/modify/delete their own
   * Cvs; an admin bypasses this check entirely (slide 14).
   */
  private ensureOwnerOrAdmin(cv: CvEntity, user: AuthenticatedUser): void {
    if (user.role !== Role.ADMIN && cv.userId !== user.userId) {
      throw new ForbiddenException(
        'Vous ne pouvez accéder qu’à vos propres Cvs.',
      );
    }
  }

  private async resolveSkills(skillIds?: number[]): Promise<SkillEntity[]> {
    if (!skillIds || skillIds.length === 0) {
      return [];
    }

    return this.skillRepository.findBy({ id: In(skillIds) });
  }
}
