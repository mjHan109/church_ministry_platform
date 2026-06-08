# Ministry Handover System

## 1. Purpose

Preserve operational continuity when ministry leaders change roles. Provides checklist-driven transfer of responsibilities, access, and context.

## 2. Actors

| Actor | Actions |
|-------|---------|
| Outgoing Leader | Initiate handover, complete checklist items |
| Incoming Leader | Accept handover, acknowledge items |
| Church Admin | Override, reassign, cancel |
| Ministry Admin | Initiate within scoped departments |

## 3. Handover Flow

```mermaid
stateDiagram-v2
    [*] --> Draft: Outgoing initiates
    Draft --> PendingAcceptance: Submit
    PendingAcceptance --> InProgress: Incoming accepts
    PendingAcceptance --> Cancelled: Either party cancels
    InProgress --> Completed: All required items done
    InProgress --> Cancelled: Admin cancels
    Completed --> [*]
```

## 4. Checklist Templates

### Worship Leader

| Item | Required | Auto-verified |
|------|:--------:|:-------------:|
| Setlist archive reviewed | ✓ | — |
| Song library notes transferred | ✓ | — |
| Team roster updated | ✓ | ✓ |
| Rehearsal schedule handed off | ✓ | — |
| Pending service assignments | ✓ | ✓ |

### Cell Group Leader

| Item | Required |
|------|:--------:|
| Group roster confirmed | ✓ |
| Recent meeting notes shared | ✓ |
| Member care notes (non-PII summary) | ✓ |
| Attendance history access | ✓ |

### New Family Manager

| Item | Required |
|------|:--------:|
| Active visitor list reviewed | ✓ |
| Open follow-up tasks reassigned | ✓ |
| Pipeline stage definitions confirmed | ✓ |

## 5. Access Transfer

On `Completed`:

1. Outgoing leader's department roles revoked (configurable grace period: 7 days)
2. Incoming leader receives equivalent role assignments
3. Open tasks reassigned to incoming leader
4. Audit log entry with full checklist snapshot

## 6. Screens

| Route | Description |
|-------|-------------|
| `/handover` | List of handovers (active, completed) |
| `/handover/new` | Initiate wizard |
| `/handover/:id` | Checklist detail, comments, AI brief |
| `/handover/:id/accept` | Incoming acceptance page |

## 7. APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/handover` | List handovers |
| POST | `/api/v1/handover` | Create |
| GET | `/api/v1/handover/:id` | Detail + items |
| PATCH | `/api/v1/handover/:id/items/:itemId` | Mark item complete |
| PATCH | `/api/v1/handover/:id/accept` | Incoming accepts |
| PATCH | `/api/v1/handover/:id/complete` | Finalize |
| DELETE | `/api/v1/handover/:id` | Cancel (admin) |

## 8. Plan Availability

| Plan | Handover |
|------|----------|
| Individual Free | — |
| Individual Pro | Basic (manual checklist) |
| Church Standard | Full + templates |
| Church Pro | Full + AI brief |

## Related Documents

- [Permission Matrix](./06_PERMISSION_MATRIX.md)
- [AI Features — Handover Brief](./08_AI_FEATURES.md)
