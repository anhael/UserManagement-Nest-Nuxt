import { JwtService } from '@nestjs/jwt';
import { PrismaService } from './../prisma.service';
import { BodyAuth, RegisterUser } from './auth.controller';
import { Injectable } from '@nestjs/common';
import { hash, compare } from 'bcrypt';
import { UserPayload } from './jwt.strategy';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}
  async login({ bodyAuth }: { bodyAuth: BodyAuth }) {
    const { email, password } = bodyAuth;
    //  const hashedPassword = await this.hashPassword({ password });
    //  console.log({ hashedPassword, password });

    //vérification si l'user existe
    console.log('body_auth', email)
    const isUser = await this.prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (!isUser) {
      throw new Error('utilisateur invalide');
    }

    //vérification du mot de passe par rapport au passHashed
    const isValidPassword = await this.isPassValid({
      password,
      hashedPass: isUser.password,
    });

    if (!isValidPassword) {
      throw new Error('mot de passe invalide');
    }
    return await this.authenticateUser({ userId: isUser.id });
  }

  async register({ registerUser }: { registerUser: RegisterUser }) {
    const { email, password, name } = registerUser;
    const isUser = await this.prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (isUser) {
      throw new Error('compte déjà existant pour cet email');
    }

    console.log('idUser', isUser);

    const hashedPassword = await this.hashPassword({ password });

    // création d'un utilisateur avec prisma
    const userCreated = await this.prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
      },
    });

    return await this.authenticateUser({ userId: userCreated.id });
  }

  //hash du password
  private async hashPassword({ password }: { password: string }) {
    const hashedPass = hash(password, 10);
    return hashedPass;
  }
  private async isPassValid({
    password,
    hashedPass,
  }: {
    password: string;
    hashedPass: string;
  }) {
    const isValidPass = await compare(password, hashedPass);
    return isValidPass;
  }

  //authentification de l'user
  private async authenticateUser({ userId }: UserPayload) {
    const payload = { userId };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
