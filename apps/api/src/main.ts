// Primeiro import de propósito: os módulos leem `process.env` no momento em que
// são avaliados (JWT_SECRET no AuthModule, THROTTLE_* no AppModule), então o
// .env precisa estar carregado antes de qualquer um deles ser importado. Em
// container não há .env e o dotenv não faz nada — as variáveis vêm do compose.
import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // helmet() already strips X-Powered-By.
  app.use(helmet());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new AllExceptionsFilter());

  // No app.enableCors(): this API is only ever reached over the internal Docker
  // network by apps/web's server-side BFF — it is never exposed to the public
  // internet, so no cross-origin browser calls are expected.

  const port = Number(process.env.PORT ?? 4000);
  await app.listen(port);
  // eslint-disable-next-line no-console
  console.log(`[api] listening on :${port}`);
}

bootstrap();
