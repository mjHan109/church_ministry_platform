# Backend Architecture

## Stack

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

## Project Structure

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

## Module Pattern

Each domain module contains:

```
modules/worship/
├── worship.module.ts
├── worship.controller.ts
├── worship.service.ts
├── dto/
└── entities/ (if not Prisma-only)
```

## Cross-Cutting Concerns

### Tenant Scoping

Every service method receives `tenantId` from guard-injected context. Raw queries without tenant filter are forbidden (lint rule).

### RBAC

Permissions checked via `@RequirePermission(resource, action)` decorator. Permission map seeded from [Permission Matrix](../06_PERMISSION_MATRIX.md).

### Audit Logging

`AuditLogInterceptor` captures mutations on sensitive resources. Writes to `audit_logs` asynchronously via queue.

## API Conventions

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

## Testing

- Unit: Jest per service
- Integration: Supertest + test DB
- E2E: Critical paths per role (see Permission Matrix)

## Related Documents

- [Database Design](../07_DATABASE_DESIGN.md)
- [Auth](./auth.md)
