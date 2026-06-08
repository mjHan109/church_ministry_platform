# Newcomer 모듈 — 구현 명세 (MVP)

> Phase **P4** · 영문: [newcomer.md](../../features/newcomer.md)

## 파이프라인

`visited` → `contacted` → `connected` → `member` → `inactive` (schema enum)

## 화면

| Route | 요약 |
|-------|------|
| `/newcomers/visitors` | 테이블 + 칸반 |
| `/newcomers/visitors/:id` | 상세 + tasks |
| `/newcomers/tasks` | follow-up 보드 |
| `/newcomers/reports` | 퍼널 리포트 |

## API

`/api/v1/newcomers/visitors`, `/tasks`, `/reports/funnel`

## MVP 제외

AI follow-up (V1), SMS
