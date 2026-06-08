/**
 * Single source of truth for RBAC.
 * Synced with docs/06_PERMISSION_MATRIX.md — update both when changing permissions.
 *
 * Permission code format: `{resource}:{action}` (NestJS @RequirePermission)
 */

export type PermissionCode =
  | "tenant.settings:read"
  | "tenant.settings:update"
  | "tenant.billing:read"
  | "tenant.billing:admin"
  | "users:read"
  | "users.invite:create"
  | "users.roles:admin"
  | "audit_logs:read"
  | "departments:read"
  | "departments:create"
  | "departments:update"
  | "members:read"
  | "members:create"
  | "members:update"
  | "members:delete"
  | "attendance.service:read"
  | "attendance.service:create"
  | "attendance.cell:read"
  | "attendance.cell:create"
  | "songs:read"
  | "songs:create"
  | "songs:update"
  | "songs:delete"
  | "setlists:read"
  | "setlists:create"
  | "setlists:update"
  | "setlists:delete"
  | "rehearsals:read"
  | "rehearsals:create"
  | "rehearsals:update"
  | "team_roster:read"
  | "team_roster:update"
  | "visitors:read"
  | "visitors:create"
  | "visitors:update"
  | "visitors:delete"
  | "follow_up_tasks:read"
  | "follow_up_tasks:create"
  | "follow_up_tasks:update"
  | "follow_up_tasks:delete"
  | "pipeline_reports:read"
  | "offerings:read"
  | "offerings:create"
  | "budgets:read"
  | "budgets:create"
  | "budgets:update"
  | "budgets:approve"
  | "finance_reports:read"
  | "events:read"
  | "events:create"
  | "events:update"
  | "rsvp:read"
  | "rsvp:create"
  | "prayer_requests:read"
  | "prayer_requests:create"
  | "prayer_requests:update"
  | "prayer_teams:read"
  | "prayer_teams:update"
  | "ai.generate:create"
  | "handover.initiate:create"
  | "handover.accept:update";

export type RoleCode =
  | "church_admin"
  | "ministry_admin"
  | "worship_leader"
  | "executive"
  | "cell_leader"
  | "teacher"
  | "newcomer_manager"
  | "finance_manager"
  | "event_manager"
  | "prayer_coordinator"
  | "media_team"
  | "member"
  | "collaborator";

/** All permissions seeded to DB (docs/06 section 5 API map) */
export const ALL_PERMISSIONS: ReadonlyArray<{
  resource: string;
  action: string;
  code: PermissionCode;
}> = [
  { resource: "tenant.settings", action: "read", code: "tenant.settings:read" },
  { resource: "tenant.settings", action: "update", code: "tenant.settings:update" },
  { resource: "tenant.billing", action: "read", code: "tenant.billing:read" },
  { resource: "tenant.billing", action: "admin", code: "tenant.billing:admin" },
  { resource: "users", action: "read", code: "users:read" },
  { resource: "users.invite", action: "create", code: "users.invite:create" },
  { resource: "users.roles", action: "admin", code: "users.roles:admin" },
  { resource: "audit_logs", action: "read", code: "audit_logs:read" },
  { resource: "departments", action: "read", code: "departments:read" },
  { resource: "departments", action: "create", code: "departments:create" },
  { resource: "departments", action: "update", code: "departments:update" },
  { resource: "members", action: "read", code: "members:read" },
  { resource: "members", action: "create", code: "members:create" },
  { resource: "members", action: "update", code: "members:update" },
  { resource: "members", action: "delete", code: "members:delete" },
  { resource: "attendance.service", action: "read", code: "attendance.service:read" },
  { resource: "attendance.service", action: "create", code: "attendance.service:create" },
  { resource: "attendance.cell", action: "read", code: "attendance.cell:read" },
  { resource: "attendance.cell", action: "create", code: "attendance.cell:create" },
  { resource: "songs", action: "read", code: "songs:read" },
  { resource: "songs", action: "create", code: "songs:create" },
  { resource: "songs", action: "update", code: "songs:update" },
  { resource: "songs", action: "delete", code: "songs:delete" },
  { resource: "setlists", action: "read", code: "setlists:read" },
  { resource: "setlists", action: "create", code: "setlists:create" },
  { resource: "setlists", action: "update", code: "setlists:update" },
  { resource: "setlists", action: "delete", code: "setlists:delete" },
  { resource: "rehearsals", action: "read", code: "rehearsals:read" },
  { resource: "rehearsals", action: "create", code: "rehearsals:create" },
  { resource: "rehearsals", action: "update", code: "rehearsals:update" },
  { resource: "team_roster", action: "read", code: "team_roster:read" },
  { resource: "team_roster", action: "update", code: "team_roster:update" },
  { resource: "visitors", action: "read", code: "visitors:read" },
  { resource: "visitors", action: "create", code: "visitors:create" },
  { resource: "visitors", action: "update", code: "visitors:update" },
  { resource: "visitors", action: "delete", code: "visitors:delete" },
  { resource: "follow_up_tasks", action: "read", code: "follow_up_tasks:read" },
  { resource: "follow_up_tasks", action: "create", code: "follow_up_tasks:create" },
  { resource: "follow_up_tasks", action: "update", code: "follow_up_tasks:update" },
  { resource: "follow_up_tasks", action: "delete", code: "follow_up_tasks:delete" },
  { resource: "pipeline_reports", action: "read", code: "pipeline_reports:read" },
  { resource: "offerings", action: "read", code: "offerings:read" },
  { resource: "offerings", action: "create", code: "offerings:create" },
  { resource: "budgets", action: "read", code: "budgets:read" },
  { resource: "budgets", action: "create", code: "budgets:create" },
  { resource: "budgets", action: "update", code: "budgets:update" },
  { resource: "budgets", action: "approve", code: "budgets:approve" },
  { resource: "finance_reports", action: "read", code: "finance_reports:read" },
  { resource: "events", action: "read", code: "events:read" },
  { resource: "events", action: "create", code: "events:create" },
  { resource: "events", action: "update", code: "events:update" },
  { resource: "rsvp", action: "read", code: "rsvp:read" },
  { resource: "rsvp", action: "create", code: "rsvp:create" },
  { resource: "prayer_requests", action: "read", code: "prayer_requests:read" },
  { resource: "prayer_requests", action: "create", code: "prayer_requests:create" },
  { resource: "prayer_requests", action: "update", code: "prayer_requests:update" },
  { resource: "prayer_teams", action: "read", code: "prayer_teams:read" },
  { resource: "prayer_teams", action: "update", code: "prayer_teams:update" },
  { resource: "ai.generate", action: "create", code: "ai.generate:create" },
  { resource: "handover.initiate", action: "create", code: "handover.initiate:create" },
  { resource: "handover.accept", action: "update", code: "handover.accept:update" },
] as const;

/** Role → permissions (docs/06 section 3 matrix) */
export const ROLE_PERMISSIONS: Record<RoleCode, readonly PermissionCode[]> = {
  church_admin: ALL_PERMISSIONS.map((p) => p.code),
  ministry_admin: [
    "users:read",
    "departments:read",
    "members:read",
    "members:create",
    "members:update",
    "attendance.service:read",
    "attendance.service:create",
    "attendance.cell:read",
    "attendance.cell:create",
    "songs:read",
    "setlists:read",
    "rehearsals:read",
    "team_roster:read",
    "visitors:read",
    "visitors:create",
    "visitors:update",
    "follow_up_tasks:read",
    "follow_up_tasks:create",
    "follow_up_tasks:update",
    "pipeline_reports:read",
    "ai.generate:create",
    "handover.initiate:create",
    "handover.accept:update",
  ],
  worship_leader: [
    "songs:read",
    "songs:create",
    "songs:update",
    "setlists:read",
    "setlists:create",
    "setlists:update",
    "rehearsals:read",
    "rehearsals:create",
    "rehearsals:update",
    "team_roster:read",
    "team_roster:update",
    "ai.generate:create",
    "handover.initiate:create",
    "handover.accept:update",
  ],
  executive: [
    "departments:read",
    "members:read",
    "attendance.service:read",
    "visitors:read",
    "pipeline_reports:read",
    "offerings:read",
    "budgets:read",
    "finance_reports:read",
    "audit_logs:read",
  ],
  cell_leader: [
    "members:read",
    "attendance.cell:read",
    "attendance.cell:create",
    "ai.generate:create",
    "handover.initiate:create",
    "handover.accept:update",
  ],
  teacher: [
    "members:read",
    "attendance.cell:read",
    "attendance.cell:create",
  ],
  newcomer_manager: [
    "visitors:read",
    "visitors:create",
    "visitors:update",
    "follow_up_tasks:read",
    "follow_up_tasks:create",
    "follow_up_tasks:update",
    "pipeline_reports:read",
    "ai.generate:create",
    "handover.initiate:create",
    "handover.accept:update",
  ],
  finance_manager: [
    "offerings:read",
    "offerings:create",
    "budgets:read",
    "budgets:create",
    "budgets:update",
    "finance_reports:read",
  ],
  event_manager: [
    "events:read",
    "events:create",
    "events:update",
    "rsvp:read",
    "rsvp:create",
  ],
  prayer_coordinator: [
    "prayer_requests:read",
    "prayer_requests:update",
    "prayer_teams:read",
    "prayer_teams:update",
  ],
  media_team: [
    "songs:read",
    "setlists:read",
    "rehearsals:read",
    "team_roster:read",
  ],
  member: [
    "members:read",
    "attendance.service:read",
    "attendance.cell:read",
    "events:read",
    "rsvp:read",
    "rsvp:create",
    "prayer_requests:read",
    "prayer_requests:create",
  ],
  collaborator: [
    "songs:read",
    "setlists:read",
    "setlists:create",
    "setlists:update",
    "rehearsals:read",
  ],
};

export function permissionsForRoles(
  roles: RoleCode[],
): PermissionCode[] {
  const set = new Set<PermissionCode>();
  for (const role of roles) {
    for (const code of ROLE_PERMISSIONS[role] ?? []) {
      set.add(code);
    }
  }
  return Array.from(set);
}

export function canAccess(
  userPermissions: PermissionCode[],
  required: PermissionCode,
): boolean {
  return userPermissions.includes(required);
}

/** Route → required permission (docs/06 section 4) */
export const ROUTE_PERMISSIONS: Record<string, PermissionCode | null> = {
  "/dashboard": null,
  "/settings/organization": "tenant.settings:update",
  "/settings/billing": "tenant.billing:read",
  "/settings/users": "users:read",
  "/members": "members:read",
  "/worship": "setlists:read",
  "/cells": "attendance.cell:create",
  "/newcomers": "visitors:read",
  "/education": "members:read",
  "/executive": "pipeline_reports:read",
  "/finance": "offerings:read",
  "/events": "events:read",
  "/prayer": "prayer_requests:read",
  "/media": "team_roster:read",
  "/handover": "handover.initiate:create",
  "/ai": "ai.generate:create",
  "/admin": "tenant.settings:read",
};
