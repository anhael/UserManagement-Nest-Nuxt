import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { ChaineMessageService } from './chaine-message.service';
import { ChaineMessage } from '.prisma/client';

@Controller('chaine-message')
export class ChaineMessageController {
    constructor(private readonly chaineMessageService: ChaineMessageService) {}

  @Post()
  async createChaineMessage(@Body() data: { name?: string }): Promise<ChaineMessage> {
    return this.chaineMessageService.createChaineMessage(data);
  }

  @Get(':id')
  async getChaineMessageById(@Param('id') id: string): Promise<ChaineMessage | null> {
    return this.chaineMessageService.getChaineMessageById(+id);
  }

  @Patch(':id')
  async updateChaineMessage(@Param('id') id: string, @Body() data: { name?: string }): Promise<ChaineMessage> {
    return this.chaineMessageService.updateChaineMessage(+id, data);
  }

  @Delete(':id')
  async deleteChaineMessage(@Param('id') id: string): Promise<ChaineMessage> {
    return this.chaineMessageService.deleteChaineMessage(+id);
  }
}
