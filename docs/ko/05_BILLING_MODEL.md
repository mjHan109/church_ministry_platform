# 결제 및 요금 모델

## 1. 요금제 개요

| Plan | Type | Target | Billing |
|------|------|--------|---------|
| **Individual Free** | Individual | Trial / hobby leader | ₩0 |
| **Individual Pro** | Individual | Active solo leader | Monthly / Annual |
| **Church Standard** | Church | Small–mid church | Per seat / month |
| **Church Pro** | Church | Large church, multi-site ready | Per seat / month |

초기 문서의 레거시 명칭: Free, Leader → Individual tier로 매핑; Church Standard, Church Pro는 동일.

## 2. Individual Plan vs Church Plan

### 기능 비교

| Feature | Individual Free | Individual Pro | Church Standard | Church Pro |
|---------|:---------------:|:--------------:|:-----------------:|:----------:|
| Active modules | 1 | 1 | All | All |
| Collaborators | 2 | 5 | Seat-based | Unlimited seats* |
| Member records | 50 | 200 | 2,000 | 10,000+ |
| Attendance history | 3 mo | 12 mo | Unlimited | Unlimited |
| RBAC roles | Owner/Collab | Owner/Collab | Full matrix | Full matrix |
| Audit log | 30 days | 90 days | 2 years | 2 years + export |
| Handover system | — | Basic | Full | Full + templates |
| AI credits / month | — | 50 | 200 | 1,000 |
| Executive dashboard | — | — | ✓ | ✓ |
| Finance module | — | — | ✓ | ✓ |
| Custom branding | — | — | Logo | Logo + subdomain |
| SSO (SAML) | — | — | — | ✓ |
| SLA | — | — | 99.5% | 99.9% |
| Support | Community | Email | Email + chat | Dedicated CSM |
| API access | — | Read-only | Full | Full + webhooks |

\* Church Pro: fair-use unlimited; 정가에 100 seats 포함, 초과분 별도 과금.

### 모듈 선택 (Individual)

Individual 구독자는 가입 시 **하나의 주요 모듈** 선택:

- Worship Leader Pack
- Cell Group Leader Pack
- Newcomer Manager Pack

모듈 전환: billing cycle당 1회; 이전 모듈 데이터는 90일간 읽기 전용.

### Church Plan 모듈

모든 모듈 포함. Church Admin이 부서별로 활성/비활성화, 추가 요금 없음.

## 3. 가격 (참고 — 출시 전 조정)

| Plan | Monthly (KRW) | Annual (KRW) | Notes |
|------|---------------|--------------|-------|
| Individual Free | 0 | 0 | Conversion funnel |
| Individual Pro | 19,000 | 190,000 (~2 mo free) | Per workspace |
| Church Standard | 9,900 / seat | 99,000 / seat | Min 5 seats |
| Church Pro | 19,900 / seat | 199,000 / seat | Min 10 seats |

**Add-ons (Church plans):**
- Extra AI credits: ₩50,000 / 500 credits
- SMS notifications: usage-based
- Data migration assist: one-time fee

## 4. 결제 흐름

```mermaid
sequenceDiagram
    participant Admin
    participant App
    participant Stripe
    participant Webhook

    Admin->>App: 요금제 선택
    App->>Stripe: Checkout Session 생성
    Stripe-->>Admin: 결제 UI
    Admin->>Stripe: 결제
    Stripe->>Webhook: checkout.session.completed
    Webhook->>App: 구독 활성화
    App-->>Admin: Plan active
```

### 결제 제공업체

- **Primary:** Stripe (Cards, Stripe에서 지원 시 KakaoPay)
- **Invoicing:** Church Pro — 연간 계약 수동 invoice 옵션

### 구독 상태

| Stripe Status | App Status | 사용자 경험 |
|---------------|------------|-----------------|
| trialing | trial | Full access |
| active | active | Full access |
| past_due | past_due | 7일 후 배너 + read-only |
| canceled | cancelled | Export window |

## 5. 좌석 관리 (Church)

- **Seat** = 역할이 할당된 User 1명
- 로그인 없는 Member는 좌석 미소비
- Church Admin이 사용자 초대; 초대 시 seat count 확인
- active users > 새 seat limit이면 다운그레이드 차단

## 6. 미터링 및 한도

| Resource | Enforcement |
|----------|-------------|
| AI credits | Soft cap → hard stop; add-on purchase |
| Member records | 요금제별 hard cap; 업그레이드 안내 |
| Storage (media) | 5GB Standard / 50GB Pro |
| API rate | 100 req/min Standard / 500 Pro |

## 7. 환불 및 취소 정책

- Monthly: 언제든 취소, 기간 종료까지 접근
- Annual: 14일 이내 일할 환불; 이후 환불 없음
- Church annual contracts: MSA에 맞춤 조건

## 8. 수익 인식

- SaaS subscriptions: 구독 기간에 걸쳐 인식
- Add-ons: 제공 시점 인식
- Migration services: 완료 시 인식

## 관련 문서

- [수익성 분석](./11_PROFITABILITY_ANALYSIS.md)
- [관리자 콘솔 — Billing](./10_ADMIN_CONSOLE.md)
- [로드맵](./03_ROADMAP.md)
