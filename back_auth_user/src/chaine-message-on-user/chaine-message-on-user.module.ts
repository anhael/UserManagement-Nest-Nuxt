import { Module } from '@nestjs/common';
import { ChaineMessageOnUserController } from './chaine-message-on-user.controller';
import { ChaineMessageOnUserService } from './chaine-message-on-user.service';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [ChaineMessageOnUserController],
  providers: [ChaineMessageOnUserService, PrismaService]
})
export class ChaineMessageOnUserModule {}
