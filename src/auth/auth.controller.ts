import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDto } from './dto/RegisterUser.dto';
import { LoginUserDto } from './dto/LoginUser.dto';
import { UseGuards, Get, Request } from '@nestjs/common';
import { AuthGuard } from './auth.guard';
import { UserService } from '../user/user.service';
import { first } from 'rxjs';


@Controller('auth') //  auth/Register
export class AuthController {
    constructor(private readonly authService: AuthService, private readonly userService: UserService) { }
    @Post('Register')
    async register(@Body() registeruserdto: RegisterUserDto) {
        const result = await this.authService.registeruser(registeruserdto);
        return result;
    }

    @Post('Login')
    async login(@Body() loginuserdto: LoginUserDto) {
        const result = await this.authService.loginuser(loginuserdto);
        return result;
    }

    @UseGuards(AuthGuard)
    @Get('profile')
    async getProfile(@Request() req) {
        const user = await this.userService.findById(req.user.sub);
        if (!user) {
            return { error: 'User not found' };
        }

        return {
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            role: user.role
        }
    }
}