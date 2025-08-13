import { UserService } from './../user/user.service';
import { Body, Controller, Post, Get, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { ReqUser } from './jwt.strategy';

export type BodyAuth = { email: string; password: string };
export type RegisterUser = { email: string; name: string; password: string};
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService, private readonly userService: UserService) {}

  //route pour le login
  @Post('login')
  async login(@Body() bodyAuth: BodyAuth) {
    console.log({ bodyAuth });
    return await this.authService.login({bodyAuth})
  }

  @Post('register')
  async register(@Body() registerUser: RegisterUser) {
    console.log({ registerUser });
    return await this.authService.register({registerUser})
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  async authenticate(@Request() request: ReqUser) {
    console.log('{ request }', request.user.userId);
    return await this.userService.getUserById({ userId: request.user.userId});
  }
} 
