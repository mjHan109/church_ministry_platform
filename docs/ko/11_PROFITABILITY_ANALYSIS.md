# 수익성 분석

## 1. 요약

CMOS는 **3년차 ₩500M ARR**을 목표로 한다. 고볼륨 Individual Pro 구독과 고ARPU Church plan의 하이브리드 모델. AI 미터링과 공유 인프라로 규모 시 **75%+** 총마진 목표.

## 2. 수익 모델 가정

### 가격 (참고)

| Plan | Monthly ARPU (KRW) |
|------|-------------------:|
| Individual Pro | 19,000 |
| Church Standard (avg 15 seats) | 148,500 |
| Church Pro (avg 40 seats) | 796,000 |
| AI add-on packs | 50,000 (episodic) |

### 고객 믹스 목표

| Year | Individual Pro | Church Standard | Church Pro | Total Paying |
|------|---------------:|----------------:|-----------:|-------------:|
| Y1 | 200 | 40 | 10 | 250 |
| Y2 | 600 | 120 | 35 | 755 |
| Y3 | 1,200 | 250 | 80 | 1,530 |

## 3. 수익 전망 (KRW)

| Year | Individual | Church Std | Church Pro | Add-ons | **Total ARR** |
|------|----------:|-----------:|-----------:|--------:|--------------:|
| Y1 | 45.6M | 71.3M | 95.5M | 10M | **222M** |
| Y2 | 136.8M | 213.8M | 334.3M | 40M | **725M** |
| Y3 | 273.6M | 445.5M | 764.2M | 80M | **1.56B** |

*Annual = monthly × 12; Church calculated on average seat counts*

## 4. 비용 구조

### 변동 비용 (유료 테넌트/월, 추정)

| Cost Item | Individual | Church Std | Church Pro |
|-----------|----------:|-----------:|-----------:|
| Infrastructure (DB, compute) | ₩1,500 | ₩8,000 | ₩25,000 |
| LLM / AI (avg usage) | ₩500 | ₩3,000 | ₩12,000 |
| Payment fees (3%) | ₩570 | ₩4,455 | ₩23,880 |
| Support allocation | ₩500 | ₩2,000 | ₩8,000 |
| **Total COGS** | **₩3,070** | **₩17,455** | **₩68,880** |

### 총마진 (Blended)

| Year | Revenue | COGS (35%) | **Gross Profit** | **Margin** |
|------|--------:|-----------:|-----------------:|-----------:|
| Y1 | 222M | 78M | 144M | 65% |
| Y2 | 725M | 217M | 508M | 70% |
| Y3 | 1.56B | 390M | 1.17B | 75% |

### 고정 비용 (월, 1년차)

| Item | KRW |
|------|----:|
| Engineering (4 FTE) | 40M |
| Product / Design (1 FTE) | 8M |
| G&A | 5M |
| Marketing | 10M |
| **Total Fixed** | **63M/mo → 756M/yr** |

## 5. 단위 경제

### Individual Pro

| Metric | Value |
|--------|------:|
| ARPU | ₩19,000/mo |
| COGS | ₩3,070/mo |
| Gross profit | ₩15,930/mo |
| CAC target | < ₩50,000 |
| Payback | ~3.1 months |
| LTV (18 mo avg life) | ₩286,740 |
| LTV:CAC | 5.7:1 ✓ |

### Church Standard (15 seats)

| Metric | Value |
|--------|------:|
| ARPU | ₩148,500/mo |
| COGS | ₩17,455/mo |
| Gross profit | ₩131,045/mo |
| CAC target | < ₩300,000 |
| Payback | ~2.3 months |
| LTV (36 mo avg) | ₩4.7M |
| LTV:CAC | 15.7:1 ✓ |

## 6. 손익분기 분석

| Scenario | Monthly fixed | Blended gross profit/tenant | Break-even tenants |
|----------|--------------:|----------------------------:|-------------------:|
| Conservative | 63M | ₩80,000 | **788** |
| Base (Y2 mix) | 63M | ₩95,000 | **663** |
| Optimistic | 55M | ₩110,000 | **500** |

**Base case break-even:** ~Q3 Year 2 at projected mix (755 paying tenants by Y2 end → profitable H2 Y2)

## 7. 민감도 요인

| Factor | Impact | Mitigation |
|--------|--------|------------|
| AI cost spike | -5–10% margin | Credit caps, Haiku for summaries |
| Slow church sales | Extends break-even | Individual plan self-serve funnel |
| Churn >5%/mo | LTV collapse | Handover stickiness, annual discounts |
| Price pressure | -15% ARPU | Module depth, AI differentiation |

## 8. 핵심 레버

1. **Annual prepay** — 17% discount improves cash flow, reduces churn
2. **Church Pro upsell** — executive + AI bundle from Standard
3. **AI add-ons** — 90%+ margin on credit packs
4. **Migration services** — one-time ₩500K–2M for ERP switchers

## 9. 투자 요구 (Seed → Series A)

| Phase | Amount | Use |
|-------|-------:|-----|
| Seed | ₩500M | MVP + 5 pilots |
| Series A | ₩2B | V1 GA, sales, 10 FTE |

## 관련 문서

- [결제 모델](./05_BILLING_MODEL.md)
- [경쟁 분석](./12_COMPETITIVE_ANALYSIS.md)
- [로드맵](./03_ROADMAP.md)
