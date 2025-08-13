import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { ChaineMessageService } from 'src/chaine-message/chaine-message.service';
import { ChaineMessageOnUserService } from './chaine-message-on-user.service';
import { ChaineMessageOnUser } from '@prisma/client';

@Controller('chaine-message-on-user')
export class ChaineMessageOnUserController {
    constructor(private readonly chaineMessageOnUserService: ChaineMessageOnUserService) {}

    @Post()
    async createChaineMessage(@Body() data: { chaineMessageId: number; userId : number; }): Promise<ChaineMessageOnUser> {
      return this.chaineMessageOnUserService.createChaineMessageOnUser(data);
    }
  
    @Get(':id')
    async getChaineMessageById(@Param('id') id: string): Promise<ChaineMessageOnUser | null> {
      return this.chaineMessageOnUserService.getChaineMessageOnUserById(+id);
    }
  
    @Patch(':id')
    async updateChaineMessage(@Param('id') id: string, @Body() data: { chaineMessageId: number; userId : number; }): Promise<ChaineMessageOnUser> {
      return this.chaineMessageOnUserService.updateChaineMessageOnUser(+id, data);
    }
  
    @Delete(':id')
    async deleteChaineMessage(@Param('id') id: string): Promise<ChaineMessageOnUser> {
      return this.chaineMessageOnUserService.deleteChaineMessageOnUser(+id);
    }
}
