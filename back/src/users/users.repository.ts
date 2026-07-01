import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { User, UserDocument } from "./schemas/user.schema";
import { Model } from "mongoose";
import { CreateUserDto } from "./dto/create-user.dto";




@Injectable()
export class UsersRepository{
    constructor(@InjectModel(User.name) private readonly userModel: Model<UserDocument>){}



    async create(createUserDto: CreateUserDto, imagenUrl:string):Promise<UserDocument>{
        const newUser = new this.userModel({
            ...createUserDto,
            imagenPerfil:imagenUrl
    });
    return newUser.save()
}

    async findByEmail(correo: string): Promise<UserDocument | null> {
        return this.userModel.findOne({ correo: correo.toLowerCase() }).exec();
  }

    async findByUsername(username: string): Promise<UserDocument | null> {
        return this.userModel.findOne({ username: username.toLowerCase() }).exec();
  }


  async findByEmailOrUsername(identifier: string): Promise<UserDocument | null> {
    return this.userModel.findOne({
      $or: [
        { correo: identifier.toLowerCase() },
        { username: identifier.toLowerCase() }
      ]
    })
    .select('+contrasena')
    .exec();
  }


async findById(id: string): Promise<UserDocument | null> {
  return this.userModel.findById(id).exec();
}


async findAll(): Promise<UserDocument[]> {
  return this.userModel.find().select('-contrasena').exec();
}

async setActivo(id: string, activo: boolean): Promise<UserDocument | null> {
  return this.userModel.findByIdAndUpdate(id, { activo }, { new: true }).exec();
}


}