import {
  HttpException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from 'src/users/models/user';
import { UserService } from 'src/users/user.service';
import { JwtSecrete } from './constant';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  validate(userName: string, password: string): User | undefined {
    const user = this.userService.getUserByName(userName);

    if (!user) return undefined;

    return user.password === password ? user : undefined;
  }

  login(user: User): { token: string } {
    const tokenData = {
      userId: user.userId,
      userName: user.userName,
    };

    return {
      token: this.jwtService.sign(tokenData),
    };
  }

  verify(token: string): User {
    const tokenData = this.jwtService.verify(token, { secret: JwtSecrete });
    const user = this.userService.getUserByName(tokenData?.userName);

    if (!user) throw new UnauthorizedException('user not found');
    return user;
  }
}
