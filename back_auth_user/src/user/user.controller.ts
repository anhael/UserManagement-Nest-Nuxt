import { Controller, Get, Param, Patch, Body } from '@nestjs/common';
import { UserService } from './user.service';

// préfix de tous les routes
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Get('userList')
  getUsers() {
    return this.userService.getUsers();
  }

  //get un user by id
  @Get(':userId')
  getUser(@Param('userId') userId: string) {
    const numericUserId = Number(userId);
    return this.userService.getUserById({
      userId: numericUserId,
    });
  }

  @Patch('update/:id')
  async updateMessage(@Param('id') id: string, @Body() data: { name: string }){
    return this.userService.updateUser(+id, data);
  }

}
