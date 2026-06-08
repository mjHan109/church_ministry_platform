# Billing & Payment Model

## 1. Plan Overview

| Plan | Type | Target | Billing |
|------|------|--------|---------|
| **Individual Free** | Individual | Trial / hobby leader | ₩0 |
| **Individual Pro** | Individual | Active solo leader | Monthly / Annual |
| **Church Standard** | Church | Small–mid church | Per seat / month |
| **Church Pro** | Church | Large church, multi-site ready | Per seat / month |

Legacy reference names in early docs: Free, Leader → mapped to Individual tiers; Church Standard, Church Pro unchanged.

## 2. Individual Plan vs Church Plan

### Feature Comparison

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

\* Church Pro: fair-use unlimited; list price includes 100 seats, overage billed.

### Module Selection (Individual)

Individual subscribers pick **one primary module** at signup:

- Worship Leader Pack
- Cell Group Leader Pack
- Newcomer Manager Pack

Switching module: once per billing cycle; data in old module read-only for 90 days.

### Church Plan Modules

All modules included. Church Admin enables/disables per department without extra charge.

## 3. Pricing (Reference — adjust before launch)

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

## 4. Payment Flow

```mermaid
sequenceDiagram
    participant Admin
    participant App
    participant Stripe
    participant Webhook

    Admin->>App: Select plan
    App->>Stripe: Create Checkout Session
    Stripe-->>Admin: Payment UI
    Admin->>Stripe: Pay
    Stripe->>Webhook: checkout.session.completed
    Webhook->>App: Activate subscription
    App-->>Admin: Plan active
```

### Payment Provider

- **Primary:** Stripe (Cards, KakaoPay via Stripe where available)
- **Invoicing:** Church Pro — manual invoice option for annual contracts

### Subscription States

| Stripe Status | App Status | User Experience |
|---------------|------------|-----------------|
| trialing | trial | Full access |
| active | active | Full access |
| past_due | past_due | Banner + read-only after 7 days |
| canceled | cancelled | Export window |

## 5. Seat Management (Church)

- **Seat** = one User with any assigned role
- Members without login do not consume seats
- Church Admin invites users; seat count checked on invite
- Downgrade blocked if active users > new seat limit

## 6. Metering & Limits

| Resource | Enforcement |
|----------|-------------|
| AI credits | Soft cap → hard stop; add-on purchase |
| Member records | Hard cap per plan; upgrade prompt |
| Storage (media) | 5GB Standard / 50GB Pro |
| API rate | 100 req/min Standard / 500 Pro |

## 7. Refund & Cancellation Policy

- Monthly: cancel anytime, access until period end
- Annual: pro-rata refund within 14 days; thereafter no refund
- Church annual contracts: custom terms in MSA

## 8. Revenue Recognition

- SaaS subscriptions: ratably over subscription period
- Add-ons: recognized at point of delivery
- Migration services: recognized on completion

## Related Documents

- [Profitability Analysis](./11_PROFITABILITY_ANALYSIS.md)
- [Admin Console — Billing](./10_ADMIN_CONSOLE.md)
- [Roadmap](./03_ROADMAP.md)
