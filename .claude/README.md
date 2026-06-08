# Claude Code — Agent Index

CMOS **개발용** 서브에이전트. Claude Code에서만 사용합니다.  
(Cursor Agent는 `.cursor/rules/` — 문서·환경 세팅 전용, `.cursor/agents/` 없음)

| Agent | 용도 | 파일 |
|-------|------|------|
| **backend-developer** | NestJS API, Prisma, RBAC | [backend-developer.md](./agents/backend-developer.md) |
| **frontend-developer** | Next.js, mobile-first UI | [frontend-developer.md](./agents/frontend-developer.md) |
| **database-architect** | ERD, 마이그레이션, RLS | [database-architect.md](./agents/database-architect.md) |
| **security-auditor** | RBAC/테넌트/PII 검토 | [security-auditor.md](./agents/security-auditor.md) |
| **product-spec-writer** | PRD, 권한 매트릭스, ko 동기화 | [product-spec-writer.md](./agents/product-spec-writer.md) |
| **ai-integration** | LLM 기능, 크레딧, PII 삭제 | [ai-integration.md](./agents/ai-integration.md) |

## Agent & Commands

| Agent / Command | 용도 |
|-----------------|------|
| `frontend-developer` | Next.js UI 구현 |
| `/design-intake` | Claude Design 번들 통합 |
| `/design-cleanup` | intake 코드 정리 |
| `/design-ship` | 출시 전 14항목 체크 |

See [apps/web/README.md](../../apps/web/README.md) for local dev.
