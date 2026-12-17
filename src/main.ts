import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS for client-side requests
  app.enableCors({
    origin: (origin, callback) => {
      const allowed = [
        'http://localhost:3000',
        'http://localhost:5173',
        'http://127.0.0.1:5173',
        'http://localhost:8080',
        'https://www.goldstandardcars.co.ke',
        'https://goldstandardcars.co.ke',
      ];
      // Allow any vercel.app subdomain, goldstandardcars.co.ke domain, and your deployed IP host
      const isAllowed = !origin ||
        allowed.includes(origin) ||
        /https?:\/\/.*\.vercel\.app$/.test(origin) ||
        /^https?:\/\/(www\.)?goldstandardcars\.co\.ke$/.test(origin) ||
        /^https?:\/\/137\.184\.12\.97(?::\d+)?$/.test(origin);
      callback(null, isAllowed);
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'user-id'],
    credentials: true,
  });
  
  await app.listen(process.env.PORT ?? 3001);
  console.log(`🚀 Server running on http://localhost:${process.env.PORT ?? 3001}`);
}
bootstrap();
