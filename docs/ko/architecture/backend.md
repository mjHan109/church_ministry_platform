# 백엔드 아키텍처

## 스택

| Layer | Technology |
|-------|------------|
| Runtime | Node.js 20 LTS |
| Framework | NestJS 10 |
| ORM | Prisma |
| Database | PostgreSQL 15 |
| Cache / Queue | Redis + BullMQ |
| Auth | JWT (access + refresh) |
| Payments | Stripe webhooks |
| AI | Anthropic API (via service abstraction) |

## 프로젝트 구조

```
apps/api/
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   ├── common/
│   │   ├── guards/          # JwtAuthGuard, TenantGuard, RbacGuard
│   │   ├── decorators/      # @TenantId(), @RequirePermission()
│   │   ├── filters/
│   │   └── interceptors/    # AuditLogInterceptor
│   ├── modules/
│   │   ├── auth/
│   │   ├── tenant/
│   │   ├── users/
│   │   ├── members/
│   │   ├── worship/
│   │   ├── cells/
│   │   ├── newcomers/
│   │   ├── finance/
│   │   ├── events/
│   │   ├── prayer/
│   │   ├── handover/
│   │   ├── ai/
│   │   └── billing/
│   └── prisma/
└── prisma/
    └── schema.prisma
```

## 모듈 패턴

각 도메인 모듈 구성:

```
modules/worship/
├── worship.module.ts
├── worship.controller.ts
├── worship.service.ts
├── dto/
└── entities/ (if not Prisma-only)
```

## 횡단 관심사

### Tenant Scoping

모든 service method는 guard에서 주입된 `tenantId`를 받는다. tenant filter 없는 raw query는 금지 (lint rule).

### RBAC

`@RequirePermission(resource, action)` decorator로 권한 확인. Permission map은 [권한 매트릭스](../06_PERMISSION_MATRIX.md)에서 seed.

### Audit Logging

`AuditLogInterceptor`가 민감 리소스 mutation 캡처. queue를 통해 `audit_logs`에 비동기 기록.

## API 규약

| Convention | Value |
|------------|-------|
| Base path | `/api/v1` |
| Pagination | `?page=1&limit=20` |
| Sorting | `?sort=created_at&order=desc` |
| Errors | RFC 7807 Problem Details |
| Idempotency | `Idempotency-Key` header on POST (billing, AI) |

## Background Jobs

| Queue | Jobs |
|-------|------|
| `email` | Invites, handover notifications |
| `ai` | LLM generation (async for long reports) |
| `export` | CSV/PDF generation |
| `billing` | Stripe webhook processing |

## 테스트

- Unit: Jest per service
- Integration: Supertest + test DB
- E2E: Critical paths per role (see Permission Matrix)

## 관련 문서

- [데이터베이스 설계](../07_DATABASE_DESIGN.md)
- [Auth](./auth.md)
