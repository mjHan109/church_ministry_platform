# 배포 아키텍처

## 환경

| Env | Purpose | URL pattern |
|-----|---------|-------------|
| local | Development | localhost:3000 / :4000 |
| staging | QA, demos | staging.cmos.app |
| production | Live tenants | app.cmos.app |

## 인프라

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

## 컨테이너 전략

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

## 모니터링

| Tool | Use |
|------|-----|
| Sentry | Error tracking |
| Datadog / Grafana | Metrics, APM |
| UptimeRobot | External uptime |

Alerts: API error rate >1%, P95 latency >1s, payment webhook failures

## 백업 및 DR

- PostgreSQL: daily automated backup, 30-day retention
- Point-in-time recovery enabled (production)
- RTO: 4 hours | RPO: 1 hour

## 관련 문서

- [Backend](./backend.md)
- [데이터베이스 설계](../07_DATABASE_DESIGN.md)
