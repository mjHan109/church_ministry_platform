# 개발 가이드

Claude Code / Cursor Agent가 CMOS MVP를 구현할 때 따르는 **실행 규칙**입니다.  
영문 원본: [DEVELOPMENT.md](../DEVELOPMENT.md)

## 저장소 구조

```
apps/api/       NestJS + Prisma
apps/web/       Next.js
packages/shared/ RBAC 단일 원천
docs/           제품·아키텍처 스펙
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

## PR 규칙

- 모듈당 1 PR, [Conventional Commits](https://www.conventionalcommits.org/)
- **커밋 메시지는 한글** — `type(scope): 한글 제목` (type/scope만 영문)  
  예: `feat(worship): 셋리스트 목록 API 추가`
- RBAC 변경 시 `packages/shared/src/permissions.ts` 먼저 수정
- 완료 정의(DoD): 영문 DEVELOPMENT.md 참조

## Agent 호출 예

```
@backend-developer docs/features/worship.md 기준 P2 worship API 구현
@frontend-developer worship UI, NEXT_PUBLIC_API_URL 연동
@security-auditor tenant 격리·RBAC 검토
```

## RBAC 단일 원천

`packages/shared/src/permissions.ts` → seed / web / docs/06 동기화
