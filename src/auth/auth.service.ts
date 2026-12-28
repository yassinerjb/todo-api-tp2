import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { UserEntity } from '../user/entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { Role } from '../user/enums/role.enum';

const SALT_ROUNDS = 10;

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto): Promise<Omit<UserEntity, 'password'>> {
    const existing = await this.userRepository.findOne({
      where: [
        { username: registerDto.username },
        { email: registerDto.email },
      ],
    });

    if (existing) {
      throw new ConflictException(
        "Ce nom d'utilisateur ou cet email est déjà utilisé.",
      );
    }

    const hashedPassword = await bcrypt.hash(registerDto.password, SALT_ROUNDS);

    const user = await this.userRepository.save({
      username: registerDto.username,
      email: registerDto.email,
      password: hashedPassword,
      role: Role.USER,
    });

    const { password, ...result } = user;
    return result;
  }

  async login(loginDto: LoginDto): Promise<{ accessToken: string }> {
    // `password` has `select: false` on the entity (see UserEntity): it
    // must be opted back in explicitly here, the one place that legitimately
    // needs the hash to compare it.
    const user = await this.userRepository
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.username = :username', { username: loginDto.username })
      .getOne();

    const passwordMatches = user
      ? await bcrypt.compare(loginDto.password, user.password)
      : false;

    if (!user || !passwordMatches) {
      // Deliberately the same error for "unknown username" and "wrong
      // password": telling them apart would let an attacker enumerate
      // valid usernames.
      throw new UnauthorizedException("Nom d'utilisateur ou mot de passe incorrect.");
    }

    const accessToken = await this.jwtService.signAsync({
      userId: user.id,
      role: user.role,
    });

    return { accessToken };
  }
}
