# Development Guide

Claude Code / Cursor Agent가 CMOS MVP를 구현할 때 따르는 **실행 규칙**입니다.  
제품 스펙은 `docs/02_PRODUCT_REQUIREMENTS.md`, `docs/03_ROADMAP.md`를, RBAC 단일 원천은 `packages/shared/src/permissions.ts`를 참조합니다.

## References (official / industry)

| Topic | Reference |
|-------|-----------|
| Monorepo | [npm workspaces](https://docs.npmjs.com/cli/using-npm/workspaces) |
| API framework | [NestJS docs](https://docs.nestjs.com/) |
| OpenAPI | [NestJS OpenAPI](https://docs.nestjs.com/openapi/introduction), [OpenAPI 3.0](https://spec.openapis.org/oas/v3.0.3) |
| HTTP errors | [RFC 9457 Problem Details](https://www.rfc-editor.org/rfc/rfc9457.html) |
| ORM / schema | [Prisma schema reference](https://www.prisma.io/docs/orm/reference/prisma-schema-reference) |
| Validation | [class-validator](https://github.com/typestack/class-validator) |
| Frontend | [Next.js App Router](https://nextjs.org/docs/app) |
| Commits | [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) |
| Branching | [GitHub Flow](https://docs.github.com/en/get-started/using-github/github-flow) |

## Repository layout

```
apps/
  api/          NestJS + Prisma
  web/          Next.js App Router
packages/
  shared/       RBAC permissions (single source of truth)
docs/           Product & architecture specs
```

## Local setup

```bash
cp .env.example .env
docker compose up -d
npm install
npm run db:generate
npm run db:migrate -w api
npm run prisma:seed -w api
npm run dev:api    # :4000
npm run dev:web    # :3000
```

| URL | Purpose |
|-----|---------|
| http://localhost:3000 | Web app |
| http://localhost:4000/api/v1/health | API liveness |
| http://localhost:4000/api/docs | Swagger UI |
| http://localhost:4000/api/docs-json | OpenAPI JSON export |

## MVP implementation order

**Do not skip phases.** Each phase ends with a mergeable PR and passing CI.

| Phase | Scope | PR title pattern | DoD |
|-------|--------|------------------|-----|
| **P0** | `packages/shared`, Prisma v0.1–v0.5, RBAC seed | `chore(platform): …` | migrate + seed pass |
| **P1** | Auth (JWT), tenant context, guards | `feat(auth): …` | JwtAuth + Tenant + Rbac guards on all routes |
| **P2** | Worship API + UI | `feat(worship): …` | Spec in `docs/features/worship.md` |
| **P3** | Cell groups API + UI | `feat(cells): …` | Spec in `docs/features/cell_group.md` |
| **P4** | Newcomers API + UI | `feat(newcomers): …` | Spec in `docs/features/newcomer.md` |
| **P5** | Admin tenant/users (read) | `feat(admin): …` | `docs/10_ADMIN_CONSOLE.md` §2.1–2.3 |

Deferred to V1 (do not implement in MVP PRs): finance, events, prayer, handover, AI, Stripe.

## Pull request rules

1. **One module per PR** — e.g. worship API only, then worship UI only.
2. **Conventional Commits (Korean subject)** — type/scope는 영문, **제목·본문은 한글**  
   예: `feat(worship): 셋리스트 목록 API 추가`
3. **Max ~400 lines** changed per PR (excluding generated Prisma client).
4. Update `docs/06_PERMISSION_MATRIX.md` if adding endpoints.
5. Update `packages/shared/src/permissions.ts` if changing RBAC (never duplicate in web/api).

## Definition of Done (DoD)

Every feature PR must satisfy:

- [ ] RBAC: `@RequirePermission` on API; `can()` on UI actions (docs/06)
- [ ] Tenant: all DB queries include `tenant_id` from JWT context
- [ ] Audit: CREATE/UPDATE/DELETE on sensitive resources → `audit_logs`
- [ ] Validation: DTOs with `class-validator`; forms with Zod (web)
- [ ] Errors: API returns `application/problem+json` (RFC 9457)
- [ ] Pagination: list endpoints use `PaginationQueryDto`
- [ ] i18n: user-facing strings in `apps/web/src/messages/ko.json`
- [ ] Mobile: primary flows usable at 375px width
- [ ] Tests: unit tests for service logic; e2e for one happy path per module
- [ ] OpenAPI: new endpoints visible in `/api/docs`
- [ ] Docs: module spec updated if behavior differs from spec

## Agent instructions

When invoking Claude Code agents:

```
@backend-developer Implement P2 worship setlists per docs/features/worship.md.
Use packages/shared permissions. Do not add V1 modules.

@frontend-developer Implement worship setlists UI wired to NEXT_PUBLIC_API_URL.
Use @cmos/shared for RBAC. Mobile first.

@security-auditor Review PR for tenant isolation and RBAC gaps.
```

Design handoff: `/design-intake` → `/design-cleanup` → `/design-ship` (see `.claude/commands/`).

## RBAC single source of truth

```
packages/shared/src/permissions.ts
    ├── apps/api/prisma/seed.ts
    ├── apps/web/src/lib/rbac/*
    └── docs/06_PERMISSION_MATRIX.md (human-readable mirror)
```

When permissions change: edit `permissions.ts` first, run seed, update docs/06.

## Database migrations

Follow `docs/07_DATABASE_DESIGN.md` migration table. Name migrations:

```
v0_1_platform_core
v0_2_membership
…
```

Use `prisma migrate dev` only against local Docker Postgres.

## Environment variables

See `.env.example`. Never commit `.env`. Secrets via host env or secret manager in production.

## Commits

- **Conventional Commits** 형식: `type(scope): 한글 제목`
- `type`: `feat`, `fix`, `docs`, `chore`, `refactor`, `test` (영문)
- `scope`: 모듈명 영문 (`auth`, `worship`, `web`, `api`, `shared` 등)
- **제목과 본문은 반드시 한글** (영문 커밋 메시지 금지)
- 예: `feat(auth): JWT 로그인 및 RBAC 가드 추가`

## Related documents

- [Backend architecture](./architecture/backend.md)
- [Frontend architecture](./architecture/frontend.md)
- [Auth](./architecture/auth.md)
- [Roadmap](./03_ROADMAP.md)
