import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { ChaineMessage } from '.prisma/client';

@Injectable()
export class ChaineMessageService {
    constructor(private prisma: PrismaService) {}

  async createChaineMessage(data: { name?: string }): Promise<ChaineMessage> {
    return this.prisma.chaineMessage.create({
        
    });
  }

  async getChaineMessageById(id: number): Promise<ChaineMessage | null> {
    return this.prisma.chaineMessage.findUnique({ where: { id } });
  }

  async updateChaineMessage(id: number, data: { name?: string }): Promise<ChaineMessage> {
    return this.prisma.chaineMessage.update({ where: { id }, data });
  }

  async deleteChaineMessage(id: number): Promise<ChaineMessage> {
    return this.prisma.chaineMessage.delete({ where: { id } });
  }
}
