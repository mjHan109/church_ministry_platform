# Product Roadmap: MVP → V1 → V2

## Timeline Overview

```mermaid
gantt
    title CMOS Release Phases
    dateFormat YYYY-MM
    section MVP
    Core Platform & Auth     :2025-07, 3M
    Worship + Cell + Newcomer :2025-08, 2M
    Individual Plan Launch   :2025-10, 1M
    section V1
    Education + Executive    :2025-11, 2M
    Finance + Events + Prayer:2026-01, 2M
    Handover + AI (Basic)    :2026-02, 2M
    Church Plan GA           :2026-04, 1M
    section V2
    Media + Analytics        :2026-05, 3M
    AI (Full) + Integrations :2026-07, 3M
    Enterprise Features      :2026-10, 2M
```

---

## MVP (Months 1–4)

**Goal:** Validate core workflow with early-adopter churches and individual worship/cell leaders.

### Deliverables

| Area | Scope |
|------|-------|
| Platform | Multi-tenant auth, RBAC skeleton, audit log base |
| Membership | Member CRUD, basic attendance (service + cell) |
| Worship | Setlists, song library, rehearsal schedule |
| Cell Groups | Group roster, meeting log, attendance |
| Newcomers | Visitor log, follow-up tasks, simple pipeline |
| Billing | Individual plan (Worship OR Cell OR Newcomer module) |
| Admin | Tenant settings, user invite, role assignment |

### Exit Criteria

- 5 pilot churches onboarded
- 30 Individual plan trials
- Zero cross-tenant data incidents
- Core APIs documented in OpenAPI

### Deferred

- Finance, events, prayer, media, executive dashboards
- AI features
- Handover automation

---

## V1 (Months 5–10)

**Goal:** Full Church Plan GA with department expansion and operational maturity.

### Deliverables

| Area | Scope |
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

### Exit Criteria

- 50 paying Church plan tenants
- Handover used in ≥30% of role changes
- AI usage capped and metered per plan
- 99.5% uptime over 90 days

---

## V2 (Months 11–16)

**Goal:** Differentiation via AI, analytics, media ops, and integrations.

### Deliverables

| Area | Scope |
|------|-------|
| Media | Asset library, service run-of-show, team scheduling |
| Analytics | Cross-ministry dashboards, retention, newcomer funnel |
| AI (Full) | Sermon-based worship suggestions, discussion guides, predictive newcomer follow-up |
| Integrations | Calendar (Google), messaging webhooks, optional ChMS import |
| Enterprise | SSO (SAML), custom SLA, dedicated support |
| Mobile | PWA offline for attendance capture |

### Exit Criteria

- ARR target per [Profitability Analysis](./11_PROFITABILITY_ANALYSIS.md)
- NPS ≥40 among Church Admins
- 3+ integration partners live

---

## Feature Matrix by Phase

| Feature | MVP | V1 | V2 |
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

## Engineering Milestones

| Milestone | Phase | Notes |
|-----------|-------|-------|
| Schema v1 frozen | MVP | See [Database Design](./07_DATABASE_DESIGN.md) |
| OpenAPI v1 | MVP | All MVP endpoints |
| E2E test suite | V1 | Critical paths per role |
| Performance baseline | V1 | Load test 100 tenants |
| AI guardrails + metering | V1 | Token budgets per plan |
| Federation-ready schema | V2 | Optional parent org (denomination) |

## Related Documents

- [Billing Model](./05_BILLING_MODEL.md)
- [Competitive Analysis](./12_COMPETITIVE_ANALYSIS.md)
- [Profitability Analysis](./11_PROFITABILITY_ANALYSIS.md)
