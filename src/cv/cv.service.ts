import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CvEntity } from './entities/cv.entity';
import { SkillEntity } from '../skill/entities/skill.entity';
import { CreateCvDto } from './dto/create-cv.dto';
import { UpdateCvDto } from './dto/update-cv.dto';

@Injectable()
export class CvService {
  constructor(
    @InjectRepository(CvEntity)
    private readonly cvRepository: Repository<CvEntity>,
    @InjectRepository(SkillEntity)
    private readonly skillRepository: Repository<SkillEntity>,
  ) {}

  async create(createCvDto: CreateCvDto): Promise<CvEntity> {
    const { skillIds, ...cvData } = createCvDto;

    const cv = this.cvRepository.create(cvData);
    cv.skills = await this.resolveSkills(skillIds);

    return this.cvRepository.save(cv);
  }

  findAll(): Promise<CvEntity[]> {
    return this.cvRepository.find({ relations: ['skills', 'user'] });
  }

  async findOne(id: number): Promise<CvEntity> {
    const cv = await this.cvRepository.findOne({
      where: { id },
      relations: ['skills', 'user'],
    });

    if (!cv) {
      throw new NotFoundException(`Cv with id ${id} not found`);
    }

    return cv;
  }

  async update(id: number, updateCvDto: UpdateCvDto): Promise<CvEntity> {
    const cv = await this.findOne(id);
    const { skillIds, ...cvData } = updateCvDto;

    Object.assign(cv, cvData);
    if (skillIds !== undefined) {
      cv.skills = await this.resolveSkills(skillIds);
    }

    return this.cvRepository.save(cv);
  }

  async remove(id: number): Promise<void> {
    const result = await this.cvRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Cv with id ${id} not found`);
    }
  }

  /**
   * Turns a list of skill ids coming from the DTO into the actual
   * SkillEntity instances TypeORM needs to populate the many-to-many
   * relation (it cannot relate rows from bare numbers).
   */
  private async resolveSkills(skillIds?: number[]): Promise<SkillEntity[]> {
    if (!skillIds || skillIds.length === 0) {
      return [];
    }

    return this.skillRepository.findBy({ id: In(skillIds) });
  }
}
