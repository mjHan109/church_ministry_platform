# Frontend Architecture

## Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS |
| Components | shadcn/ui |
| State | React Query (server) + Zustand (client UI) |
| Forms | React Hook Form + Zod |
| i18n | next-intl (ko default, en V1) |

## Project Structure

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

## Routing & Access Control

```typescript
// middleware.ts — route protection
const routePermissions: Record<string, string> = {
  '/admin/billing': 'tenant.billing:read',
  '/worship': 'setlists:read',
  '/finance': 'offerings:read',
};
```

Layout components call `usePermissions()` to hide nav items user cannot access.

## Mobile-First Guidelines

- Bottom nav on mobile for: Dashboard, Attendance, Quick Add
- Touch targets ≥ 44px
- Forms: single column, sticky submit
- Offline indicator for PWA (V2)

## Data Fetching

- React Query with tenant-scoped cache keys: `['members', tenantId, filters]`
- Optimistic updates for attendance and task completion
- Stale-while-revalidate for dashboards

## Screen Map

See [Permission Matrix — Screen Access](../06_PERMISSION_MATRIX.md) and [Admin Console](../10_ADMIN_CONSOLE.md).

## Related Documents

- [Auth](./auth.md)
- [Admin Console](../10_ADMIN_CONSOLE.md)
