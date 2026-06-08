# SaaS 멀티테넌트 설계

## 1. 테넌트 모델

```
Platform (SaaS)
└── Tenant (= Church Organization)
    ├── Subscription & Billing
    ├── Departments (Ministries)
    │   ├── Worship
    │   ├── Cell Groups
    │   ├── Education
    │   └── ...
    ├── Members (congregation directory)
    └── Users (system accounts with roles)
```

**Individual Plan 예외:** 사용자는 **personal workspace**에서 운영하며, 단일 부서 테넌트처럼 동작하고 RBAC가 단순화된다 (Owner + Collaborators). Church Plan으로 업그레이드하지 않는 한 전체 교회 조직 트리 없음.

## 2. 격리 전략

| 레이어 | 전략 |
|-------|----------|
| Database | Shared schema, 모든 행에 `tenant_id` (V1에서 Row-Level Security 선택) |
| Application | Middleware가 JWT에서 `tenant_id` 주입; 모든 쿼리 범위 제한 |
| Storage | 경로 접두사: `/{tenant_id}/...` |
| Cache | 키 네임스페이스: `tenant:{id}:...` |
| Search | 모든 인덱스에 테넌트 필터 필수 |
| Background jobs | Job payload에 `tenant_id` 포함 |

### 테넌트 컨텍스트 흐름

```mermaid
sequenceDiagram
    participant Client
    participant API
    participant Auth
    participant DB

    Client->>API: Request + JWT
    API->>Auth: 토큰 검증
    Auth-->>API: user_id, tenant_id, roles
    API->>DB: Query WHERE tenant_id = ?
    DB-->>API: 범위 제한된 결과
    API-->>Client: Response
```

## 3. 테넌트 라이프사이클

| 상태 | 설명 | 접근 |
|-------|-------------|--------|
| `trial` | 14일 Church trial 또는 Individual trial | 전체 tier 기능 |
| `active` | 유료 구독 | 요금제별 |
| `past_due` | 결제 실패 | 읽기 전용 + billing page |
| `suspended` | 관리자 조치 또는 장기 past_due | 로그인 + 내보내기만 |
| `cancelled` | 구독 종료 | 30일 내보내기 기간, 이후 보관 |
| `archived` | 정책에 따라 데이터 보존 | 접근 불가 |

## 4. 테넌트 내부 계층

```
Church (tenant)
├── Settings (name, logo, timezone, locale)
├── Subscription (plan, seats, modules)
├── Departments[]
│   ├── id, name, type (worship|cell|education|...)
│   └── leader_user_id
├── Members[] (congregation — may or may not have user accounts)
└── Users[] (login accounts)
    └── RoleAssignments[] (role + optional department scope)
```

### 부서 유형

| 유형 | Code | 비고 |
|------|------|-------|
| Worship | `worship` | Setlists, team roster |
| Cell Group | `cell` | Small groups |
| Education | `education` | Classes, teachers |
| Newcomer | `newcomer` | Visitor pipeline |
| Executive | `executive` | Leadership comms |
| Finance | `finance` | Offerings, budgets |
| Events | `events` | Programs, RSVP |
| Prayer | `prayer` | Requests, teams |
| Media | `media` | Assets, run-of-show |

## 5. Individual vs Church 테넌트 형태

| 측면 | Individual Plan | Church Plan |
|--------|-----------------|-------------|
| Org tree | Flat (1 module) | Full department tree |
| RBAC | Owner + Collaborator | Full role matrix |
| Member directory | Optional mini roster | Full congregation CRM |
| Billing entity | User | Church legal entity |
| Audit log | Basic | Full + export |
| Custom domains | No | Church Pro |
| Seat model | Module-based cap | Per-seat church-wide |

## 6. 데이터 거주 및 규정 준수

- 주요 리전: 한국 고객용 **ap-northeast-2 (Seoul)**
- PII 필드는 애플리케이션 수준 암호화 (phone, address)
- 테넌트 내보내기: 취소 시 JSON + CSV 번들
- ORM 레이어 전역 가드로 테넌트 간 쿼리 금지

## 7. 확장성 고려사항

| 규모 | 접근 방식 |
|-------|----------|
| 0–500 tenants | Single PostgreSQL, shared Redis |
| 500–5000 | Read replicas, connection pooling (PgBouncer) |
| 5000+ | 리전 또는 규모 tier별 테넌트 샤딩 검토 |

## 8. 업그레이드 경로: Individual → Church

1. 사용자가 billing settings에서 업그레이드 시작
2. 시스템이 전체 tenant structure 생성, workspace 데이터 마이그레이션
3. 사용자가 Church Admin이 됨; collaborators가 역할에 매핑
4. 일할 계산(prorated) billing 적용

## 관련 문서

- [결제 모델](./05_BILLING_MODEL.md)
- [데이터베이스 설계](./07_DATABASE_DESIGN.md)
- [권한 매트릭스](./06_PERMISSION_MATRIX.md)
