import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { Message, ChaineMessage } from '.prisma/client';
import { ChaineMessageService } from 'src/chaine-message/chaine-message.service';

@Injectable()
export class MessageService {
  constructor(
    private prisma: PrismaService,
    private readonly chaineMessageService: ChaineMessageService,
  ) {}

  async createMessage(data: {
    content: string;
    chaineMessageId: number;
    userId: number;
  }): Promise<Message> {
    const { content, chaineMessageId, userId } = data;
    let chaineMessage: ChaineMessage;

    if (chaineMessageId || chaineMessageId != null) {
      // vérifie l'existance de le chaine de message avec l'ID fourni
      chaineMessage =
        await this.chaineMessageService.getChaineMessageById(chaineMessageId);
      if (!chaineMessage) {
        chaineMessage = await this.chaineMessageService.createChaineMessage({});
        //  throw new Error(`La chaîne de messages avec l'ID n'existe pas.`);
      }
    } else {
      // Crée une nouvelle chaîne de messages si l'ID n'est pas fourni
      chaineMessage = await this.chaineMessageService.createChaineMessage({name: `${userId}`});
    }
    return this.prisma.message.create({
      data: {
        content,
        chaineMessageId: chaineMessage.id,
        userId,
      },
    });
  }

  async getMessageById(id: number): Promise<Message | null> {
    return this.prisma.message.findUnique({ where: { id } });
  }

  async updateMessage(
    id: number,
    data: { content?: string },
  ): Promise<Message> {
    return this.prisma.message.update({ where: { id }, data });
  }

  async deleteMessage(id: number): Promise<Message> {
    return this.prisma.message.delete({ where: { id } });
  }

  async findAll(): Promise<Message[]> {
    return this.prisma.message.findMany();
  }

  async findAllByChaineMessageId(chaineMessageId: number): Promise<Message[]> {
    return this.prisma.message.findMany({
      where: { chaineMessageId },
    });
  }
}
