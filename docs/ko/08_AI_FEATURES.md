# AI 기능 — 제품 요구사항

## 1. 비전

CMOS의 AI는 **사역 보조 도구**이며, 목회적 판단을 대체하지 않는다. 모든 출력은 사람 검토가 필요한 초안이다. 기능은 요금제 tier로 제한되고 credits로 미터링된다.

## 2. 원칙

| Principle | Implementation |
|-----------|----------------|
| Human in the loop | 모든 AI 출력에 "Draft" 라벨; 명시적 publish action |
| Privacy | 프롬프트에 member PII 없음; LLM 호출 전 익명화 |
| Tenant isolation | 프롬프트 컨텍스트는 tenant_id만 범위 |
| Auditability | prompt type, token count, actor 로깅; raw PII 없음 |
| Cost control | 요금제별 credit 미터링; 0에서 hard stop |

## 3. 기능 카탈로그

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
- 15초 이내 300–800단어 초안 생성
- 톤 선택( formal / conversational )으로 재생성 가능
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

## 4. Credit 모델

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

## 5. 아키텍처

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

## 6. UI/UX 요구사항

- Loading state with estimated time
- Side-by-side: AI draft vs editable textarea
- "Regenerate" consumes additional credits (confirm modal)
- Credit balance visible in header for admins
- Korean default; English toggle in V1

## 7. 안전 및 검열

- Block generation containing stored member names (post-sanitize check)
- Flag outputs with theological sensitivity disclaimer
- Rate limit: 10 requests/min/user
- Admin can disable AI per tenant (Church Admin setting)

## 8. 지표

| Metric | Target |
|--------|--------|
| Draft acceptance rate (edited & saved) | >60% |
| Time saved (self-reported survey) | >30 min/month/leader |
| Credit utilization | 40–70% of allocation |
| Error rate | <2% |

## 9. 범위 외

- Automated sermon transcription (V3+)
- AI chatbot for congregation-facing Q&A
- Autonomous sending of messages to members

## 관련 문서

- [결제 모델](./05_BILLING_MODEL.md)
- [인수인계 시스템](./09_HANDOVER_SYSTEM.md)
- [로드맵](./03_ROADMAP.md)
