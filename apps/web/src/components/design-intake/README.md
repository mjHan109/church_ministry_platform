# Design Intake Directory

Claude Design 핸드오프 번들의 React 컴포넌트를 **임시로** 이 폴더에 둡니다.

## Workflow

1. Claude Design → **Handoff to Claude Code**
2. 프로젝트 루트에서 `/design-intake` 실행
3. `/design-cleanup` 으로 정리
4. `src/app/(dashboard)/` 또는 `src/components/modules/` 로 이동
5. `/design-ship` 체크리스트 통과 후 PR

## Rules

- 이 폴더의 코드는 **프로덕션 라우트에 직접 import하지 않음**
- `src/config/design-tokens.ts` 토큰 우선
- shadcn/ui 외 컴포넌트 라이브러리 추가 금지
