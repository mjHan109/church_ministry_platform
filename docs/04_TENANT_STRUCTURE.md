# SaaS Multi-Tenant Design

## 1. Tenant Model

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

**Individual Plan exception:** User operates a **personal workspace** that behaves like a single-department tenant with simplified RBAC (Owner + Collaborators). No full church org tree unless upgraded to Church Plan.

## 2. Isolation Strategy

| Layer | Strategy |
|-------|----------|
| Database | Shared schema, `tenant_id` on every row (Row-Level Security optional in V1) |
| Application | Middleware injects `tenant_id` from JWT; all queries scoped |
| Storage | Prefix paths: `/{tenant_id}/...` |
| Cache | Keys namespaced: `tenant:{id}:...` |
| Search | Tenant filter mandatory on all indexes |
| Background jobs | Job payload includes `tenant_id` |

### Tenant Context Flow

```mermaid
sequenceDiagram
    participant Client
    participant API
    participant Auth
    participant DB

    Client->>API: Request + JWT
    API->>Auth: Validate token
    Auth-->>API: user_id, tenant_id, roles
    API->>DB: Query WHERE tenant_id = ?
    DB-->>API: Scoped results
    API-->>Client: Response
```

## 3. Tenant Lifecycle

| State | Description | Access |
|-------|-------------|--------|
| `trial` | 14-day Church trial or Individual trial | Full tier features |
| `active` | Paid subscription | Per plan |
| `past_due` | Payment failed | Read-only + billing page |
| `suspended` | Admin action or prolonged past_due | Login + export only |
| `cancelled` | Subscription ended | 30-day export window, then archive |
| `archived` | Data retained per policy | No access |

## 4. Hierarchy Within Tenant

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

### Department Types

| Type | Code | Notes |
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

## 5. Individual vs Church Tenant Shape

| Aspect | Individual Plan | Church Plan |
|--------|-----------------|-------------|
| Org tree | Flat (1 module) | Full department tree |
| RBAC | Owner + Collaborator | Full role matrix |
| Member directory | Optional mini roster | Full congregation CRM |
| Billing entity | User | Church legal entity |
| Audit log | Basic | Full + export |
| Custom domains | No | Church Pro |
| Seat model | Module-based cap | Per-seat church-wide |

## 6. Data Residency & Compliance

- Primary region: **ap-northeast-2 (Seoul)** for Korean customers
- PII fields encrypted at application level (phone, address)
- Tenant export: JSON + CSV bundle on cancellation
- Cross-tenant queries forbidden at ORM layer via global guard

## 7. Scalability Considerations

| Scale | Approach |
|-------|----------|
| 0–500 tenants | Single PostgreSQL, shared Redis |
| 500–5000 | Read replicas, connection pooling (PgBouncer) |
| 5000+ | Consider tenant sharding by region or size tier |

## 8. Upgrade Path: Individual → Church

1. User initiates upgrade from billing settings
2. System creates full tenant structure, migrates workspace data
3. User becomes Church Admin; collaborators mapped to roles
4. Prorated billing applied

## Related Documents

- [Billing Model](./05_BILLING_MODEL.md)
- [Database Design](./07_DATABASE_DESIGN.md)
- [Permission Matrix](./06_PERMISSION_MATRIX.md)
