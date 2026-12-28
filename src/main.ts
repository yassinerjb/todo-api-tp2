import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      // Strips properties that are not defined in the DTO.
      whitelist: true,
      // Throws instead of silently stripping unknown properties.
      forbidNonWhitelisted: true,
      // Converts primitives (query params/path params are always strings)
      // to the types declared in the DTO, e.g. "2" -> 2 for pagination.
      transform: true,
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
