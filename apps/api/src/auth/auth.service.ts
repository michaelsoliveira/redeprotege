import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { PrismaService } from '../common/prisma/prisma.service';
import { AuditAction } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async login(email: string, password: string, ip?: string) {
    const user = await this.prisma.adminUser.findUnique({ where: { email } });

    // Constant-shape failure path: run a dummy verify even when the user doesn't exist,
    // so login timing doesn't reveal whether an email is registered.
    const passwordHash = user?.passwordHash ?? '$argon2id$v=19$m=19456,t=2,p=1$AAAAAAAAAAAAAAAAAAAAAA$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';
    const isValid = await argon2.verify(passwordHash, password).catch(() => false);

    if (!user || !user.isActive || !isValid) {
      await this.logAudit(user?.id, AuditAction.LOGIN_FAILED, ip);
      throw new UnauthorizedException('Credenciais inválidas.');
    }

    await this.prisma.adminUser.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });
    await this.logAudit(user.id, AuditAction.LOGIN, ip);

    const token = await this.jwt.signAsync({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      accessToken: token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    };
  }

  async logout(userId: string, ip?: string) {
    await this.logAudit(userId, AuditAction.LOGOUT, ip);
  }

  async me(userId: string) {
    const user = await this.prisma.adminUser.findUnique({ where: { id: userId } });
    if (!user) throw new UnauthorizedException();
    return { id: user.id, name: user.name, email: user.email, role: user.role };
  }

  private async logAudit(actorId: string | undefined, action: AuditAction, ip?: string) {
    if (!actorId) return;
    await this.prisma.auditLog.create({
      data: { actorId, action, entityType: 'AdminUser', entityId: actorId, ip },
    });
  }
}
