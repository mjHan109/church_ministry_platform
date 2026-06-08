import type { RoleCode, PermissionCode } from '@cmos/shared';

/** JWT access token payload — docs/architecture/auth.md */
export interface JwtPayload {
  sub: string;
  tenant_id: string;
  email: string;
  roles: RoleCode[];
  permissions: PermissionCode[];
  department_ids: string[];
  plan: string;
}

export type AuthUser = JwtPayload;

declare global {
  namespace Express {
    interface User extends JwtPayload {}
  }
}
