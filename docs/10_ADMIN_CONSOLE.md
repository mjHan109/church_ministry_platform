# Admin Console — Screen Specifications

## 1. Console Types

| Console | Users | URL Prefix |
|---------|-------|------------|
| **Church Admin Console** | Church Admin, Ministry Admin | `/admin` |
| **Platform Admin Console** | CMOS internal ops | `/platform-admin` |

This document covers both.

---

## 2. Church Admin Console

### 2.1 Dashboard (`/admin`)

| Widget | Data |
|--------|------|
| Active members | Count + 30-day trend |
| Attendance summary | Service + cell weekly |
| Open tasks | Newcomer + handover |
| Module status | Enabled/disabled per dept |
| AI credits | Remaining / total |
| Subscription | Plan, renewal date |

**Permissions:** `church_admin`, read-only slices for `ministry_admin`

---

### 2.2 Organization Settings (`/admin/organization`)

| Section | Fields | Actions |
|---------|--------|---------|
| Church profile | Name, logo, timezone, locale | Save |
| Departments | List, add, edit, assign leader | CRUD |
| Modules | Toggle per department | Enable/disable |

---

### 2.3 User Management (`/admin/users`)

| Column | Notes |
|--------|-------|
| Name, Email | |
| Roles | Multi-role badges |
| Departments | Scoped assignments |
| Status | active, invited, suspended |
| Last login | |

**Actions:** Invite, edit roles, suspend, remove (soft)

**Invite flow modal:**
1. Email input
2. Role multi-select
3. Department scope
4. Seat availability check

---

### 2.4 Billing (`/admin/billing`)

| Section | Content |
|---------|---------|
| Current plan | Tier, price, renewal |
| Seat usage | Used / purchased |
| Payment method | Card on file (Stripe portal link) |
| Invoices | Download PDF list |
| Upgrade/downgrade | Plan comparison table |

**States:** trial banner, past_due warning, upgrade CTA

---

### 2.5 Audit Log (`/admin/audit`)

| Column | Description |
|--------|-------------|
| Timestamp | |
| Actor | User name |
| Action | create, update, delete, export |
| Resource | Type + ID link |
| IP | Optional Church Pro |

**Filters:** date range, actor, action, resource type  
**Export:** CSV (Church Standard+)

---

### 2.6 Import / Export (`/admin/data`)

| Feature | Plan |
|---------|------|
| Member CSV import | Church Standard+ |
| Attendance export | All church plans |
| Full tenant export | Cancelled or on-request (Pro) |

Import wizard: upload → map columns → validate → commit

---

### 2.7 AI Settings (`/admin/ai`)

| Setting | Description |
|---------|-------------|
| Enable AI | Master toggle |
| Per-role access | Which roles can use AI |
| Credit usage chart | Monthly consumption |
| Purchase credits | Link to add-on checkout |

---

## 3. Platform Admin Console (Internal)

### 3.1 Tenant List (`/platform-admin/tenants`)

| Column | Actions |
|--------|---------|
| Church name, slug, plan, status, MRR | View, suspend, impersonate* |

\* Impersonation: read-only, audit logged, support tickets only

### 3.2 Tenant Detail (`/platform-admin/tenants/:id`)

Tabs: Overview, Users, Billing, Audit, Support Notes

### 3.3 Billing Ops (`/platform-admin/billing`)

- Failed payments queue
- Manual invoice creation
- Refund processing

### 3.4 System Health (`/platform-admin/health`)

- API latency, error rates
- Queue depth
- LLM provider status

### 3.5 Feature Flags (`/platform-admin/flags`)

- Per-tenant or global toggles
- Rollout percentage

---

## 4. UI Components (Shared)

| Component | Usage |
|-----------|-------|
| DataTable | Users, audit, tenants |
| RoleBadge | Permission display |
| PlanCard | Billing upgrade |
| StatCard | Dashboard metrics |
| ConfirmModal | Destructive actions |
| Toast | Success/error feedback |

## 5. Responsive Behavior

| Breakpoint | Layout |
|------------|--------|
| Mobile (<768px) | Single column; hamburger nav |
| Tablet | Collapsible sidebar |
| Desktop | Fixed sidebar + content |

Mobile priority pages: Dashboard, Users (read), Billing (read)

## 6. Accessibility

- Keyboard navigation for all admin actions
- ARIA labels on role badges and status indicators
- Color contrast AA minimum

## Related Documents

- [Permission Matrix](./06_PERMISSION_MATRIX.md)
- [Billing Model](./05_BILLING_MODEL.md)
