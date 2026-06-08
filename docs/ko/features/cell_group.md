# Cell Group 모듈 — 구현 명세 (MVP)

> Phase **P3** · 영문: [cell_group.md](../../features/cell_group.md)

## 역할

`cell_leader` (담당 목장), `ministry_admin`, `church_admin`

## 화면

| Route | 요약 |
|-------|------|
| `/cells/groups` | 목장 목록 |
| `/cells/groups/:id` | 명단 |
| `/cells/meetings` | 모임 기록 |
| `/cells/meetings/new` | 모바일 빠른 입력 |
| `/cells/attendance` | 출석 체크 |

## API

`/api/v1/cells/groups`, `/meetings`, `/attendance` — `AttendanceRecord.type = cell`

## MVP 제외

AI 모임 요약 (V1)
