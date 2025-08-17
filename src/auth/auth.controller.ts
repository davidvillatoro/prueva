import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginUserDTO } from './dto/login_user.dto';
import { CreateUserDto } from './dto/create_user.dto';
import { Auth } from './decorators/auth.decorator';
import { GetUserD } from './decorators';
import { ValidRoles } from './interfaces/validRoles';
import type { User } from 'generated/prisma';


@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('login')
  login(@Body() loginUserDTO: LoginUserDTO) {
    return this.authService.loginUser(loginUserDTO);
  }



  @Post('register')
  create(@Body() createUserDto: CreateUserDto) {
    return this.authService.create(createUserDto);
  }


  @Get('check-auth-status')
  @Auth()
  checkAuthStatus(
    @GetUserD() user: User
  ) {
    return this.authService.checkAuthStatus(user)
  }

  @Get('private')
  @Auth(ValidRoles.ADMIN)
  testigPrivateRoute(
    @GetUserD() user: User
  ) {
    return {
      ok: true,
      user
    }
  }


}
