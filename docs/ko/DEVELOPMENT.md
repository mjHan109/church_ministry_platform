# 개발 가이드

Claude Code / Cursor Agent가 CMOS MVP를 구현할 때 따르는 **실행 규칙**입니다.  
영문 원본: [DEVELOPMENT.md](../DEVELOPMENT.md)

## 저장소 구조

```
apps/api/       NestJS + Prisma
apps/web/       Next.js
packages/shared/ RBAC 단일 원천
docs/           제품·아키텍처 스펙 (영문)
docs/ko/        제품·아키텍처 스펙 (한글, 영문 1:1 미러)
```

## 로컬 실행

```bash
cp .env.example .env
docker compose up -d
npm install
npm run db:generate
npm run db:migrate -w api
npm run prisma:seed -w api
npm run dev:api
npm run dev:web
```

| URL | 용도 |
|-----|------|
| http://localhost:4000/api/docs | Swagger UI |
| http://localhost:4000/api/docs-json | OpenAPI JSON |

## MVP 구현 순서

| Phase | 범위 |
|-------|------|
| P0 | shared, Prisma v0.1–v0.5, RBAC seed |
| P1 | JWT auth, guards |
| P2 | Worship |
| P3 | Cell groups |
| P4 | Newcomers |
| P5 | Admin (tenant/users) |

V1 이후: finance, events, prayer, handover, AI, Stripe — **MVP PR 금지**

## 단계별 산출물 (코드 + 문서)

각 Phase는 **코드·테스트·영문/한글 문서**가 같은 Phase(또는 Phase 내 분할 PR) 안에서 함께 반영되어야 완료입니다. 문서 없이 다음 Phase로 넘어가지 않습니다.

### 문서 공통 규칙

| 규칙 | 내용 |
|------|------|
| **영한 병행** | `docs/` 변경 시 **반드시** `docs/ko/` 동일 경로 파일도 갱신 |
| **영문만 PR 금지** | `docs/`만 수정하고 `docs/ko/`가 없으면 미완료 |
| **한글만 PR 금지** | `docs/ko/`만 수정하고 영문 원본이 없으면 미완료 |
| **권한 매트릭스** | 화면/API 권한 추가·변경 → `docs/06_*` + `docs/ko/06_*` |
| **RBAC 코드** | `packages/shared/src/permissions.ts` → docs/06 → seed 순 |
| **모듈 스펙** | 구현 반영 → `docs/features/{module}.md` + `docs/ko/features/{module}.md` |
| **아키텍처** | 횡단 관심사 → `docs/architecture/*.md` + `docs/ko/architecture/*.md` |
| **구현 상태** | 모듈 스펙 하단에 **Implementation status / 구현 상태** 절 추가 (완료·보류·알려진 갭) |

### Phase별 산출물

#### P0 — 플랫폼 코어

| 구분 | 산출물 |
|------|--------|
| **코드** | `packages/shared`, Prisma v0.1–v0.5, migration, RBAC seed |
| **문서 (en)** | `docs/07_DATABASE_DESIGN.md` — migration 버전 표 동기화 |
| **문서 (ko)** | `docs/ko/07_DATABASE_DESIGN.md` |
| **문서 (en/ko)** | `docs/06_*`, `docs/ko/06_*` — seed된 역할/권한 |
| **검증** | `db:migrate`, `prisma:seed` 성공 |

#### P1 — 인증

| 구분 | 산출물 |
|------|--------|
| **코드** | JWT login/me, guards, login audit |
| **문서 (en)** | `docs/architecture/auth.md` |
| **문서 (ko)** | `docs/ko/architecture/auth.md` |
| **문서 (en/ko)** | `docs/06_*` — auth API 행 |
| **검증** | 비 `@Public()` 라우트에 guard 적용 |

#### P2 — 예배

| 구분 | 산출물 |
|------|--------|
| **코드 (API PR)** | songs, setlists, rehearsals API |
| **코드 (Web PR)** | worship 화면, RBAC 네비, 모바일 UI |
| **문서 (en)** | `docs/features/worship.md` + 구현 상태 |
| **문서 (ko)** | `docs/ko/features/worship.md` |
| **문서 (en/ko)** | `docs/06_*` — worship 화면/API |
| **검증** | 데모 로그인 → setlists, 단위 테스트 1+ |

#### P3 — 목장

| 구분 | 산출물 |
|------|--------|
| **코드 (API/Web PR)** | cell_group MVP 범위 API + UI |
| **문서 (en/ko)** | `docs/features/cell_group.md`, `docs/ko/features/cell_group.md`, `docs/06_*` |
| **검증** | tenant_id 스코프, 출석 audit(스펙 해당 시) |

#### P4 — 새가족

| 구분 | 산출물 |
|------|--------|
| **코드 (API/Web PR)** | newcomer MVP API + UI |
| **문서 (en/ko)** | `docs/features/newcomer.md`, `docs/ko/features/newcomer.md`, `docs/06_*` |
| **검증** | PII 처리( MVP에 AI 없음) |

#### P5 — 관리자 (읽기)

| 구분 | 산출물 |
|------|--------|
| **코드 (API/Web PR)** | `docs/10_ADMIN_CONSOLE.md` §2.1–2.3 |
| **문서 (en/ko)** | `docs/10_*`, `docs/ko/10_*`, `docs/06_*` — §2.1–2.3 구현/보류 표시 |
| **검증** | Church Admin RBAC |

### Phase 완료 보고 (Claude 출력 형식)

1. **코드** — 추가/수정 모듈, migration 여부  
2. **문서 (en)** — 갱신한 `docs/` 경로 목록  
3. **문서 (ko)** — 갱신한 `docs/ko/` 경로 목록 (en과 1:1)  
4. **DoD** — 체크리스트 결과  
5. **갭** — Phase 내 후속 PR로 미룬 항목  
6. **다음** — 다음 PR 또는 Phase 제안  

## PR 규칙

- 모듈당 1 PR, [Conventional Commits](https://www.conventionalcommits.org/)
- **커밋 메시지는 한글** — `type(scope): 한글 제목` (type/scope만 영문)  
  예: `feat(worship): 셋리스트 목록 API 추가`
- RBAC 변경 시 `packages/shared/src/permissions.ts` 먼저 수정
- **문서 PR:** en/ko 쌍이 같은 Phase에 포함되어야 함
- 완료 정의(DoD): [DEVELOPMENT.md](../DEVELOPMENT.md) Definition of Done 참조

## Agent 호출 예

```
/implement-mvp P3 cells
@backend-developer docs/features/cell_group.md + docs/ko/features/cell_group.md MVP API
@frontend-developer 목장 UI, docs/06 en/ko 동기화
@product-spec-writer Phase 완료 보고 및 Implementation status en/ko 갱신
@security-auditor tenant 격리·RBAC 검토
```

## RBAC 단일 원천

`packages/shared/src/permissions.ts` → seed / web / docs/06 + docs/ko/06 동기화
