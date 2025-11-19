import { Module } from '@nestjs/common';
import { AutomapperModule } from '@automapper/nestjs';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { classes } from '@automapper/classes';
import { MapperProfile } from './profile/profile';
import {
  CamelCaseNamingConvention,
  PascalCaseNamingConvention,
} from '@automapper/core';

@Module({
  imports: [
    AutomapperModule.forRoot({
      strategyInitializer: classes(),
      // namingConventions: {
      //   source: new CamelCaseNamingConvention(),
      //   destination: new PascalCaseNamingConvention(),
      // },
    }),
  ],
  controllers: [AppController],
  providers: [AppService, MapperProfile],
})
export class AppModule {}
