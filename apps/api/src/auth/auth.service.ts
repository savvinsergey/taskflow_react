import {Injectable, UnauthorizedException} from '@nestjs/common';
import * as argon2 from 'argon2';
import { PrismaService } from '../prisma/prisma.service';
import type { CurrentUser } from "contracts";

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async validateCredentials(email: string, password: string): Promise<CurrentUser> {
    const user = await this.prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        name: true,
        passwordHash: true,
      }
    });

    if (!user || !(await argon2.verify(user.passwordHash, password))) {
      throw new UnauthorizedException('Неверный email или пароль');
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
    };
  }

  async getCurrentUser(id: string): Promise<CurrentUser> {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
      }
    });

    if (!user) {
      throw new UnauthorizedException('Пользователь не авторизован');
    }

    return user;
  }
}
