// src/auth/jwt.strategy.ts
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'SUPER_SECRET_KEY', // Nhớ thay bằng env hoặc string khớp trong AuthModule
    });
  }

  // Payload nhận được từ AuthService.login bên trên
  async validate(payload: any) {
    // Trả về object này sẽ được gắn vào req.user
    return { userId: payload.userId, email: payload.email };
  }
}