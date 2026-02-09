import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';
import { RegisterUserDto } from 'src/auth/dto/RegisterUser.dto';

@Injectable()
export class UserService {

    constructor(@InjectModel(User.name) private userModel: Model<User>) { }


    async CreateUser(registeruserdto: RegisterUserDto) {

        try {
            const user = await this.userModel.create({
                firstName: registeruserdto.firstName,
                lastName: registeruserdto.lastName,
                email: registeruserdto.email,
                password: registeruserdto.password,
                role: registeruserdto.role,
            })
            return { message: 'user registered successfully', user };

        } catch (err) {
            const e = err as { code?: number };
            const DuplicateKeyErrorCode = 11000;
            if (e.code === DuplicateKeyErrorCode) {
                throw new ConflictException('Email already exists');
            }
            throw err;
        }




    }

    async findByEmail(email: string) {
        return this.userModel.findOne({ email, });

    }

    async findById(id: string) {
        return this.userModel.findById(id);
    }
}


