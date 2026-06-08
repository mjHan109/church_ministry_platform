# 제품 로드맵: MVP → V1 → V2

## 타임라인 개요

```mermaid
gantt
    title CMOS 릴리스 단계
    dateFormat YYYY-MM
    section MVP
    핵심 플랫폼 및 인증     :2025-07, 3M
    예배 + 목장 + 새가족 :2025-08, 2M
    Individual Plan 출시   :2025-10, 1M
    section V1
    교육 + 임원    :2025-11, 2M
    재정 + 행사 + 기도:2026-01, 2M
    인수인계 + AI (Basic)    :2026-02, 2M
    Church Plan GA           :2026-04, 1M
    section V2
    미디어 + 분석        :2026-05, 3M
    AI (Full) + 연동 :2026-07, 3M
    엔터프라이즈 기능      :2026-10, 2M
```

---

## MVP (1–4개월)

**목표:** 얼리어답터 교회 및 Individual 예배/목장 리더와 핵심 워크플로 검증.

### 산출물

| 영역 | 범위 |
|------|-------|
| Platform | Multi-tenant auth, RBAC skeleton, audit log base |
| Membership | Member CRUD, basic attendance (service + cell) |
| Worship | Setlists, song library, rehearsal schedule |
| Cell Groups | Group roster, meeting log, attendance |
| Newcomers | Visitor log, follow-up tasks, simple pipeline |
| Billing | Individual plan (Worship OR Cell OR Newcomer module) |
| Admin | Tenant settings, user invite, role assignment |

### 종료 기준

- 파일럿 교회 5곳 온보딩
- Individual plan 체험 30건
- 테넌트 간 데이터 유출 0건
- 핵심 API OpenAPI 문서화

### 연기 항목

- Finance, events, prayer, media, executive dashboards
- AI features
- Handover automation

---

## V1 (5–10개월)

**목표:** 부서 확장 및 운영 성숙도를 갖춘 Church Plan GA.

### 산출물

| 영역 | 범위 |
|------|-------|
| Education | Classes, curriculum, teacher roster, attendance |
| Executive | Announcements, leadership reports, approval flows |
| Finance | Offerings log, budget categories, simple reports (not full ERP) |
| Events | Event CRUD, RSVP, volunteer slots |
| Prayer | Prayer requests, intercession teams, privacy controls |
| Handover | Checklist templates, scoped transfer, audit |
| AI (Basic) | Report draft, meeting summary (Church Standard+) |
| Billing | Church Standard / Church Pro tiers |
| Admin Console | Billing dashboard, usage metrics, support tools |

### 종료 기준

- 유료 Church plan 테넌트 50곳
- 역할 변경 시 인수인계 사용 ≥30%
- AI 사용량 요금제별 상한 및 미터링
- 90일간 99.5% uptime

---

## V2 (11–16개월)

**목표:** AI, 분석, 미디어 운영, 연동을 통한 차별화.

### 산출물

| 영역 | 범위 |
|------|-------|
| Media | Asset library, service run-of-show, team scheduling |
| Analytics | Cross-ministry dashboards, retention, newcomer funnel |
| AI (Full) | Sermon-based worship suggestions, discussion guides, predictive newcomer follow-up |
| Integrations | Calendar (Google), messaging webhooks, optional ChMS import |
| Enterprise | SSO (SAML), custom SLA, dedicated support |
| Mobile | PWA offline for attendance capture |

### 종료 기준

- [수익성 분석](./11_PROFITABILITY_ANALYSIS.md)의 ARR 목표 달성
- Church Admin NPS ≥40
- 연동 파트너 3곳 이상 운영

---

## 단계별 기능 매트릭스

| 기능 | MVP | V1 | V2 |
|---------|:---:|:--:|:--:|
| Multi-tenant RBAC | ✓ | ✓ | ✓ |
| Audit logging | ✓ | ✓ | ✓ |
| Worship module | ✓ | ✓ | ✓ |
| Cell groups | ✓ | ✓ | ✓ |
| Newcomers | ✓ | ✓ | ✓ |
| Education | — | ✓ | ✓ |
| Executive | — | ✓ | ✓ |
| Finance | — | ✓ | ✓ |
| Events | — | ✓ | ✓ |
| Prayer | — | ✓ | ✓ |
| Handover | — | ✓ | ✓ |
| AI basic | — | ✓ | ✓ |
| Media | — | — | ✓ |
| AI full | — | — | ✓ |
| Analytics suite | — | Partial | ✓ |
| SSO / Enterprise | — | — | ✓ |

---

## 엔지니어링 마일스톤

| 마일스톤 | 단계 | 비고 |
|-----------|-------|-------|
| Schema v1 frozen | MVP | [데이터베이스 설계](./07_DATABASE_DESIGN.md) 참조 |
| OpenAPI v1 | MVP | 모든 MVP 엔드포인트 |
| E2E test suite | V1 | 역할별 핵심 경로 |
| Performance baseline | V1 | 100 tenants 부하 테스트 |
| AI guardrails + metering | V1 | 요금제별 토큰 예산 |
| Federation-ready schema | V2 | 선택적 상위 조직 (교단) |

## 관련 문서

- [결제 모델](./05_BILLING_MODEL.md)
- [경쟁 분석](./12_COMPETITIVE_ANALYSIS.md)
- [수익성 분석](./11_PROFITABILITY_ANALYSIS.md)
