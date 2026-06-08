# 비전

## 미션

**Church Ministry Operating System (CMOS)** — 교회와 사역 리더가 일상 운영을 수행하고, 자원봉사자 번아웃을 줄이며, 리더십 교체 시에도 조직 지식을 보존할 수 있도록 돕는 멀티테넌트 SaaS 플랫폼을 구축한다.

## 문제 정의

| Pain Point | 현재 상태 | CMOS 솔루션 |
|------------|---------------|---------------|
| 도구 파편화 | 스프레드시트, 카카오톡, 종이 양식 | 통합 사역 워크스페이스 |
| 리더십 교체 | 인수인계 시 지식 유실 | 구조화된 인수인계 + 감사 추적 |
| 역할 혼란 | 임시 권한 부여 | 사역 역할별 RBAC |
| 소형 교회 비용 | 엔터프라이즈 ERP는 너무 비쌈 | Individual + Church 단계별 요금 |
| 자원봉사자 시간 | 수동 보고 및 일정 관리 | AI 보조 초안 및 자동화 |

## 대상 사용자

### 주요 사용자
- **Church Admin** — 테넌트 소유자, 결제, 조직 구조
- **Ministry Admins** — 부서 수준 운영
- **Ministry Leaders** — 예배, 목장, 교육, 행사, 기도, 미디어, 재정, 새가족

### 부가 사용자
- **Executives / Elders** — 대시보드, 승인, 보고
- **Members** — 제한적 셀프서비스 (출석, 기도 요청, 행사 RSVP)

## 제품 원칙

1. **Mobile First** — 리더가 현장(목장 모임, 행사)에서 데이터를 기록
2. **RBAC Mandatory** — 명시적 권한 매핑 없이는 기능 없음
3. **Audit Everything** — 민감한 작업은 테넌트별로 로깅
4. **Tenant Isolation** — 교회 데이터는 테넌트 경계를 넘지 않음
5. **Progressive Disclosure** — Individual plan은 단순하게; Church plan은 깊이 확장

## 성공 지표 (1년차)

| 지표 | 목표 |
|--------|--------|
| 유료 교회 테넌트 | 50 |
| Individual plan 구독자 | 200 |
| 월간 활성 리더 | 좌석의 60% |
| 인수인계 완료율 | 14일 이내 >80% |
| NPS (Church Admin) | ≥40 |

## 관련 문서

- [제품 요구사항](./02_PRODUCT_REQUIREMENTS.md)
- [로드맵](./03_ROADMAP.md)
- [경쟁 분석](./12_COMPETITIVE_ANALYSIS.md)
