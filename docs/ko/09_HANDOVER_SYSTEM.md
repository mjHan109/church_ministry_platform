# 사역 인수인계 시스템

## 1. 목적

사역 리더가 역할을 변경할 때 운영 연속성을 보존한다. 책임, 접근 권한, 컨텍스트의 체크리스트 기반 이전을 제공한다.

## 2. 액터

| Actor | Actions |
|-------|---------|
| Outgoing Leader | Initiate handover, complete checklist items |
| Incoming Leader | Accept handover, acknowledge items |
| Church Admin | Override, reassign, cancel |
| Ministry Admin | Initiate within scoped departments |

## 3. 인수인계 흐름

```mermaid
stateDiagram-v2
    [*] --> Draft: 퇴임자 시작
    Draft --> PendingAcceptance: 제출
    PendingAcceptance --> InProgress: 취임자 수락
    PendingAcceptance --> Cancelled: 어느 쪽이든 취소
    InProgress --> Completed: 필수 항목 모두 완료
    InProgress --> Cancelled: Admin 취소
    Completed --> [*]
```

## 4. 체크리스트 템플릿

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

## 5. 접근 권한 이전

`Completed` 시:

1. Outgoing leader의 department roles 회수 (설정 가능 grace period: 7 days)
2. Incoming leader에 동등 role assignments 부여
3. Open tasks를 incoming leader에게 재할당
4. 전체 checklist snapshot과 함께 audit log 항목 기록

## 6. 화면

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

## 8. 요금제별 제공

| Plan | Handover |
|------|----------|
| Individual Free | — |
| Individual Pro | Basic (manual checklist) |
| Church Standard | Full + templates |
| Church Pro | Full + AI brief |

## 관련 문서

- [권한 매트릭스](./06_PERMISSION_MATRIX.md)
- [AI 기능 — Handover Brief](./08_AI_FEATURES.md)
