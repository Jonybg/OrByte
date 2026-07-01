import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { PublicationModule } from './publicaciones/publication.module';
import { ComentarioModule } from './comentarios/comentario.module';
import { EstadisticasModule } from './estadisticas/estadisticas.mudule';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URI'),
      }),
      inject: [ConfigService],
    }),
    UsersModule,
    AuthModule,
    PublicationModule,
    ComentarioModule,
    EstadisticasModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
