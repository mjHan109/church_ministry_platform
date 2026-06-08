# CMOS API

NestJS 10 + Prisma 6 + PostgreSQL 15

## Commands

```bash
npm run start:dev -w api
npm run prisma:generate -w api
npm run prisma:migrate -w api
npm run prisma:seed -w api
npm run test -w api
```

## OpenAPI

- Swagger UI: http://localhost:4000/api/docs
- JSON: http://localhost:4000/api/docs-json

Generated via [@nestjs/swagger](https://docs.nestjs.com/openapi/introduction) (OpenAPI 3.0).

## Conventions

| Item | Standard |
|------|----------|
| Base path | `/api/v1` |
| Errors | RFC 9457 `application/problem+json` |
| Pagination | `PaginationQueryDto` |
| RBAC | `@RequirePermission` + `@cmos/shared` |
| Schema | `prisma/schema.prisma` — docs/07 v0.1–v0.5 |

See [docs/DEVELOPMENT.md](../../docs/DEVELOPMENT.md).
