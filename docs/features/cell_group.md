# Cell Group Module — Implementation Spec (MVP)

> Phase: **P3** · Schema: v0.4 · RBAC: `docs/06_PERMISSION_MATRIX.md`

## Roles

| Role | Access |
|------|--------|
| `cell_leader` | Full scoped to own groups |
| `ministry_admin` | All groups in tenant |
| `church_admin` | Full |

## Screens

### `/cells/groups`

| Column / field | Source |
|----------------|--------|
| name | `CellGroup.name` |
| leader | `Member.name` via `leaderMemberId` |
| member count | relation count |
| Actions | View, edit name/leader |

Permission: `members:read` (roster), scoped by department

### `/cells/groups/:id`

- Member list (`Member.cellGroupId`)
- Link to meetings, quick attendance

### `/cells/meetings`

| Field | Type |
|-------|------|
| meetingDate | date, required |
| notes | text, optional |
| cellGroupId | required on create |

Permission: `attendance.cell:create` (leaders)

### `/cells/meetings/new`

Mobile-first single column form. Submit → redirect to attendance capture.

### `/cells/attendance`

| Element | Spec |
|---------|------|
| UI | Member checklist for selected meeting date |
| Submit | POST batch attendance for `type: cell` |
| Optimistic | React Query optimistic update |

## API (`/api/v1/cells`)

| Method | Path | Permission | Body |
|--------|------|------------|------|
| GET | `/groups` | `members:read` | paginated |
| POST | `/groups` | `members:create` | `{ departmentId, name, leaderMemberId? }` |
| GET | `/groups/:id` | `members:read` | includes members |
| PATCH | `/groups/:id` | `members:update` | `{ name?, leaderMemberId? }` |
| GET | `/meetings` | `attendance.cell:read` | filter `cellGroupId` |
| POST | `/meetings` | `attendance.cell:create` | `{ cellGroupId, meetingDate, notes? }` |
| POST | `/attendance` | `attendance.cell:create` | `{ cellMeetingId, memberIds: string[], attendedOn }` |

Uses shared `AttendanceRecord` with `type: cell`, `cellMeetingId` set.

## Data model

- `CellGroup`, `CellMeeting`, `AttendanceRecord` — `apps/api/prisma/schema.prisma`

## Department scope

`cell_leader` role assignment includes `department_id`. API filters groups/meetings to assigned department(s).

## UI states

Same as worship: loading, empty, error, forbidden.

## Audit

| Action | resource_type |
|--------|---------------|
| create meeting | `cell_meetings` |
| record attendance | `attendance_records` |

## Out of scope (MVP)

- AI meeting summary (V1)
- Member care clinical notes

## Related

- [Development Guide](../DEVELOPMENT.md)
