import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './modules/app.module';

const rateWindowMs = 60_000;
const rateLimit = 80;
const bucket = new Map<string, { count: number; windowStart: number }>();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.use((req: { ip?: string; path?: string }, res: { status: (code: number) => { json: (data: unknown) => void } }, next: () => void) => {
    const key = req.ip ?? 'unknown';
    const now = Date.now();
    const current = bucket.get(key);
    if (!current || now - current.windowStart > rateWindowMs) {
      bucket.set(key, { count: 1, windowStart: now });
      next();
      return;
    }
    current.count += 1;
    if (current.count > rateLimit) {
      res.status(429).json({ message: 'Too many requests' });
      return;
    }
    next();
  });
  await app.listen(process.env.PORT ? Number(process.env.PORT) : 3001);
}

void bootstrap();
