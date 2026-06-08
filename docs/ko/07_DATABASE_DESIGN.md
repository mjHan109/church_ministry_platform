# 데이터베이스 설계 및 ERD

## 1. 설계 원칙

- **Shared schema, tenant isolation** — 모든 테넌트 소유 테이블에 `tenant_id`
- **UUID primary keys** — 분산 환경 안전성
- **Soft delete** — members 및 사용자 대면 엔티티에 `deleted_at`
- **Audit trail** — 민감 테이블은 `audit_logs`로 추적
- **Timestamps** — 모든 테이블에 `created_at`, `updated_at`

## 2. 엔티티 관계 다이어그램

```mermaid
erDiagram
    TENANTS ||--o{ DEPARTMENTS : has
    TENANTS ||--o{ USERS : has
    TENANTS ||--o{ MEMBERS : has
    TENANTS ||--|| SUBSCRIPTIONS : has
    TENANTS ||--o{ AUDIT_LOGS : has

    USERS ||--o{ ROLE_ASSIGNMENTS : has
    ROLES ||--o{ ROLE_ASSIGNMENTS : defines
    DEPARTMENTS ||--o{ ROLE_ASSIGNMENTS : scopes

    MEMBERS ||--o{ ATTENDANCE_RECORDS : has
    DEPARTMENTS ||--o{ ATTENDANCE_RECORDS : context

    DEPARTMENTS ||--o{ WORSHIP_SETLISTS : owns
    WORSHIP_SETLISTS ||--o{ SETLIST_ITEMS : contains
    SONGS ||--o{ SETLIST_ITEMS : referenced

    DEPARTMENTS ||--o{ CELL_GROUPS : owns
    CELL_GROUPS ||--o{ CELL_MEETINGS : has
    CELL_MEETINGS ||--o{ ATTENDANCE_RECORDS : logs

    DEPARTMENTS ||--o{ VISITORS : owns
    VISITORS ||--o{ FOLLOW_UP_TASKS : has

    DEPARTMENTS ||--o{ CLASSES : owns
    CLASSES ||--o{ CLASS_SESSIONS : has

    DEPARTMENTS ||--o{ OFFERINGS : owns
    DEPARTMENTS ||--o{ BUDGETS : owns

    DEPARTMENTS ||--o{ EVENTS : owns
    EVENTS ||--o{ EVENT_RSVPS : has

    DEPARTMENTS ||--o{ PRAYER_REQUESTS : owns

    USERS ||--o{ HANDOVERS : initiates
    USERS ||--o{ HANDOVERS : receives
    HANDOVERS ||--o{ HANDOVER_ITEMS : contains

    TENANTS {
        uuid id PK
        string name
        string slug
        string timezone
        string locale
        enum status
        timestamp created_at
    }

    SUBSCRIPTIONS {
        uuid id PK
        uuid tenant_id FK
        enum plan_type
        enum status
        int seat_count
        jsonb enabled_modules
        string stripe_subscription_id
        timestamp current_period_end
    }

    USERS {
        uuid id PK
        uuid tenant_id FK
        string email
        string password_hash
        string display_name
        enum status
        timestamp last_login_at
    }

    ROLES {
        uuid id PK
        string code
        string name
    }

    ROLE_ASSIGNMENTS {
        uuid id PK
        uuid user_id FK
        uuid role_id FK
        uuid department_id FK
        timestamp assigned_at
    }

    MEMBERS {
        uuid id PK
        uuid tenant_id FK
        string name
        string phone_encrypted
        date birth_date
        enum gender
        uuid cell_group_id FK
        timestamp deleted_at
    }

    DEPARTMENTS {
        uuid id PK
        uuid tenant_id FK
        enum type
        string name
        uuid leader_user_id FK
    }

    ATTENDANCE_RECORDS {
        uuid id PK
        uuid tenant_id FK
        uuid member_id FK
        uuid department_id FK
        enum type
        date attended_on
        uuid recorded_by FK
    }

    SONGS {
        uuid id PK
        uuid tenant_id FK
        string title
        string artist
        string key
        jsonb chords
    }

    WORSHIP_SETLISTS {
        uuid id PK
        uuid tenant_id FK
        uuid department_id FK
        date service_date
        enum status
    }

    SETLIST_ITEMS {
        uuid id PK
        uuid setlist_id FK
        uuid song_id FK
        int order_index
    }

    CELL_GROUPS {
        uuid id PK
        uuid tenant_id FK
        uuid department_id FK
        string name
        uuid leader_member_id FK
    }

    CELL_MEETINGS {
        uuid id PK
        uuid cell_group_id FK
        date meeting_date
        text notes
    }

    VISITORS {
        uuid id PK
        uuid tenant_id FK
        uuid department_id FK
        string name
        date visited_on
        enum pipeline_stage
        uuid assigned_to FK
    }

    FOLLOW_UP_TASKS {
        uuid id PK
        uuid visitor_id FK
        uuid assignee_id FK
        enum status
        date due_date
    }

    OFFERINGS {
        uuid id PK
        uuid tenant_id FK
        uuid department_id FK
        decimal amount
        enum category
        date received_on
    }

    BUDGETS {
        uuid id PK
        uuid tenant_id FK
        uuid department_id FK
        string category
        decimal allocated
        decimal spent
        int fiscal_year
    }

    EVENTS {
        uuid id PK
        uuid tenant_id FK
        uuid department_id FK
        string title
        timestamp starts_at
        timestamp ends_at
    }

    PRAYER_REQUESTS {
        uuid id PK
        uuid tenant_id FK
        uuid department_id FK
        text content_encrypted
        enum visibility
        enum status
    }

    HANDOVERS {
        uuid id PK
        uuid tenant_id FK
        uuid from_user_id FK
        uuid to_user_id FK
        uuid department_id FK
        enum status
        timestamp completed_at
    }

    AUDIT_LOGS {
        uuid id PK
        uuid tenant_id FK
        uuid actor_id FK
        string action
        string resource_type
        uuid resource_id
        jsonb metadata
        timestamp created_at
    }
```

## 3. 핵심 테이블 (DDL 요약)

### tenants

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| name | VARCHAR(200) | Church name |
| slug | VARCHAR(100) UNIQUE | URL identifier |
| timezone | VARCHAR(50) | Default Asia/Seoul |
| locale | VARCHAR(10) | ko-KR default |
| status | ENUM | active, suspended, archived |
| plan_type | ENUM | individual, church |

### subscriptions

| Column | Type | Notes |
|--------|------|-------|
| tenant_id | UUID FK UNIQUE | |
| plan_tier | ENUM | individual_free, individual_pro, church_standard, church_pro |
| stripe_customer_id | VARCHAR | |
| stripe_subscription_id | VARCHAR | |
| seat_count | INT | Church plans |
| ai_credits_remaining | INT | Reset monthly |
| enabled_modules | JSONB | Module flags |

### Indexes (Critical)

```sql
CREATE INDEX idx_members_tenant ON members(tenant_id) WHERE deleted_at IS NULL;
CREATE INDEX idx_attendance_tenant_date ON attendance_records(tenant_id, attended_on);
CREATE INDEX idx_users_tenant_email ON users(tenant_id, email);
CREATE INDEX idx_audit_tenant_created ON audit_logs(tenant_id, created_at DESC);
CREATE INDEX idx_visitors_tenant_stage ON visitors(tenant_id, pipeline_stage);
```

## 4. Row-Level Security (V1)

```sql
ALTER TABLE members ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON members
  USING (tenant_id = current_setting('app.tenant_id')::uuid);
```

JWT 검증 후 요청마다 애플리케이션이 `app.tenant_id` 설정.

## 5. 마이그레이션 전략

| Version | Contents |
|---------|----------|
| v0.1 | tenants, users, roles, role_assignments, departments |
| v0.2 | members, attendance_records |
| v0.3 | worship (songs, setlists) |
| v0.4 | cell_groups, cell_meetings |
| v0.5 | visitors, follow_up_tasks |
| v1.0 | education, finance, events, prayer |
| v1.1 | handovers, audit_logs expansion |
| v2.0 | media_assets, analytics_snapshots |

## 6. 데이터 보존

| Data | Retention |
|------|-----------|
| Audit logs | 2 years (plan-dependent) |
| Cancelled tenant data | 90 days archive, then purge |
| AI prompt logs | 30 days (no PII in prompts) |
| Backups | 30-day rolling |

## 관련 문서

- [테넌트 구조](./04_TENANT_STRUCTURE.md)
- [권한 매트릭스](./06_PERMISSION_MATRIX.md)
