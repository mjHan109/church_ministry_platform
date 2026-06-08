# 제품 요구사항 문서 (PRD)

## 1. 개요

CMOS는 교회 사역 운영을 위한 멀티테넌트 SaaS이다. 두 가지 구독 모델이 기능 패키징을 결정한다:

| 모델 | 대상 | 범위 |
|-------|--------|-------|
| **Individual Plan** | 단독 사역 리더, 소규모 팀 | 단일 사역 모듈, 제한된 좌석 |
| **Church Plan** | 교회 조직 전체 | 모든 모듈, RBAC, 결제, 감사 |

요금제 상세는 [결제 모델](./05_BILLING_MODEL.md) 참조.

## 2. 핵심 모듈

| 모듈 | 주요 역할 | MVP | V1 | V2 |
|--------|---------------|-----|----|----|
| Membership & Attendance | Church Admin, Ministry Admin | ✓ | ✓ | ✓ |
| Worship | Worship Leader, Media Team | ✓ | ✓ | ✓ |
| Cell Groups | Small Group Leader | ✓ | ✓ | ✓ |
| Education | Teacher | — | ✓ | ✓ |
| Newcomers | New Family Manager | ✓ | ✓ | ✓ |
| Executive | Executive | — | ✓ | ✓ |
| Finance | Finance Manager | — | ✓ | ✓ |
| Events | Event Manager | — | ✓ | ✓ |
| Prayer | Prayer Coordinator | — | ✓ | ✓ |
| Media | Media Team | — | — | ✓ |
| Handover | All leaders | — | ✓ | ✓ |
| AI Assist | All (tier-gated) | — | Limited | Full |

모듈 명세: [features/](./features/)

## 3. 비기능 요구사항

| 카테고리 | 요구사항 |
|----------|-------------|
| Performance | P95 API < 500ms; 목록 페이지 3G 환경 < 2s |
| Availability | 99.5% uptime (Church Pro: 99.9%) |
| Security | JWT auth, tenant-scoped queries, encryption at rest |
| Compliance | PII 최소화, 새가족 데이터 동의, 감사 로그 2yr |
| Localization | 한국어 우선, 영어 보조 (V1) |
| Accessibility | 관리자 콘솔 WCAG 2.1 AA (V1) |

## 4. 사용자 여정 (요약)

### 교회 온보딩
1. Church Admin 가입 → 테넌트(교회) 생성
2. Church plan 요금제 선택 → 결제
3. 리더 초대 → 역할 할당
4. 성도 가져오기 (CSV) 또는 수동 입력
5. 부서별 모듈 활성화

### Individual 리더 온보딩
1. 가입 → Individual plan + 모듈 선택 (예: Worship)
2. 경량 워크스페이스 생성 (전체 tenant RBAC 트리 없음)
3. 최대 N명의 협업자 초대

### 리더십 인수인계
1. 퇴임 리더가 인수인계 체크리스트 시작
2. 취임 리더가 수락 → 범위 제한된 접근 권한 상속
3. 감사 로그에 이전 기록; 미완료 항목 AI 요약 (선택)

## 5. 범위 외 (MVP)

- 라이브 스트리밍 연동
- 회계 ERP (전체 GL)
- 교단 단위 다중 교회 연합
- 네이티브 모바일 앱 (MVP는 반응형 웹만)

## 6. 관련 문서

- [권한 매트릭스](./06_PERMISSION_MATRIX.md) — 역할, 화면, API
- [테넌트 구조](./04_TENANT_STRUCTURE.md)
- [관리자 콘솔](./10_ADMIN_CONSOLE.md)
- [AI 기능](./08_AI_FEATURES.md)
