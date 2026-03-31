import { Body, Controller, Get, Headers, Patch, Post } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('cabinet/me')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  me(@Headers('x-user-id') userId?: string) {
    return this.usersService.getProfile(userId);
  }

  @Patch('password')
  changePassword(
    @Headers('x-user-id') userId: string | undefined,
    @Body() body: { currentPassword: string; newPassword: string },
  ) {
    return this.usersService.changePassword(userId, body);
  }

  @Post('password')
  changePasswordPost(
    @Headers('x-user-id') userId: string | undefined,
    @Body() body: { currentPassword: string; newPassword: string },
  ) {
    return this.usersService.changePassword(userId, body);
  }
}
