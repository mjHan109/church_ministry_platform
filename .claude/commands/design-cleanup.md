---
description: design-intake 폴더 코드 정리 (미사용 import, 중복 타입)
---

`apps/web/src/components/design-intake/` 및 `apps/web/src/app/preview/` 코드를 정리하세요.

## 실행 순서

1. `design-intake/` 내 미사용 import 제거
2. Tailwind 미사용 utility class 후보 목록 작성 (삭제 전 제안만)
3. 중복 TypeScript 타입 탐지 → `src/components/modules/` 또는 `src/lib/` 통합 대상 제안
4. shadcn/ui 외 컴포넌트 import 탐지 → shadcn 대체안 제안
5. **파괴적 변경은 제안만** — 사용자 확인 후 적용

## 출력 형식
- 발견 항목 | 파일 | 제안 조치
