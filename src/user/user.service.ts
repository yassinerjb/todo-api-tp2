import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  findAll(): Promise<UserEntity[]> {
    return this.userRepository.find();
  }

  async findOne(id: number): Promise<UserEntity> {
    const user = await this.userRepository.findOneBy({ id });

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    return user;
  }

  /**
   * TP2 slide 13's remark: "le propriétaire de l'application peut ajouter
   * des rôles à tout moment" — this is that mechanism. Guarded by
   * JwtAuthGuard + AdminGuard at the controller level (see UserController).
   */
  async updateRole(id: number, role: string): Promise<UserEntity> {
    await this.findOne(id);
    await this.userRepository.update(id, { role });
    return this.findOne(id);
  }
}
