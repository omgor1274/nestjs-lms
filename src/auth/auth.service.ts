import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { RegisterUserDto } from './dto/RegisterUser.dto';
import { LoginUserDto } from './dto/LoginUser.dto';

@Injectable()
export class AuthService {
    constructor(private readonly userservice: UserService, private jwtService: JwtService) { }

    async registeruser(registeruserdto: RegisterUserDto) {
        console.log(registeruserdto);

        //password hashing
        const hash = await bcrypt.hash(registeruserdto.password, 10);
        console.log('hashed password', hash);


        const user = await this.userservice.CreateUser({ ...registeruserdto, password: hash });

        const payload = { sub: user.user._id, Role: 'admin' };
        const token = await this.jwtService.signAsync(payload);
        console.log('Generated JWT token:', token);
        return { user, token };
    }

    async loginuser(loginuserdto: LoginUserDto) {
        const { email, password } = loginuserdto;
        const user = await this.userservice.findByEmail(email);
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }
        const ispasswordvalid = await bcrypt.compare(password, user.password);
        if (!ispasswordvalid) {
            throw new UnauthorizedException('Invalid credentials');
        }
        const payload = { sub: user._id, roles: ['admin'], };
        const token = await this.jwtService.signAsync(payload);
        return { message: "Login successful", name: user.firstName + " " + user.lastName, email: user.email, role: user.role, token };

    }
}