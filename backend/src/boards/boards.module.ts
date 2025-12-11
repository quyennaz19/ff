import { Module } from '@nestjs/common';
import { BoardsService } from './boards.service';
import { BoardsController } from './boards.controller';
import { PrismaModule } from 'src/prisma/prisma.module'; // Import PrismaModule

@Module({
  imports: [PrismaModule], // Đừng quên dòng này
  controllers: [BoardsController],
  providers: [BoardsService],
})
export class BoardsModule {}