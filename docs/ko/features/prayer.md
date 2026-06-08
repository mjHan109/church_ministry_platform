# Prayer 모듈

## 역할
Prayer Coordinator, Church Admin, Member (본인 요청 제출)

## 화면

| Route | 설명 |
|-------|-------------|
| `/prayer/requests` | 요청 수신함 (개인정보 필터 적용) |
| `/prayer/teams` | 중보 기도팀 명단 |
| `/prayer/submit` | 성도 제출 양식 |

## Privacy
Visibility levels: `team_only`, `coordinator_only`, `anonymous`

요청 내용은 암호화 저장. [데이터베이스 설계](../07_DATABASE_DESIGN.md) 참조.

## 요금제 제공
Church Standard+ (V1)
