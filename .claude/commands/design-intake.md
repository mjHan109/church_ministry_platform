---
description: Claude Design 번들을 apps/web 프로젝트에 통합
---

Claude Design handoff 번들을 CMOS `apps/web/`에 통합하세요.

## 사전 조건
- `CLAUDE.md` Design System 섹션을 최우선으로 따름
- `@frontend-developer` 에이전트 규칙 준수

## 실행 순서

1. `design-bundle/manifest.json`을 읽고 `apps/web/src/config/design-tokens.ts`와 충돌 확인
2. 충돌 시 **기존 design-tokens.ts 우선**; 번들 값은 주석으로만 참조
3. `design-bundle/components/*.tsx` → `apps/web/src/components/design-intake/` 복사
4. import 경로를 `@/` alias 규칙에 맞게 수정
5. `design-bundle/pages/*` → `apps/web/src/app/preview/` (기존 라우트 변경 금지)
6. shadcn/ui + Tailwind만 사용; 새 UI 라이브러리 도입 금지
7. 하드코딩 문자열 → `apps/web/src/messages/ko.json` 키로 추출
8. RBAC: `apps/web/src/lib/rbac/can.ts`의 `can()` 패턴 적용
9. 추가/수정 파일 목록을 요약 출력

## 참고 문서
- `docs/06_PERMISSION_MATRIX.md` — 화면/API 권한
- `docs/architecture/frontend.md`
- `apps/web/src/components/design-intake/README.md`
