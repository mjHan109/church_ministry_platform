# Deployment Architecture

## Environments

| Env | Purpose | URL pattern |
|-----|---------|-------------|
| local | Development | localhost:3000 / :4000 |
| staging | QA, demos | staging.cmos.app |
| production | Live tenants | app.cmos.app |

## Infrastructure

```mermaid
flowchart TB
    subgraph CDN
        CF[Cloudflare]
    end
    subgraph App
        WEB[Next.js on Vercel/Cloud Run]
        API[NestJS on Cloud Run]
    end
    subgraph Data
        PG[(PostgreSQL)]
        REDIS[(Redis)]
        S3[Object Storage]
    end
    subgraph External
        STRIPE[Stripe]
        LLM[Anthropic API]
    end

    CF --> WEB
    CF --> API
    WEB --> API
    API --> PG
    API --> REDIS
    API --> S3
    API --> STRIPE
    API --> LLM
```

## Container Strategy

```dockerfile
# Multi-stage build
# apps/api/Dockerfile — NestJS production image
# apps/web/Dockerfile — Next.js standalone output
```

**MVP option:** Docker Compose on VPS (NCP, AWS EC2)  
**Scale path:** Google Cloud Run or AWS ECS Fargate

## CI/CD

| Stage | Actions |
|-------|---------|
| PR | Lint, typecheck, unit tests |
| Merge to main | Build images, deploy staging |
| Tag release | Deploy production, run migrations |

GitHub Actions workflow:
- `ci.yml` — test + lint
- `deploy-staging.yml`
- `deploy-prod.yml` — manual approval gate

## Database Migrations

- Prisma migrate in CI before deploy
- Backward-compatible migrations only (expand-contract pattern)
- Rollback: previous image + forward-fix migration

## Secrets

| Secret | Storage |
|--------|---------|
| DATABASE_URL | Cloud secret manager |
| JWT_SECRET | Cloud secret manager |
| STRIPE keys | Cloud secret manager |
| ANTHROPIC_API_KEY | Cloud secret manager |

## Monitoring

| Tool | Use |
|------|-----|
| Sentry | Error tracking |
| Datadog / Grafana | Metrics, APM |
| UptimeRobot | External uptime |

Alerts: API error rate >1%, P95 latency >1s, payment webhook failures

## Backup & DR

- PostgreSQL: daily automated backup, 30-day retention
- Point-in-time recovery enabled (production)
- RTO: 4 hours | RPO: 1 hour

## Related Documents

- [Backend](./backend.md)
- [Database Design](../07_DATABASE_DESIGN.md)
