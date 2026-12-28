import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SkillEntity } from './entities/skill.entity';
import { CreateSkillDto } from './dto/create-skill.dto';
import { UpdateSkillDto } from './dto/update-skill.dto';

@Injectable()
export class SkillService {
  constructor(
    @InjectRepository(SkillEntity)
    private readonly skillRepository: Repository<SkillEntity>,
  ) {}

  create(createSkillDto: CreateSkillDto): Promise<SkillEntity> {
    return this.skillRepository.save(createSkillDto);
  }

  findAll(): Promise<SkillEntity[]> {
    return this.skillRepository.find();
  }

  async findOne(id: number): Promise<SkillEntity> {
    const skill = await this.skillRepository.findOneBy({ id });

    if (!skill) {
      throw new NotFoundException(`Skill with id ${id} not found`);
    }

    return skill;
  }

  async update(
    id: number,
    updateSkillDto: UpdateSkillDto,
  ): Promise<SkillEntity> {
    await this.findOne(id);
    await this.skillRepository.update(id, updateSkillDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.skillRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Skill with id ${id} not found`);
    }
  }
}
