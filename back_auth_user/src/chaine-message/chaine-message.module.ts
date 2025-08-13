import { Module } from '@nestjs/common';
import { ChaineMessageController } from './chaine-message.controller';
import { ChaineMessageService } from './chaine-message.service';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [ChaineMessageController],
  providers: [ChaineMessageService, PrismaService]
})
export class ChaineMessageModule {}
