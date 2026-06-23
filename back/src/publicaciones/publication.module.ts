import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { Publication, PublicationSchema } from "./publication.schema";
import { CloudinaryModule } from "src/cloudinary/cloudinary.module";
import { PublicationController } from "./publication.controller";
import { PublicationService } from "./publication.service";
import { PublicationRepository } from "./publication.repository";
import { AuthModule } from "src/auth/auth.module";




@Module({
    imports:[
        MongooseModule.forFeature([{name:Publication.name,schema:PublicationSchema}]),
        CloudinaryModule,
        AuthModule
    ],
    controllers:[PublicationController],
    providers:[PublicationService,PublicationRepository],
})


export class PublicationModule{}


