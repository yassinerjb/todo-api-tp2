import { NestFactory } from '@nestjs/core';
import {
  randFirstName,
  randLastName,
  randJobTitle,
  randUserName,
  randEmail,
  randWord,
  randNumber,
  randFilePath,
} from '@ngneat/falso';
import { AppModule } from '../app.module';
import { SkillService } from '../skill/skill.service';
import { AuthService } from '../auth/auth.service';
import { CvService } from '../cv/cv.service';

/**
 * Standalone Nest application (no HTTP server) used only to seed the
 * database with fake data for manual testing. It is a thin layer over
 * Nest's IoC container: `createApplicationContext` boots every module
 * exactly like a normal app, but without binding to a port, and `app.get()`
 * retrieves any exported provider (here, the same services the HTTP
 * controllers use, so the seed data goes through the exact same
 * validation/relations logic).
 *
 * Run with: `npm run seed:cvs` (see package.json), i.e. `ts-node
 * src/commands/cv.seeder.ts`. All imports in this file (and in every file
 * it imports) MUST stay relative, never aliased, for ts-node to resolve
 * them without the Nest CLI's webpack/path-mapping step.
 */
const SKILLS_TO_SEED = 6;
const USERS_TO_SEED = 4;
const CVS_TO_SEED = 10;

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const skillService = app.get(SkillService);
  const authService = app.get(AuthService);
  const cvService = app.get(CvService);

  const skills = await Promise.all(
    Array.from({ length: SKILLS_TO_SEED }, () =>
      skillService.create({ designation: randWord() }),
    ),
  );

  // Seeded through AuthService (not a plain repository.save) so every
  // password is hashed exactly like a real registration would.
  const users = await Promise.all(
    Array.from({ length: USERS_TO_SEED }, () =>
      authService.register({
        username: randUserName(),
        email: randEmail(),
        password: 'password123',
      }),
    ),
  );

  for (let i = 0; i < CVS_TO_SEED; i++) {
    const skillCount = randNumber({ min: 1, max: 3 });
    const skillIds = skills
      .slice(0, skillCount)
      .sort(() => Math.random() - 0.5)
      .map((skill) => skill.id);

    const owner = users[randNumber({ min: 0, max: users.length - 1 })];

    await cvService.create(
      {
        name: randLastName(),
        firstname: randFirstName(),
        age: randNumber({ min: 20, max: 60 }),
        cin: String(randNumber({ min: 10000000, max: 99999999 })),
        job: randJobTitle(),
        path: randFilePath(),
        skillIds,
      },
      owner.id,
    );
  }

  console.log(
    `Seed terminé : ${SKILLS_TO_SEED} skills, ${USERS_TO_SEED} users, ${CVS_TO_SEED} cvs.`,
  );

  await app.close();
}

bootstrap();
