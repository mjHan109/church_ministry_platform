import {
  permissionsForRoles,
  canAccess,
  type PermissionCode,
  type RoleCode,
} from "@cmos/shared";

export type Permission = PermissionCode;
export type Role = RoleCode;

export { permissionsForRoles, canAccess as can };

/** Dev mock — replace with JWT/session per docs/architecture/auth.md */
export const mockDevUser = {
  tenantId: "tenant-demo",
  displayName: "데모 리더",
  roles: ["worship_leader", "cell_leader"] as Role[],
  permissions: permissionsForRoles(["worship_leader", "cell_leader"]),
};
