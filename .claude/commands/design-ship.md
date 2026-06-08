---
description: Design 핸드오프 UI 출시 전 14항목 체크리스트
---

`apps/web/`의 Design 핸드오프 결과물을 출시 전 검증하세요.

## 체크리스트 (Markdown 표로 보고)

| # | Item | Result | Note |
|---|------|--------|------|
| 1 | Responsive sm/md/lg/xl | | |
| 2 | Dark mode (class="dark" 또는 data-theme) | | |
| 3 | prefers-reduced-motion | | |
| 4 | WCAG 2.1 AA (contrast, aria) | | |
| 5 | Keyboard-only navigation | | |
| 6 | Touch targets ≥ 44px | | |
| 7 | next/image 사용 (이미지 있을 때) | | |
| 8 | i18n — ko.json 키 사용 | | |
| 9 | RBAC — can() 으로 nav/버튼 제어 | | |
| 10 | design-tokens.ts 충돌 없음 | | |
| 11 | shadcn/ui only | | |
| 12 | Loading / empty / error states | | |
| 13 | SEO metadata (title/description) | | |
| 14 | Unused dependencies | | |

실패 항목마다 **구체적 diff** 형태의 수정안을 제시하세요.

## 참고
- `docs/06_PERMISSION_MATRIX.md`
- `apps/web/src/config/design-tokens.ts`
