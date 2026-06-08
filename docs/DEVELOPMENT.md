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

## Phase deliverables (code + docs)

Every phase is **not complete** until code, tests, and **English + Korean documentation** are updated in the same PR set (or split PRs within the same phase). Do not start the next phase with stale docs.

### Documentation rules (all phases)

| Rule | Requirement |
|------|-------------|
| **Bilingual** | Every doc change in `docs/` **must** have a matching update in `docs/ko/` (same path under `docs/ko/`). |
| **No English-only PRs** | PRs that touch `docs/*.md` without `docs/ko/*.md` are incomplete. |
| **No Korean-only PRs** | PRs that touch `docs/ko/*.md` without the English source are incomplete. |
| **Permission matrix** | New/changed screens or API permissions → `docs/06_PERMISSION_MATRIX.md` **and** `docs/ko/06_PERMISSION_MATRIX.md`. |
| **RBAC code** | Permission changes → `packages/shared/src/permissions.ts` first, then docs/06, then seed. |
| **Module spec** | Implemented behavior → update `docs/features/{module}.md` **and** `docs/ko/features/{module}.md`. |
| **Architecture** | Cross-cutting changes (auth, API patterns) → `docs/architecture/*.md` **and** `docs/ko/architecture/*.md`. |
| **Phase note** | Add a short **Implementation status** subsection at the bottom of the module spec (both en/ko): done / deferred / known gaps. |

### Deliverables by phase

#### P0 — Platform core

| Category | Deliverable |
|----------|-------------|
| **Code** | `packages/shared`, Prisma schema v0.1–v0.5, migrations, RBAC seed |
| **Docs (en)** | `docs/07_DATABASE_DESIGN.md` — migration version table aligned with `prisma/migrations/` |
| **Docs (ko)** | `docs/ko/07_DATABASE_DESIGN.md` — mirror of en |
| **Docs (en/ko)** | `docs/06_PERMISSION_MATRIX.md`, `docs/ko/06_PERMISSION_MATRIX.md` — seeded roles/permissions |
| **Verify** | `npm run db:migrate -w api`, `npm run prisma:seed -w api` |

#### P1 — Auth

| Category | Deliverable |
|----------|-------------|
| **Code** | JWT login/refresh/me, `JwtAuthGuard`, `TenantGuard`, `RbacGuard`, audit on login |
| **Docs (en)** | `docs/architecture/auth.md` — actual token shape, guard order, env vars |
| **Docs (ko)** | `docs/ko/architecture/auth.md` — mirror of en |
| **Docs (en/ko)** | `docs/06_*` — auth API rows (login, me, refresh if added) |
| **Verify** | Swagger `/api/docs`; guards on all non-`@Public()` routes |

#### P2 — Worship

| Category | Deliverable |
|----------|-------------|
| **Code (API PR)** | Songs, setlists, rehearsals (or documented MVP shortcut), OpenAPI |
| **Code (Web PR)** | Routes in `docs/features/worship.md`, RBAC nav, mobile-first UI |
| **Docs (en)** | `docs/features/worship.md` — **Implementation status**, routes, API list |
| **Docs (ko)** | `docs/ko/features/worship.md` — mirror of en |
| **Docs (en/ko)** | `docs/06_*` — worship screens + API permissions |
| **Verify** | Demo login → setlists flow; one service unit test + one happy-path check |

#### P3 — Cell groups

| Category | Deliverable |
|----------|-------------|
| **Code (API PR)** | Cells, members, attendance per `docs/features/cell_group.md` MVP scope |
| **Code (Web PR)** | Cell list, detail, attendance entry UI |
| **Docs (en)** | `docs/features/cell_group.md` + **Implementation status** |
| **Docs (ko)** | `docs/ko/features/cell_group.md` — mirror of en |
| **Docs (en/ko)** | `docs/06_*` — cell module screens + APIs |
| **Verify** | Tenant-scoped queries; attendance audit if spec requires |

#### P4 — Newcomers

| Category | Deliverable |
|----------|-------------|
| **Code (API PR)** | Newcomer pipeline, assignments per MVP spec |
| **Code (Web PR)** | Newcomer list, status, assignee UI |
| **Docs (en)** | `docs/features/newcomer.md` + **Implementation status** |
| **Docs (ko)** | `docs/ko/features/newcomer.md` — mirror of en |
| **Docs (en/ko)** | `docs/06_*` — newcomer screens + APIs |
| **Verify** | PII handling per `docs/08_AI_FEATURES.md` sanitization rules (no AI in MVP) |

#### P5 — Admin (read)

| Category | Deliverable |
|----------|-------------|
| **Code (API PR)** | Tenant/users read APIs per admin console spec §2.1–2.3 |
| **Code (Web PR)** | Admin shell routes, user list, role read UI |
| **Docs (en)** | `docs/10_ADMIN_CONSOLE.md` — mark §2.1–2.3 implemented vs deferred |
| **Docs (ko)** | `docs/ko/10_ADMIN_CONSOLE.md` — mirror of en |
| **Docs (en/ko)** | `docs/06_*` — admin screens + APIs |
| **Verify** | Church Admin role only; audit on sensitive reads if spec requires |

### Phase completion report (Claude output)

At the end of each phase, report:

1. **Code** — files/modules added; migrations run
2. **Docs (en)** — list of updated `docs/` paths
3. **Docs (ko)** — list of updated `docs/ko/` paths (must pair 1:1 with en)
4. **DoD** — checklist from below
5. **Gaps** — anything deferred to a follow-up PR within the phase
6. **Next** — suggested next PR or phase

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
- [ ] **Docs (en/ko):** every changed `docs/` file has matching `docs/ko/` update in the same phase
- [ ] **Implementation status:** module spec (en + ko) notes what shipped vs deferred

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
