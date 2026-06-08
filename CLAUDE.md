# Church Ministry Platform

## 프로젝트 개요
교회 사역 운영을 위한 멀티테넌트 SaaS 플랫폼

## 구독 모델
- **Individual Plan (개인 플랜)** — solo 사역 리더, 단일 모듈
- **Church Plan (교회 플랜)** — 교회 전체 조직, 전체 모듈

## 멀티테넌트 모델
- Tenant = Church (교회)
- Row-level isolation via `tenant_id`

## 핵심 역할
- Church Admin (교회 관리자)
- Ministry Admin (부서 관리자)
- Worship Leader (예배 인도자)
- Executive (임원/장로)
- Small Group Leader (목장 리더)
- Teacher (교사)
- New Family Manager (새가족 담당)
- Finance Manager (재정 담당)
- Event Manager (행사 담당)
- Prayer Coordinator (기도 담당)
- Media Team (미디어팀)

## 개발 원칙
- TypeScript Strict Mode
- RBAC 필수 (모든 API/UI)
- Audit Logging 필수
- Mobile First
- Multi Tenant Architecture
- **Git 커밋 메시지는 한글** — `feat(scope): 한글 제목` (Conventional Commits, type/scope는 영문)

## 문서
| 구분 | 경로 |
|------|------|
| 영문 | [docs/](docs/README.md) |
| 한글 | [docs/ko/](docs/ko/README.md) |

## 주요 문서
- [개발 가이드](docs/DEVELOPMENT.md) — MVP Phase, **단계별 산출물(en/ko)**, DoD, Agent 위임 규칙
- [개발 가이드 (한글)](docs/ko/DEVELOPMENT.md)
- [권한 매트릭스](docs/06_PERMISSION_MATRIX.md) — 역할/화면/API
- [DB ERD](docs/07_DATABASE_DESIGN.md)
- [멀티테넌트 설계](docs/04_TENANT_STRUCTURE.md)
- [결제 모델](docs/05_BILLING_MODEL.md)
- [AI 기능 PRD](docs/08_AI_FEATURES.md)
- [관리자 콘솔](docs/10_ADMIN_CONSOLE.md)
- [로드맵 MVP→V1→V2](docs/03_ROADMAP.md)
- [수익성 분석](docs/11_PROFITABILITY_ANALYSIS.md)
- [경쟁 분석](docs/12_COMPETITIVE_ANALYSIS.md)

## Agent & Rules

### 도구 역할 분리
| 도구 | 역할 | 사용 경로 |
|------|------|-----------|
| **Claude Code** | 실제 개발 (API, Web, Prisma) | `.claude/agents/`, `.claude/commands/` |
| **Cursor Agent** | 문서 작성, 환경 세팅 | `.cursor/rules/` |

Claude Code는 **`.cursor/agents/`를 사용하지 않습니다.** 서브에이전트는 `.claude/agents/`만 참조하세요.

- Claude Code agents: [.claude/agents/](.claude/agents/)
- Claude Design commands: [.claude/commands/](.claude/commands/) — `/design-intake`, `/design-cleanup`, `/design-ship`
- Cursor rules (문서·세팅): [.cursor/rules/](.cursor/rules/)

## Design System (authoritative)

Claude Design 핸드오프 시 **아래 규칙이 manifest보다 우선**합니다.

| 항목 | 값 |
|------|-----|
| Framework | Next.js 14 App Router |
| UI library | shadcn/ui only (두 번째 라이브러리 금지) |
| CSS | Tailwind only |
| Font | Geist / Pretendard, `system-ui` fallback |
| Primary color | `#2563EB` (blue-600) — `apps/web/src/config/design-tokens.ts` |
| Default locale | Korean (`lang="ko"`) — `apps/web/src/messages/ko.json` |
| Layout | Mobile first (375px), touch target ≥ 44px |
| Dark mode | `class="dark"` on `<html>` + CSS variables |
| RBAC UI | `apps/web/src/lib/rbac/can.ts` — docs/06_PERMISSION_MATRIX.md |
| Design intake | `apps/web/src/components/design-intake/` → preview → dashboard |
| Charts | Recharts (지정 없으면 커스텀 SVG 금지) |

### Frontend app

```bash
cd apps/web && npm run dev
```

See [apps/web/README.md](apps/web/README.md)
