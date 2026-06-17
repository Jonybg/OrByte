import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from 'src/users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { CloudinaryModule } from 'src/cloudinary/cloudinary.module';

@Module({
  imports:[
    UsersModule,
    CloudinaryModule,
    JwtModule.registerAsync({
      imports:[ConfigModule],
      useFactory:(configService: ConfigService)=>({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions:{expiresIn:'15m'}
      }),
      inject:[ConfigService]
    }),
  ],
  providers: [AuthService],
  controllers: [AuthController]
})
export class AuthModule {}
