# Competitive Analysis

## 1. Market Landscape (Korea + Global Reference)

Church management software splits into: **full ChMS/ERP**, **communication/planning tools**, and **niche ministry modules**. CMOS positions as a **ministry operating system** — deeper than planning apps, lighter and AI-native vs legacy ERP.

## 2. Competitor Profiles

### 2.1 ChurchPlus (처치플러스)

| Dimension | Assessment |
|-----------|------------|
| **Type** | Korean church management / attendance / communication |
| **Strengths** | Local market fit, attendance focus, church-wide adoption in Korea |
| **Weaknesses** | Legacy UX, limited AI, weak ministry-module depth, handover gaps |
| **Pricing** | Church-size tiered (typically mid-range) |
| **Target overlap** | Church Admin, attendance, basic member CRM |

**CMOS differentiation:**
- Modern mobile-first UX
- Role-specific ministry modules (worship, cell, newcomer pipelines)
- AI-assisted reports and handover
- Transparent Individual plan for volunteer leaders

---

### 2.2 Church ERP (교회ERP / various vendors)

| Dimension | Assessment |
|-----------|------------|
| **Type** | Full back-office: accounting, HR, assets, membership |
| **Strengths** | Comprehensive finance, denomination reporting, deep customization |
| **Weaknesses** | High cost, long implementation, poor volunteer leader UX, overkill for small churches |
| **Pricing** | High upfront + maintenance |
| **Target overlap** | Finance Manager, Church Admin (large churches) |

**CMOS differentiation:**
- SaaS subscription vs on-prem ERP
- Ministry leader workflows first (not accounting-first)
- Faster onboarding (<1 day vs months)
- Optional finance module without full GL complexity

**Strategy:** Partner or integrate for GL export rather than compete on full ERP in V2+

---

### 2.3 Flow (플로우 / worship & planning tools)

| Dimension | Assessment |
|-----------|------------|
| **Type** | Worship planning, chord charts, team scheduling |
| **Strengths** | Best-in-class worship UX, song libraries, CCLI integration (global) |
| **Weaknesses** | Single-module focus, not church-wide OS, limited Korean localization |
| **Pricing** | Per-team or subscription |
| **Target overlap** | Worship Leader, Media Team |

**CMOS differentiation:**
- Worship as one module within unified platform
- Cell groups, newcomers, handover on same tenant
- Korean-first with localized support

**Strategy:** MVP worship module must match 80% of Flow core; avoid CCLI dependency in MVP (tenant-owned song library)

---

### 2.4 Planning Center (Global reference)

| Dimension | Assessment |
|-----------|------------|
| **Type** | Modular ChMS (Services, Groups, Registrations, Giving) |
| **Strengths** | Mature ecosystem, integrations, brand trust |
| **Weaknesses** | US-centric, expensive at scale, not optimized for Korean church culture |
| **Target overlap** | Full church platform |

**CMOS differentiation:** Korean market localization, newcomer culture workflows, pricing for KR church economics

---

### 2.5 Breeze ChMS / Elvanto (Global SMB)

| Dimension | Assessment |
|-----------|------------|
| **Type** | Simple cloud ChMS for small churches |
| **Strengths** | Easy setup, affordable |
| **Weaknesses** | Limited ministry depth, no AI |
| **Target overlap** | Small church Church Admin |

**CMOS differentiation:** AI + handover + ministry modules at similar entry price via Individual plan funnel

---

### 2.6 KakaoTalk + Spreadsheets (Status Quo)

| Dimension | Assessment |
|-----------|------------|
| **Type** | Informal default for most Korean churches |
| **Strengths** | Free, familiar, zero onboarding |
| **Weaknesses** | No audit, knowledge loss, no RBAC, data silos |
| **CMOS strategy** | Individual Free tier + 10-minute setup + immediate value (attendance, setlist)

---

## 3. Feature Comparison Matrix

| Feature | CMOS | ChurchPlus | Church ERP | Flow | Planning Center |
|---------|:----:|:----------:|:----------:|:----:|:---------------:|
| Multi-ministry modules | ✓ | ○ | ✓ | — | ✓ |
| Mobile-first | ✓ | ○ | — | ✓ | ○ |
| Korean localization | ✓ | ✓ | ✓ | — | — |
| RBAC by ministry role | ✓ | ○ | ✓ | ○ | ✓ |
| AI assistance | ✓ | — | — | — | ○ |
| Handover system | ✓ | — | — | — | — |
| Individual/solo plan | ✓ | — | — | ✓ | — |
| Full accounting GL | — | ○ | ✓ | — | ○ |
| Worship planning depth | ○ | ○ | — | ✓ | ✓ |
| Self-serve signup | ✓ | — | — | ✓ | ○ |
| Audit logging | ✓ | ○ | ✓ | — | ○ |
| Pricing transparency | ✓ | ○ | — | ✓ | ○ |

Legend: ✓ strong, ○ partial, — weak/none

## 4. Positioning Map

```
                    High ministry depth
                           │
         Church ERP ●      │      ● CMOS (target)
                           │
    ───────────────────────┼───────────────────────
    Low UX/modernity       │       High UX/modernity
                           │
         ChurchPlus ●      │  ● Flow
                           │
              Spreadsheets ● │
                           │
                    Low ministry depth
```

## 5. Go-To-Market Implications

| Segment | Primary competitor | CMOS wedge |
|---------|-------------------|------------|
| Solo worship/cell leader | Flow, spreadsheets | Individual Pro, Korean UX |
| Small church (<200) | ChurchPlus, Breeze | Church Standard, fast setup |
| Mid church (200–800) | ChurchPlus, PCO | Modules + AI + handover |
| Large / denominational | Church ERP | Not primary Y1; integrate export |

## 6. Competitive Risks & Responses

| Risk | Response |
|------|----------|
| ChurchPlus adds AI | Ship handover + newcomer AI first; deepen module UX |
| Flow enters Korea | Emphasize platform breadth; worship "good enough" |
| ERP vendor SaaS pivot | Stay lightweight; finance export not replacement |
| Price war | Individual funnel + annual lock-in + module stickiness |

## 7. Win/Loss Criteria (Track in CRM)

**Win reasons:** UX, AI reports, handover, pricing, Korean support  
**Loss reasons:** Existing ERP sunk cost, finance requirements, denomination mandate

## Related Documents

- [Vision](./01_VISION.md)
- [Billing Model](./05_BILLING_MODEL.md)
- [Profitability Analysis](./11_PROFITABILITY_ANALYSIS.md)
