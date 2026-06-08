# Worship 모듈 — 구현 명세 (MVP)

> Phase **P2** · 영문: [worship.md](../../features/worship.md)

## 역할

`worship_leader` (전체), `media_team` (읽기), `church_admin`, `collaborator`

## 화면

| Route | 요약 |
|-------|------|
| `/worship/songs` | 곡 라이브러리 CRUD |
| `/worship/setlists` | 셋리스트 + 순서 변경 + publish |
| `/worship/rehearsals` | 리허설 일정 |
| `/worship/team` | 팀 로스터 |

## API

`/api/v1/worship/songs`, `/setlists`, `/rehearsals` — 상세는 영문 명세 및 `docs/06_PERMISSION_MATRIX.md`

## Prisma

`Song`, `WorshipSetlist`, `SetlistItem` · `SetlistStatus`: draft \| published

## MVP 제외

CCLI, AI worship suggest (V2)
