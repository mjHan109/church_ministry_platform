# CMOS Web App

Next.js 14 + shadcn/ui 프론트엔드.

## 시작

```bash
cd apps/web
npm install
npm run dev
```

- http://localhost:3000 → `/dashboard` 리다이렉트
- `/worship/setlists` — MVP 예배 셋리스트 (모바일 우선)
- `/preview` — Claude Design 핸드오프 미리보기
- `/login` — 데모 로그인

## Claude Design 워크플로

1. [claude.ai/design](https://claude.ai/design)에서 화면 생성
2. **Handoff to Claude Code**
3. 프로젝트 루트에서 `/design-intake` 실행
4. `/design-cleanup` → `/design-ship`

## 구조

```
src/
├── app/
│   ├── (auth)/login/
│   ├── (dashboard)/     # 메인 앱 셸
│   └── preview/         # Design 번들 임시 배치
├── components/
│   ├── design-intake/   # Handoff 컴포넌트
│   ├── layout/          # Sidebar, Header, MobileNav
│   └── modules/         # 기능별 컴포넌트
├── config/design-tokens.ts
├── lib/rbac/
└── messages/ko.json
```

## Design System

`src/config/design-tokens.ts` 및 루트 `CLAUDE.md` Design System 섹션이 권위 있는 기준입니다.
