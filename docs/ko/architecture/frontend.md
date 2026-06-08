# 프론트엔드 아키텍처

## 스택

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS |
| Components | shadcn/ui |
| State | React Query (server) + Zustand (client UI) |
| Forms | React Hook Form + Zod |
| i18n | next-intl (ko default, en V1) |

## 프로젝트 구조

```
apps/web/
├── app/
│   ├── (auth)/           # login, signup, invite
│   ├── (dashboard)/      # main app shell
│   │   ├── dashboard/
│   │   ├── members/
│   │   ├── worship/
│   │   ├── cells/
│   │   ├── newcomers/
│   │   ├── admin/        # church admin console
│   │   └── ...
│   ├── (platform)/       # platform-admin (internal)
│   └── layout.tsx
├── components/
│   ├── ui/               # shadcn
│   ├── layout/           # Sidebar, Header, MobileNav
│   └── modules/          # feature-specific
├── lib/
│   ├── api/              # typed API client
│   ├── auth/             # session, permissions hook
│   └── rbac/             # can(permission) helper
└── messages/
    ├── ko.json
    └── en.json
```

## 라우팅 및 접근 제어

```typescript
// middleware.ts — route protection
const routePermissions: Record<string, string> = {
  '/admin/billing': 'tenant.billing:read',
  '/worship': 'setlists:read',
  '/finance': 'offerings:read',
};
```

Layout components는 `usePermissions()`로 사용자가 접근할 수 없는 nav item을 숨긴다.

## Mobile-First 가이드라인

- Bottom nav on mobile for: Dashboard, Attendance, Quick Add
- Touch targets ≥ 44px
- Forms: single column, sticky submit
- Offline indicator for PWA (V2)

## 데이터 페칭

- React Query with tenant-scoped cache keys: `['members', tenantId, filters]`
- Optimistic updates for attendance and task completion
- Stale-while-revalidate for dashboards

## 화면 맵

[권한 매트릭스 — Screen Access](../06_PERMISSION_MATRIX.md) 및 [관리자 콘솔](../10_ADMIN_CONSOLE.md) 참조.

## 관련 문서

- [Auth](./auth.md)
- [관리자 콘솔](../10_ADMIN_CONSOLE.md)
