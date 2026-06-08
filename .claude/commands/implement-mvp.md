---
description: MVP 구현 Phase 실행 (docs/DEVELOPMENT.md 순서)
---

`docs/DEVELOPMENT.md`의 MVP Phase 순서를 따르세요.

## 인자

사용자가 Phase 번호 또는 모듈명을 지정합니다 (예: P2, worship).

## 규칙

1. **추측 금지** — `docs/features/{module}.md`, `docs/06_PERMISSION_MATRIX.md`, `packages/shared`만 authoritative
2. **범위** — MVP only; V1 모듈(finance, AI, Stripe) 구현 금지
3. **RBAC** — `@RequirePermission` + `@cmos/shared` permissions
4. **Tenant** — 모든 쿼리 `tenant_id` 스코프
5. **PR 크기** — ~400 lines; 초과 시 분할 제안
6. **완료** — DEVELOPMENT.md DoD 체크리스트 보고
7. **커밋 메시지** — `type(scope): 한글 제목` (type/scope 영문, 제목·본문 한글 필수). `.gitmessage` 참조

## Phase 참조

| Phase | Agent | Spec |
|-------|-------|------|
| P0 | @database-architect | docs/07_DATABASE_DESIGN.md v0.1–v0.5 |
| P1 | @backend-developer | docs/architecture/auth.md |
| P2 | backend + @frontend-developer | docs/features/worship.md |
| P3 | backend + frontend | docs/features/cell_group.md |
| P4 | backend + frontend | docs/features/newcomer.md |
| P5 | backend + frontend | docs/10_ADMIN_CONSOLE.md §2 |

## 출력

- 변경 파일 목록
- DoD 체크 결과
- 다음 Phase 제안
