# Product Requirements Document (PRD)

## 1. Overview

CMOS is a multi-tenant SaaS for church ministry operations. Two subscription models drive feature packaging:

| Model | Target | Scope |
|-------|--------|-------|
| **Individual Plan** | Solo ministry leader, small team | Single ministry module, limited seats |
| **Church Plan** | Full church organization | All modules, RBAC, billing, audit |

See [Billing Model](./05_BILLING_MODEL.md) for tier details.

## 2. Core Modules

| Module | Primary Roles | MVP | V1 | V2 |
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

Module specs: [features/](./features/)

## 3. Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| Performance | P95 API < 500ms; list pages < 2s on 3G |
| Availability | 99.5% uptime (Church Pro: 99.9%) |
| Security | JWT auth, tenant-scoped queries, encryption at rest |
| Compliance | PII minimization, consent for newcomer data, audit logs 2yr |
| Localization | Korean primary, English secondary (V1) |
| Accessibility | WCAG 2.1 AA for admin console (V1) |

## 4. User Journeys (Summary)

### Church Onboarding
1. Church Admin signs up → creates tenant (church)
2. Selects Church plan tier → payment
3. Invites leaders → assigns roles
4. Imports members (CSV) or manual entry
5. Enables modules per department

### Individual Leader Onboarding
1. Signs up → selects Individual plan + module (e.g., Worship)
2. Creates lightweight workspace (no full tenant RBAC tree)
3. Invites up to N collaborators

### Leadership Handover
1. Outgoing leader initiates handover checklist
2. Incoming leader accepts → inherits scoped access
3. Audit log records transfer; optional AI summary of pending items

## 5. Out of Scope (MVP)

- Live streaming integration
- Accounting ERP (full GL)
- Denomination-wide multi-church federation
- Native mobile apps (responsive web only in MVP)

## 6. Related Documents

- [Permission Matrix](./06_PERMISSION_MATRIX.md) — roles, screens, APIs
- [Tenant Structure](./04_TENANT_STRUCTURE.md)
- [Admin Console](./10_ADMIN_CONSOLE.md)
- [AI Features](./08_AI_FEATURES.md)
