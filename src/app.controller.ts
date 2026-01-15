import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { AppService } from './app.service';
import type { setValue } from './types/setValue.request';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post()
  async set(@Body() data: setValue): Promise<string> {
    return await this.appService.post(data);
  }

  @Get()
  async get(@Query() key: string) {
    return await this.appService.getData(key);
  }
}
