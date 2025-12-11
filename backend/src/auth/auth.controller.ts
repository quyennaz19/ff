import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { LoginDto } from './dto/login.dto';
import { AuthGuard } from '@nestjs/passport'
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  create(@Body() createAuthDto: CreateAuthDto) { 
    return this.authService.register(createAuthDto);
  }
  @UseGuards(AuthGuard('jwt')) // Chặn nếu không có Token hợp lệ
  @Get('profile')
  getProfile(@Request() req) {
    // Khi Token hợp lệ, Passport sẽ giải mã và gắn user vào req.user
    return req.user;
  }
  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }
  
}