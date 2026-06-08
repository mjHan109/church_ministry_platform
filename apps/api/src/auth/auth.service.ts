import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import type { RoleCode } from '@cmos/shared';
import { permissionsForRoles } from '@cmos/shared';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../common/services/audit.service';
import type { JwtPayload } from '../common/types/auth.types';
import { LoginDto, LoginResponseDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly auditService: AuditService,
  ) {}

  async login(dto: LoginDto): Promise<LoginResponseDto> {
    const user = await this.prisma.user.findFirst({
      where: { email: dto.email, status: 'active' },
      include: {
        tenant: { include: { subscription: true } },
        roleAssignments: { include: { role: true } },
      },
    });

    if (!user?.passwordHash) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const valid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!valid) {
      await this.auditService.log({
        tenantId: user.tenantId,
        actorId: user.id,
        action: 'login_failed',
        resourceType: 'users',
        metadata: { email: dto.email },
      });
      throw new UnauthorizedException('Invalid email or password');
    }

    const roles = user.roleAssignments.map(
      (a) => a.role.code as RoleCode,
    );
    const departmentIds = user.roleAssignments
      .map((a) => a.departmentId)
      .filter((id): id is string => id !== null);

    const permissions = permissionsForRoles(roles);
    const plan = user.tenant.subscription?.planTier ?? 'church_standard';

    const payload: JwtPayload = {
      sub: user.id,
      tenant_id: user.tenantId,
      email: user.email,
      roles,
      permissions,
      department_ids: departmentIds,
      plan,
    };

    const accessToken = await this.jwtService.signAsync(payload);
    const refreshExpires =
      this.configService.get<string>('JWT_REFRESH_EXPIRES_IN') ?? '7d';
    const refreshToken = await this.jwtService.signAsync(payload, {
      expiresIn: refreshExpires as `${number}d` | `${number}m`,
    });

    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    await this.auditService.log({
      tenantId: user.tenantId,
      actorId: user.id,
      action: 'login',
      resourceType: 'users',
      resourceId: user.id,
    });

    return {
      accessToken,
      refreshToken,
      expiresIn: this.configService.get<string>('JWT_ACCESS_EXPIRES_IN', '15m'),
      user: {
        id: user.id,
        email: user.email,
        displayName: user.displayName,
        tenantId: user.tenantId,
        roles,
        permissions,
      },
    };
  }

  me(user: JwtPayload) {
    return {
      id: user.sub,
      email: user.email,
      tenantId: user.tenant_id,
      roles: user.roles,
      permissions: user.permissions,
      departmentIds: user.department_ids,
      plan: user.plan,
    };
  }
}
