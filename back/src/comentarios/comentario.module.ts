import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Comentario, ComentarioSchema } from './comentario.schema';
import { ComentarioController } from './comentario.controller';
import { ComentarioService } from './comentario.service';
import { ComentarioRepository } from './comentario.repository';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Comentario.name, schema: ComentarioSchema }]),
    AuthModule
  ],
  controllers: [ComentarioController],
  providers: [ComentarioService, ComentarioRepository],
})
export class ComentarioModule {}