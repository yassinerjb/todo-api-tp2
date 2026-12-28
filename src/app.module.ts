import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommonModule } from './common/common.module';
import { TodoModule } from './todo/todo.module';
import { ExampleModule } from './example/example.module';
import { CvModule } from './cv/cv.module';
import { SkillModule } from './skill/skill.module';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      // Auto-creates/updates tables from entities. Convenient for a TP,
      // but should never be used against a real production database
      // (migrations should be used instead).
      synchronize: true,
      autoLoadEntities: true,
    }),
    CommonModule,
    TodoModule,
    ExampleModule,
    CvModule,
    SkillModule,
    UserModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
