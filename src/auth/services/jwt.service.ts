import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class JwtAuthService {
  constructor(private readonly jwtService: JwtService) {}

  generateToken(userId: string): string {
    return this.jwtService.sign({ sub: userId });
  }

  validateToken(token: string): { sub: string } | null {
    try {
      const payload = this.jwtService.verify<{ sub: string }>(token);
      return payload;
    } catch {
      return null;
    }
  }
}
