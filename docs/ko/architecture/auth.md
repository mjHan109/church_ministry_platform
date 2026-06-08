# 인증 및 권한 부여

## 개요

CMOS는 **JWT 기반 인증**과 테넌트 및 선택적 부서 범위의 **역할 기반 접근 제어 (RBAC)** 를 사용한다.

## 인증 흐름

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

## 토큰 구조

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

## RBAC 모델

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

## 보안 요구사항

| Requirement | Implementation |
|-------------|----------------|
| Password hashing | bcrypt (cost 12) |
| Rate limiting | 5 login attempts / 15 min / IP |
| MFA | Church Pro optional TOTP (V1) |
| Session revoke | Redis blocklist for refresh tokens |
| Invite tokens | Single-use, 72h expiry |

## Audit

Login, logout, failed login, role change, password reset → `audit_logs`

## 관련 문서

- [권한 매트릭스](../06_PERMISSION_MATRIX.md)
- [테넌트 구조](../04_TENANT_STRUCTURE.md)
