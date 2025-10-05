import { UsersService } from './../users/users.service';
import { UserDTO, UserResponse } from './../users/user.dto';
import { JwtAuthGuard } from './jwt-auth.guard';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './local-auth.guard';
import { Controller, Post, UseGuards, Request, Get, Body } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService, private userService: UsersService) {}

  @UseGuards(LocalAuthGuard)
  @Post('login')
  @ApiCreatedResponse({ description: 'User Login' })
  @ApiUnauthorizedResponse({ description: 'Wrong Username or Password' })
  @ApiBody({ type: UserDTO })
  async login(@Request() req: any) {
    return this.authService.login(req.user);
  }

  @Post('register')
  @ApiCreatedResponse({ description: 'User Registration' })
  @ApiBadRequestResponse({ description: 'Username/Password cannot be empty; Username already exists' })
  @ApiBody({ type: UserDTO })
  async register(@Body() user: UserDTO) {
    return this.userService.registerUser(user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  @ApiBearerAuth()
  @ApiOkResponse({ description: 'Gets Username and UserId' })
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  getProfile(@Request() req: UserResponse) {
    return req.user;
  }
}
