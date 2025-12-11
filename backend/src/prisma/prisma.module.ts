import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Module({
  providers: [PrismaService],
  exports: [PrismaService], // Quan trọng: export để module khác dùng được
})
export class PrismaModule {}