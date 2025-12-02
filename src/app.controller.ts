import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('constants')
  getConstants() {
    return this.appService.getConstants();
  }

  @Get('jwt-secret')
  getJwtSecret(): string {
    return this.appService.getJwtSecret();
  }
}
