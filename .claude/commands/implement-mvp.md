---
description: MVP 구현 Phase 실행 (docs/DEVELOPMENT.md 순서)
---

`docs/DEVELOPMENT.md` 및 `docs/ko/DEVELOPMENT.md`의 MVP Phase 순서·산출물을 따르세요.

## 인자

사용자가 Phase 번호 또는 모듈명을 지정합니다 (예: P3, cells).

## 규칙

1. **추측 금지** — `docs/features/{module}.md`, `docs/ko/features/{module}.md`, `docs/06_*`, `packages/shared`만 authoritative
2. **범위** — MVP only; V1 모듈(finance, AI, Stripe) 구현 금지
3. **RBAC** — `@RequirePermission` + `@cmos/shared` permissions
4. **Tenant** — 모든 쿼리 `tenant_id` 스코프
5. **PR 크기** — ~400 lines; 초과 시 분할 제안
6. **완료** — DEVELOPMENT.md DoD + **영한 문서 쌍** 체크
7. **커밋 메시지** — `type(scope): 한글 제목` (type/scope 영문, 제목·본문 한글 필수). `.gitmessage` 참조
8. **문서 필수** — `docs/` 변경 시 **같은 Phase PR(들)에** `docs/ko/` 동일 경로 갱신. 영문만/한글만 PR 금지

## Phase 참조

| Phase | Agent | Spec (en + ko) |
|-------|-------|----------------|
| P0 | @database-architect | docs/07_* + docs/ko/07_*, docs/06_* |
| P1 | @backend-developer | docs/architecture/auth.md + docs/ko/architecture/auth.md |
| P2 | backend + @frontend-developer | docs/features/worship.md + docs/ko/features/worship.md |
| P3 | backend + frontend | docs/features/cell_group.md + docs/ko/features/cell_group.md |
| P4 | backend + frontend | docs/features/newcomer.md + docs/ko/features/newcomer.md |
| P5 | backend + frontend | docs/10_ADMIN_CONSOLE.md §2.1–2.3 + docs/ko/10_* |

## 단계별 문서 산출물 (요약)

| Phase | 반드시 갱신할 문서 (en → ko 미러) |
|-------|----------------------------------|
| P0 | `07_DATABASE_DESIGN`, `06_PERMISSION_MATRIX` |
| P1 | `architecture/auth`, `06_PERMISSION_MATRIX` |
| P2 | `features/worship`, `06_PERMISSION_MATRIX` + 모듈 스펙 하단 **Implementation status** |
| P3 | `features/cell_group`, `06_PERMISSION_MATRIX` + Implementation status |
| P4 | `features/newcomer`, `06_PERMISSION_MATRIX` + Implementation status |
| P5 | `10_ADMIN_CONSOLE` §2.1–2.3, `06_PERMISSION_MATRIX` |

모듈 스펙 하단 예시 (en/ko 각각):

```markdown
## Implementation status

| Item | Status | Notes |
|------|--------|-------|
| GET /worship/setlists | Done | Pagination via PaginationQueryDto |
| Drag reorder UI | Deferred | Follow-up PR in P2 |
```

```markdown
## 구현 상태

| 항목 | 상태 | 비고 |
|------|------|------|
| GET /worship/setlists | 완료 | PaginationQueryDto 사용 |
| 드래그 순서 UI | 보류 | P2 후속 PR |
```

## Phase 완료 시 출력

1. 변경 코드·migration 목록  
2. 갱신한 **docs/** 경로 (en)  
3. 갱신한 **docs/ko/** 경로 (ko) — en과 1:1 대응 표  
4. DoD 체크리스트  
5. 보류/갭 항목  
6. 다음 PR 또는 Phase 제안  

문서 갱신이 누락되면 Phase 미완료로 보고하고, `@product-spec-writer`로 en/ko 동기화를 먼저 수행하세요.
