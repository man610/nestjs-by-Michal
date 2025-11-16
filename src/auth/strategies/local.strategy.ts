import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';
import { AuthService } from '../auth.service';

@Injectable()
export class Localstrategy extends PassportStrategy(Strategy) {
  constructor(private readonly authService: AuthService) {
    super({ usernameField: 'userName' });
  }

  validate(userName: string, password: string) {
    console.log(userName, ':', password);
    const user = this.authService.validate(userName, password);
    if (!user) throw new UnauthorizedException('user not found');
    return user;
  }
}
