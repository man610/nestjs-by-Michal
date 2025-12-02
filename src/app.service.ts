import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AppService {
  constructor(
    private readonly jwtService: JwtService,
    @Inject('DB_CONFIG') private readonly dbConfig: any,
    private readonly configService: ConfigService,
  ) {}
  getHello(): string {
    const payload = { username: 'testuser', sub: 1 };
    const token = this.jwtService.sign(payload);
    return token;
  }

  getConstants() {
    return this.dbConfig;
  }

  getJwtSecret(): string {
    return this.configService.get<string>('jwt.key') ?? '';
  }
}
