# Database Design & ERD

## 1. Design Principles

- **Shared schema, tenant isolation** via `tenant_id` on all tenant-owned tables
- **UUID primary keys** for distributed safety
- **Soft delete** on members and user-facing entities (`deleted_at`)
- **Audit trail** on sensitive tables via `audit_logs`
- **Timestamps** `created_at`, `updated_at` on all tables

## 2. Entity Relationship Diagram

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

## 3. Core Tables (DDL Summary)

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

Application sets `app.tenant_id` per request after JWT validation.

## 5. Migration Strategy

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

## 6. Data Retention

| Data | Retention |
|------|-----------|
| Audit logs | 2 years (plan-dependent) |
| Cancelled tenant data | 90 days archive, then purge |
| AI prompt logs | 30 days (no PII in prompts) |
| Backups | 30-day rolling |

## Related Documents

- [Tenant Structure](./04_TENANT_STRUCTURE.md)
- [Permission Matrix](./06_PERMISSION_MATRIX.md)
