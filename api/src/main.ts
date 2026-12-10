import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

const DEFAULT_PORT = 3000;
const DEFAULT_CORS_ORIGINS = [
  'http://localhost:3000',
  'http://localhost:4200',
  'http://localhost:5173',
];

function resolvePort(rawValue: string | undefined): number {
  const normalized = rawValue?.trim();
  if (!normalized) {
    return DEFAULT_PORT;
  }

  const port = Number(normalized);
  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    throw new RangeError(
      `PORT must be an integer between 1 and 65535. Received: ${rawValue}`,
    );
  }

  return port;
}

function resolveCorsOrigin(
  rawValue: string | undefined,
): boolean | string[] {
  const configuredOrigins = (rawValue ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  if (configuredOrigins.length === 0) {
    return DEFAULT_CORS_ORIGINS;
  }

  if (configuredOrigins.includes('*')) {
    return true;
  }

  return [...new Set(configuredOrigins)];
}

async function bootstrap(): Promise<void> {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: resolveCorsOrigin(process.env.CORS_ORIGIN),
    credentials: true,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Accept', 'Last-Event-ID'],
    exposedHeaders: ['Cache-Control', 'Content-Type'],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: false,
      },
      validationError: {
        target: false,
        value: false,
      },
    }),
  );

  app.enableShutdownHooks();

  const port = resolvePort(process.env.PORT);
  await app.listen(port, '0.0.0.0');
  logger.log(`HTTP server listening on port ${port}.`);
}

void bootstrap().catch((error: unknown) => {
  const logger = new Logger('Bootstrap');
  const details =
    error instanceof Error ? (error.stack ?? error.message) : String(error);

  logger.error('The application could not be started.', details);
  process.exit(1);
});