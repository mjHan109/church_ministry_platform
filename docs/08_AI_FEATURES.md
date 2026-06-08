# AI Features — Product Requirements

## 1. Vision

AI in CMOS is a **ministry assistant**, not a replacement for pastoral judgment. All outputs are drafts requiring human review. Features are gated by plan tier and metered by credits.

## 2. Principles

| Principle | Implementation |
|-----------|----------------|
| Human in the loop | All AI output labeled "Draft"; explicit publish action |
| Privacy | No member PII in prompts; anonymize before LLM call |
| Tenant isolation | Prompt context scoped to tenant_id only |
| Auditability | Log prompt type, token count, actor; not raw PII |
| Cost control | Credit metering per plan; hard stop at zero |

## 3. Feature Catalog

### 3.1 Report Draft Generator (V1)

**User:** Executive, Ministry Admin, Cell Leader  
**Plan:** Individual Pro+, Church Standard+

| Input | Output |
|-------|--------|
| Bullet notes, attendance stats, period range | Formatted ministry report (Korean/English) |

**Screens:**
- `/ai/report-draft` — form + preview + edit + export PDF

**API:** `POST /api/v1/ai/report-draft`

**Acceptance Criteria:**
- Generates 300–800 word draft in <15s
- User can regenerate with tone selector (formal / conversational)
- Credits: 5 per generation

---

### 3.2 Meeting Summary (V1)

**User:** Cell Leader, Teacher  
**Plan:** Individual Pro+, Church Standard+

| Input | Output |
|-------|--------|
| Meeting notes (text or voice transcript) | Summary, action items, prayer points |

**Screens:**
- Cell meeting detail → "AI Summary" button
- `/ai/meeting-summary`

**API:** `POST /api/v1/ai/meeting-summary`

**Credits:** 3 per summary

---

### 3.3 Newcomer Follow-Up Suggestions (V1)

**User:** New Family Manager  
**Plan:** Church Standard+

| Input | Output |
|-------|--------|
| Visitor profile (stage, visit count, notes) | Suggested next steps, message template |

**Privacy:** Name replaced with "방문자" in prompt; stage and dates only

**API:** `POST /api/v1/ai/newcomer-suggest`

**Credits:** 2 per suggestion

---

### 3.4 Sermon-Based Worship Suggestions (V2)

**User:** Worship Leader  
**Plan:** Church Pro

| Input | Output |
|-------|--------|
| Sermon theme/scripture/tags | Song suggestions from tenant library + rationale |

**Constraints:**
- Only suggest songs already in tenant `songs` table OR generic hymns from licensed catalog
- No auto-add to setlist without approval

**API:** `POST /api/v1/ai/worship-suggest`

**Credits:** 10 per session

---

### 3.5 Discussion Guide Generator (V2)

**User:** Cell Leader, Teacher  
**Plan:** Church Standard+

| Input | Output |
|-------|--------|
| Scripture passage or sermon summary | Cell group discussion questions (5–7) |

**API:** `POST /api/v1/ai/discussion-guide`

**Credits:** 5 per guide

---

### 3.6 Handover Brief (V1)

**User:** Outgoing leader  
**Plan:** Church Standard+

| Input | Output |
|-------|--------|
| Open tasks, recent activity, pending approvals | Handover document draft attached to handover record |

**API:** `POST /api/v1/ai/handover-brief`

**Credits:** 8 per brief

---

## 4. Credit Model

| Plan | Monthly Credits | Overage |
|------|-----------------|---------|
| Individual Pro | 50 | Purchase pack |
| Church Standard | 200 | Purchase pack |
| Church Pro | 1,000 | Purchase pack |

| Feature | Credits |
|---------|---------|
| Report draft | 5 |
| Meeting summary | 3 |
| Newcomer suggest | 2 |
| Discussion guide | 5 |
| Worship suggest | 10 |
| Handover brief | 8 |

## 5. Architecture

```mermaid
flowchart LR
    Client --> API
    API --> Guard[RBAC + Credit Check]
    Guard --> Sanitizer[PII Sanitizer]
    Sanitizer --> Queue[Job Queue]
    Queue --> LLM[LLM Provider]
    LLM --> API
    API --> Audit[Audit Log]
    API --> Client
```

### LLM Provider

- **Primary:** Anthropic Claude (via API)
- **Fallback:** OpenAI GPT-4o mini for non-critical drafts
- **Model selection:** Haiku for summaries; Sonnet for reports and worship

### Prompt Storage

- Store template ID + variables hash, not full prompt with PII
- Retention: 30 days for debugging

## 6. UI/UX Requirements

- Loading state with estimated time
- Side-by-side: AI draft vs editable textarea
- "Regenerate" consumes additional credits (confirm modal)
- Credit balance visible in header for admins
- Korean default; English toggle in V1

## 7. Safety & Moderation

- Block generation containing stored member names (post-sanitize check)
- Flag outputs with theological sensitivity disclaimer
- Rate limit: 10 requests/min/user
- Admin can disable AI per tenant (Church Admin setting)

## 8. Metrics

| Metric | Target |
|--------|--------|
| Draft acceptance rate (edited & saved) | >60% |
| Time saved (self-reported survey) | >30 min/month/leader |
| Credit utilization | 40–70% of allocation |
| Error rate | <2% |

## 9. Out of Scope

- Automated sermon transcription (V3+)
- AI chatbot for congregation-facing Q&A
- Autonomous sending of messages to members

## Related Documents

- [Billing Model](./05_BILLING_MODEL.md)
- [Handover System](./09_HANDOVER_SYSTEM.md)
- [Roadmap](./03_ROADMAP.md)
