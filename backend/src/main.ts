import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common'; 

// async function bootstrap() {
//   const app = await NestFactory.create(AppModule);

//   // 2. Thêm dòng này để kích hoạt validate toàn bộ ứng dụng
//   app.useGlobalPipes(new ValidationPipe({
//     whitelist: true, // Tự động loại bỏ các field không khai báo trong DTO
//   }));

//   await app.listen(3000);
// }
// bootstrap();
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: true, 
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });
  
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  await app.listen(3000);
}
bootstrap();