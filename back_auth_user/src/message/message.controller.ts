import { Controller, Get, Post, Patch, Delete, Param, Body, Query } from '@nestjs/common';
import { MessageService } from './message.service';
import { Message } from '.prisma/client';

@Controller('message')
export class MessageController {
  constructor(private readonly messageService: MessageService) {}

  @Post('create')
  async createMessage(@Body() data: { content: string; chaineMessageId: number; userId: number }): Promise<Message> {
    return this.messageService.createMessage(data);
  }

  @Get(':id')
  async getMessageById(@Param('id') id: string): Promise<Message | null> {
    return this.messageService.getMessageById(+id);
  }

  @Patch(':id')
  async updateMessage(@Param('id') id: string, @Body() data: { content?: string }): Promise<Message> {
    return this.messageService.updateMessage(+id, data);
  }

  @Delete(':id')
  async deleteMessage(@Param('id') id: string): Promise<Message> {
    return this.messageService.deleteMessage(+id);
  }

  @Get()
  async findAll(@Query('chaineMessageId') chaineMessageId?: string): Promise<Message[]> {
    if (chaineMessageId) {
      return this.messageService.findAllByChaineMessageId(+chaineMessageId);
    }
    return this.messageService.findAll();
  }
}
