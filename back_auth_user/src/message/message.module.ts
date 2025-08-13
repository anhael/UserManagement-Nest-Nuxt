import { Module } from '@nestjs/common';
import { MessageController } from './message.controller';
import { MessageService } from './message.service';
import { PrismaService } from 'src/prisma.service';
import { ChaineMessageService } from 'src/chaine-message/chaine-message.service';

@Module({
  controllers: [MessageController],
  providers: [MessageService, PrismaService, ChaineMessageService]
})
export class MessageModule {}
