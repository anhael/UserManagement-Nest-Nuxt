import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}
  async getUsers() {
    const users = await this.prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
      },
    });
    return users;
  }

  async getUserById({ userId }: { userId: number }) {
    const users = await this.prisma.user.findUnique({
      where: {
        id: userId,
      },
      select: {
        id: true,
        email: true,
        name: true,
      },
    });
    return users;
  }

  async updateUser(id: number, data: { name: string }) {
    return this.prisma.user.update({
      where: { id },
      data: {
        name: data.name, 
      },
    });
  }
  // getUsers() {
  //     return [{id: 1,
  //     firstname: 'Test'}];
  //   }
}
