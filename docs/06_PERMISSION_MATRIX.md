# Role-Based Permission Matrix

## 1. Roles

| Role | Code | Scope | Description |
|------|------|-------|-------------|
| Church Admin | `church_admin` | Tenant | Full tenant control, billing |
| Ministry Admin | `ministry_admin` | Department | Manages one or more departments |
| Worship Leader | `worship_leader` | Worship dept | Setlists, team, rehearsals |
| Executive | `executive` | Executive dept | Announcements, reports |
| Small Group Leader | `cell_leader` | Cell dept | Group roster, meetings |
| Teacher | `teacher` | Education dept | Classes, attendance |
| New Family Manager | `newcomer_manager` | Newcomer dept | Visitor pipeline |
| Finance Manager | `finance_manager` | Finance dept | Offerings, budgets |
| Event Manager | `event_manager` | Events dept | Events, RSVP |
| Prayer Coordinator | `prayer_coordinator` | Prayer dept | Prayer requests |
| Media Team | `media_team` | Media dept | Assets, run-of-show |
| Member | `member` | Self | Own profile, RSVP, prayer submit |
| Collaborator | `collaborator` | Individual plan | Scoped edit on owner's module |

## 2. Permission Actions

| Action | Code |
|--------|------|
| Create | `create` |
| Read | `read` |
| Update | `update` |
| Delete | `delete` |
| Approve | `approve` |
| Export | `export` |
| Admin | `admin` |

## 3. Resource × Role Matrix

Legend: ✓ = granted, ○ = scoped (own dept/records), — = denied

### Core Platform

| Resource | Church Admin | Ministry Admin | Executive | Member |
|----------|:------------:|:--------------:|:---------:|:------:|
| tenant.settings | ✓ | read | — | — |
| tenant.billing | ✓ | — | — | — |
| users.invite | ✓ | ○ | — | — |
| users.roles | ✓ | ○ | — | — |
| audit_logs | ✓ | read | — | — |
| departments | ✓ | ○ | read | — |

### Membership

| Resource | Church Admin | Ministry Admin | Cell Leader | Member |
|----------|:------------:|:--------------:|:-----------:|:------:|
| members | ✓ | ○ | ○ | self |
| attendance.service | ✓ | ○ | read | self |
| attendance.cell | ✓ | ○ | ✓ | self |

### Worship

| Resource | Worship Leader | Media Team | Church Admin |
|----------|:----------------:|:----------:|:------------:|
| songs | ✓ | read | ✓ |
| setlists | ✓ | read | ✓ |
| rehearsals | ✓ | ○ | ✓ |
| team_roster | ✓ | ○ | ✓ |

### Newcomers

| Resource | Newcomer Manager | Ministry Admin | Executive |
|----------|:----------------:|:--------------:|:---------:|
| visitors | ✓ | ○ | read |
| follow_up_tasks | ✓ | ○ | — |
| pipeline_reports | ✓ | ○ | ✓ |

### Finance

| Resource | Finance Manager | Church Admin | Executive |
|----------|:---------------:|:------------:|:---------:|
| offerings | ✓ | ✓ | read |
| budgets | ✓ | approve | read |
| finance_reports | ✓ | ✓ | ✓ |

### Events & Prayer

| Resource | Event Manager | Prayer Coordinator | Member |
|----------|:-------------:|:------------------:|:------:|
| events | ✓ | — | read |
| rsvp | ✓ | — | ○ |
| prayer_requests | — | ✓ | ○ |
| prayer_teams | — | ✓ | — |

### AI & Handover

| Resource | Church Admin | Ministry Admin | Leaders |
|----------|:------------:|:--------------:|:-------:|
| ai.generate | ✓ | ○ | ○ |
| handover.initiate | ✓ | ○ | ○ |
| handover.accept | ○ | ○ | ○ |

## 4. Screen Access by Role

### Navigation Visibility

| Screen / Route | Roles |
|----------------|-------|
| `/dashboard` | All authenticated |
| `/settings/organization` | church_admin |
| `/settings/billing` | church_admin |
| `/settings/users` | church_admin, ministry_admin (read) |
| `/members` | church_admin, ministry_admin, cell_leader (scoped) |
| `/worship/*` | worship_leader, media_team (read), church_admin |
| `/cells/*` | cell_leader, ministry_admin, church_admin |
| `/newcomers/*` | newcomer_manager, ministry_admin, church_admin |
| `/education/*` | teacher, ministry_admin, church_admin |
| `/executive/*` | executive, church_admin |
| `/finance/*` | finance_manager, church_admin, executive (read) |
| `/events/*` | event_manager, church_admin, member (public events) |
| `/prayer/*` | prayer_coordinator, church_admin, member (submit) |
| `/media/*` | media_team, worship_leader (read), church_admin |
| `/handover/*` | all leaders + admins |
| `/ai/*` | plan-gated; leaders with ai permission |

### Mobile-First Screens (Priority)

| Screen | Primary Role |
|--------|--------------|
| Quick attendance | cell_leader, teacher |
| Meeting log | cell_leader |
| Visitor check-in | newcomer_manager |
| Setlist view | worship_leader, media_team |
| Prayer submit | member |

## 5. API Permission Map

All APIs require `Authorization: Bearer <JWT>` and enforce `tenant_id` scope.

### Platform APIs

| Method | Endpoint | Permission |
|--------|----------|------------|
| GET | `/api/v1/tenant` | authenticated |
| PATCH | `/api/v1/tenant` | `tenant.settings:update` |
| GET | `/api/v1/billing/subscription` | `tenant.billing:read` |
| POST | `/api/v1/billing/checkout` | `tenant.billing:admin` |
| GET | `/api/v1/users` | `users:read` |
| POST | `/api/v1/users/invite` | `users.invite:create` |
| PATCH | `/api/v1/users/:id/roles` | `users.roles:admin` |
| GET | `/api/v1/audit-logs` | `audit_logs:read` |

### Membership APIs

| Method | Endpoint | Permission |
|--------|----------|------------|
| GET | `/api/v1/members` | `members:read` |
| POST | `/api/v1/members` | `members:create` |
| PATCH | `/api/v1/members/:id` | `members:update` |
| DELETE | `/api/v1/members/:id` | `members:delete` |
| POST | `/api/v1/attendance/service` | `attendance.service:create` |
| POST | `/api/v1/attendance/cell` | `attendance.cell:create` |

### Worship APIs

| Method | Endpoint | Permission |
|--------|----------|------------|
| GET/POST | `/api/v1/worship/songs` | `songs:read/create` |
| GET/POST/PATCH | `/api/v1/worship/setlists` | `setlists:*` |
| GET/POST | `/api/v1/worship/rehearsals` | `rehearsals:*` |

### Newcomer APIs

| Method | Endpoint | Permission |
|--------|----------|------------|
| GET/POST | `/api/v1/newcomers/visitors` | `visitors:*` |
| PATCH | `/api/v1/newcomers/visitors/:id` | `visitors:update` |
| GET/POST | `/api/v1/newcomers/tasks` | `follow_up_tasks:*` |

### Finance APIs

| Method | Endpoint | Permission |
|--------|----------|------------|
| GET/POST | `/api/v1/finance/offerings` | `offerings:*` |
| GET/POST/PATCH | `/api/v1/finance/budgets` | `budgets:*` |
| GET | `/api/v1/finance/reports` | `finance_reports:read` |

### AI APIs

| Method | Endpoint | Permission |
|--------|----------|------------|
| POST | `/api/v1/ai/report-draft` | `ai.generate:create` + plan credits |
| POST | `/api/v1/ai/meeting-summary` | `ai.generate:create` + plan credits |
| POST | `/api/v1/ai/worship-suggest` | `ai.generate:create` + Church Pro |

### Handover APIs

| Method | Endpoint | Permission |
|--------|----------|------------|
| POST | `/api/v1/handover` | `handover.initiate:create` |
| PATCH | `/api/v1/handover/:id/accept` | `handover.accept:update` |
| GET | `/api/v1/handover/:id/checklist` | scoped participants |

## 6. Implementation Notes

```typescript
// Permission check pattern (NestJS guard)
@RequirePermission('setlists', 'create')
@UseGuards(JwtAuthGuard, TenantGuard, RbacGuard)
@Post('setlists')
createSetlist(@TenantId() tenantId: string, @Body() dto: CreateSetlistDto) {}
```

- Permissions stored as `role_permissions` seed data; overrides per tenant disabled in MVP
- **Code source of truth:** `packages/shared/src/permissions.ts` (sync with this doc)
- Department scope enforced via `department_id` on role assignment
- All mutations write to `audit_logs`

## Related Documents

- [Handover System](./09_HANDOVER_SYSTEM.md)
- [Admin Console](./10_ADMIN_CONSOLE.md)
- [architecture/auth.md](./architecture/auth.md)
