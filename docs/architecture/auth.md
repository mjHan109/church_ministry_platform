# Authentication & Authorization

## Overview

CMOS uses **JWT-based authentication** with **role-based access control (RBAC)** scoped to tenant and optionally department.

## Auth Flow

```mermaid
sequenceDiagram
    participant User
    participant Web
    participant API
    participant DB

    User->>Web: Login (email/password)
    Web->>API: POST /auth/login
    API->>DB: Validate credentials
    DB-->>API: User + roles + tenant_id
    API-->>Web: access_token + refresh_token
    Web->>Web: Store refresh in httpOnly cookie
    Web->>API: API calls with Bearer token
    API->>API: JwtAuthGuard → TenantGuard → RbacGuard
```

## Token Structure

### Access Token (15 min)

```json
{
  "sub": "user_uuid",
  "tenant_id": "tenant_uuid",
  "roles": ["worship_leader"],
  "permissions": ["setlists:read", "setlists:create"],
  "department_ids": ["dept_uuid"],
  "plan": "church_standard"
}
```

### Refresh Token (7 days)

- Stored in httpOnly, Secure, SameSite=Strict cookie
- Rotated on each refresh
- Revoked on logout and password change

## RBAC Model

```
User → RoleAssignment[] → Role → Permission[]
                ↓
         department_id (optional scope)
```

Permissions computed at login and embedded in token (cached 15 min).

## Guards (NestJS)

| Guard | Responsibility |
|-------|----------------|
| `JwtAuthGuard` | Valid JWT |
| `TenantGuard` | tenant_id present; user belongs to tenant |
| `RbacGuard` | `@RequirePermission` metadata |
| `PlanGuard` | Feature gated by subscription tier |

## Individual Plan Auth

- `tenant_id` points to personal workspace
- Roles simplified: `owner`, `collaborator`
- Module access encoded in `enabled_modules` claim

## Security Requirements

| Requirement | Implementation |
|-------------|----------------|
| Password hashing | bcrypt (cost 12) |
| Rate limiting | 5 login attempts / 15 min / IP |
| MFA | Church Pro optional TOTP (V1) |
| Session revoke | Redis blocklist for refresh tokens |
| Invite tokens | Single-use, 72h expiry |

## Audit

Login, logout, failed login, role change, password reset → `audit_logs`

## Related Documents

- [Permission Matrix](../06_PERMISSION_MATRIX.md)
- [Tenant Structure](../04_TENANT_STRUCTURE.md)
