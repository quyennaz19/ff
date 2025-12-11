import { 
  Injectable, 
  UnauthorizedException, 
  BadRequestException, 
  ConflictException 
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { CreateAuthDto } from './dto/create-auth.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService, 
    private jwtService: JwtService
  ) {}

  // --- ĐĂNG KÝ ---
  async register(createAuthDto: CreateAuthDto) {
    // 1. Kiểm tra dữ liệu đầu vào
    if (!createAuthDto.email || !createAuthDto.password) {
        throw new BadRequestException('Email và Password là bắt buộc');
    }

    // 2. Kiểm tra xem Email đã tồn tại chưa
    const existingUser = await this.prisma.user.findUnique({
      where: { email: createAuthDto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email này đã được sử dụng');
    }

    // 3. Mã hóa mật khẩu
    const hashedPassword = await bcrypt.hash(createAuthDto.password, 10);
    
    // 4. Tạo User mới
    const newUser = await this.prisma.user.create({
      data: {
        email: createAuthDto.email,
        password: hashedPassword, // Lưu mật khẩu đã mã hóa
        name: createAuthDto.name,
      },
    });

    // 5. Trả về thông tin (LOẠI BỎ password để bảo mật)
    const { password, ...result } = newUser;
    return result;
  }

  // --- ĐĂNG NHẬP ---
  async login(loginDto: LoginDto) {
    console.log('--- BẮT ĐẦU LOGIN DEBUG ---');
    console.log('1. Email nhận được:', loginDto.email);
    console.log('2. Password nhận được (Plain):', loginDto.password);

    // 1. Tìm user theo email
    const user = await this.prisma.user.findUnique({ 
      where: { email: loginDto.email } 
    });

    // 2. Nếu không tìm thấy user -> Lỗi
    if (!user) {
      console.log('--> LỖI: Không tìm thấy user trong DB');
      throw new UnauthorizedException('Sai email hoặc mật khẩu');
    }

    console.log('3. User tìm thấy trong DB:', user.email);
    console.log('4. Password Hash trong DB:', user.password);

    // 3. So sánh mật khẩu
    const isMatch = await bcrypt.compare(loginDto.password, user.password);
    console.log('5. Kết quả so sánh bcrypt:', isMatch);
    
    // 4. Nếu sai mật khẩu -> Lỗi
    if (!isMatch) {
      console.log('--> LỖI: Hash không khớp');
      throw new UnauthorizedException('Sai email hoặc mật khẩu');
    }

    console.log('--> THÀNH CÔNG: Tạo Token');
    const payload = { userId: user.id, email: user.email };

    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}