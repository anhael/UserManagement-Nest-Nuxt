import { Injectable } from '@nestjs/common';
import { ChaineMessageOnUser } from '@prisma/client';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class ChaineMessageOnUserService {
    constructor(private prisma: PrismaService) {}

  async createChaineMessageOnUser(data: {  chaineMessageId: number; userId : number; }): Promise<ChaineMessageOnUser> {
    return this.prisma.chaineMessageOnUser.create({ data });
  }

  async getChaineMessageOnUserById(id: number): Promise<ChaineMessageOnUser | null> {
    return this.prisma.chaineMessageOnUser.findUnique({ where: { id } });
  }

  async updateChaineMessageOnUser(id: number, data: { chaineMessageId: number; userId : number; }): Promise<ChaineMessageOnUser> {
    return this.prisma.chaineMessageOnUser.update({ where: { id }, data });
  }

  async deleteChaineMessageOnUser(id: number): Promise<ChaineMessageOnUser> {
    return this.prisma.chaineMessageOnUser.delete({ where: { id } });
  }


}
