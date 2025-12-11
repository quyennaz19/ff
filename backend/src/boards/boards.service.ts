import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateBoardDto } from './dto/create-board.dto';

@Injectable()
export class BoardsService {
  constructor(private prisma: PrismaService) {}

  // Tạo bảng mới
  create(createBoardDto: CreateBoardDto, userId: number) {
    return this.prisma.board.create({
      data: {
        title: createBoardDto.title,
        userId: userId,
      },
    });
  }

  // Lấy danh sách bảng của User
  findAll(userId: number) {
    return this.prisma.board.findMany({
      where: { userId: userId },
      orderBy: { createdAt: 'desc' },
      include: { 
        tasks: true, // Lấy sơ qua tasks để đếm số lượng nếu cần
      }, 
    });
  }

  // Lấy chi tiết 1 bảng (quan trọng để hiển thị giao diện chính)
  async findOne(id: number, userId: number) {
    const board = await this.prisma.board.findFirst({
      where: { 
        id: id,
        userId: userId // Bảo mật: Chỉ lấy nếu board thuộc về user này
      },
      include: { tasks: true }, // Load toàn bộ task để hiển thị
    });

    if (!board) throw new NotFoundException('Board not found');
    return board;
  }
  
  // Xóa bảng
  async remove(id: number, userId: number) {
    // Cần kiểm tra quyền sở hữu trước khi xóa (Prisma lo phần where)
    return this.prisma.board.deleteMany({
      where: {
        id: id,
        userId: userId
      }
    });
  }
}