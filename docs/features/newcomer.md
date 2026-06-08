# Newcomer Module — Implementation Spec (MVP)

> Phase: **P4** · Schema: v0.5 · RBAC: `docs/06_PERMISSION_MATRIX.md`

## Roles

| Role | Access |
|------|--------|
| `newcomer_manager` | Full |
| `ministry_admin` | Scoped read/create |
| `executive` | Read pipeline reports |
| `church_admin` | Full |

## Pipeline stages

From `PipelineStage` enum in schema (aligned with existing feature doc):

| Stage | Code | Description |
|-------|------|-------------|
| 방문 | `visited` | First visit logged |
| 연락 | `contacted` | Initial contact made |
| 연결 | `connected` | Ongoing engagement |
| 등록 | `member` | Became member |
| 비활성 | `inactive` | Closed / lost |

## Screens

### `/newcomers/visitors`

| View | Spec |
|------|------|
| Table | name, visitedOn, stage badge, assignee |
| Kanban | Columns = pipeline stages, drag to update stage |
| Filter | stage, assignee, date range |
| Permission | `visitors:read` |

### `/newcomers/visitors/:id`

| Section | Fields |
|---------|--------|
| Profile | name, visitedOn, stage, assignedTo |
| Timeline | stage changes (from audit_logs MVP) |
| Tasks | linked `FollowUpTask` list |

### `/newcomers/tasks`

| Column | Source |
|--------|--------|
| title | `FollowUpTask.title` |
| visitor | relation name |
| assignee | User.displayName |
| dueDate | date |
| status | `pending` \| `in_progress` \| `done` \| `cancelled` |

Board + list toggle. Permission: `follow_up_tasks:*`

### `/newcomers/reports`

| Widget | Metric |
|--------|--------|
| Funnel | count per `pipeline_stage` |
| Overdue tasks | `dueDate < today` AND status not done |

Permission: `pipeline_reports:read`

## API (`/api/v1/newcomers`)

| Method | Path | Permission | Body |
|--------|------|------------|------|
| GET | `/visitors` | `visitors:read` | query: stage, page |
| POST | `/visitors` | `visitors:create` | `{ departmentId, name, visitedOn, assignedToId? }` |
| PATCH | `/visitors/:id` | `visitors:update` | `{ pipelineStage?, assignedToId?, name? }` |
| GET | `/tasks` | `follow_up_tasks:read` | filter visitorId, status |
| POST | `/tasks` | `follow_up_tasks:create` | `{ visitorId, assigneeId, title, dueDate? }` |
| PATCH | `/tasks/:id` | `follow_up_tasks:update` | `{ status?, title?, dueDate? }` |
| GET | `/reports/funnel` | `pipeline_reports:read` | — |

## Data model

- `Visitor`, `FollowUpTask` — `apps/api/prisma/schema.prisma`

## Privacy

- No phone/address in MVP visitor model (add encrypted fields V1 per ERD)
- Assignee must belong to same tenant

## Audit

| Action | resource_type |
|--------|---------------|
| stage change | `visitors` |
| task complete | `follow_up_tasks` |

## Out of scope (MVP)

- AI follow-up suggestions (V1, Church Standard+)
- SMS notifications

## Related

- [Development Guide](../DEVELOPMENT.md)
