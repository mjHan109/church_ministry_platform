import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { AuthUser } from '../types/auth.types';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

@Injectable()
export class TenantGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest<{
      user?: AuthUser;
      params?: { tenantId?: string };
    }>();
    const user = request.user;
    if (!user?.tenant_id) {
      throw new ForbiddenException('Tenant context required');
    }
    const paramTenantId = request.params?.tenantId;
    if (paramTenantId && paramTenantId !== user.tenant_id) {
      throw new ForbiddenException('Cross-tenant access denied');
    }
    return true;
  }
}
