# Church Ministry Platform (CMOS)

Multi-tenant SaaS for church ministry operations.

## Quick start

```bash
cp .env.example .env
docker compose up -d          # Docker Desktop 필요
npm install
npm run db:generate
npm run db:migrate -w api
npm run prisma:seed -w api
npm run dev:api   # :4000
npm run dev:web   # :3000
```

**데모 로그인:** `leader@demo.church` / `Demo1234!`

## Documentation

| Doc | Description |
|-----|-------------|
| [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) | **Agent implementation guide** — MVP phases, DoD |
| [docs/ko/](docs/ko/README.md) | Korean docs |
| [CLAUDE.md](CLAUDE.md) | Project rules for Claude Code |

## Claude Code

```
/implement-mvp P2 worship
@backend-developer docs/features/worship.md
```
