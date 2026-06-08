import { SetMetadata } from '@nestjs/common';
import type { PermissionCode } from '@cmos/shared';

export const PERMISSION_KEY = 'permission';

/** Requires `{resource}:{action}` per docs/06_PERMISSION_MATRIX.md */
export const RequirePermission = (permission: PermissionCode) =>
  SetMetadata(PERMISSION_KEY, permission);
