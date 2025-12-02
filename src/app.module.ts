import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { configuration } from './config/config';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [configuration] }),
    //this is example of async configuration
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('jwt.key') ?? '',
        signOptions: {
          expiresIn: configService.get<number>('jwt.expires') ?? 3600,
        },
      }),
    }),
  ],
  controllers: [AppController],
  providers: [
    AppService,
    //it is example of custom provider we cas use useClass, useValue, useFactory
    {
      provide: 'DB_CONFIG',
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        return {
          dbHost: configService.get<string>('db.host'),
          dbPort: configService.get<number>('db.port'),
          dbUsername: configService.get<string>('db.username'),
          dbPassword: configService.get<string>('db.password'),
        };
      },
    },
  ],
})
export class AppModule {}
