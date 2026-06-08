# Worship Module — Implementation Spec (MVP)

> Phase: **P2** · Roadmap: `docs/03_ROADMAP.md`  
> Schema: `docs/07_DATABASE_DESIGN.md` v0.3 · RBAC: `docs/06_PERMISSION_MATRIX.md`

## Roles

| Role | Access |
|------|--------|
| `worship_leader` | Full module |
| `media_team` | Read setlists, rehearsals, team roster |
| `church_admin` | Full |
| `collaborator` | Individual plan — setlists read/create/update |

## Screens

### `/worship/songs`

| Element | Spec |
|---------|------|
| List | Paginated table/cards: title, artist, key |
| Search | `?q=` filter on title, artist |
| Create | Modal/sheet: title (required), artist, key, chords (JSON editor V1 — textarea MVP) |
| Permission | `songs:create`, `songs:read` |

### `/worship/setlists`

| Element | Spec |
|---------|------|
| List | serviceDate, status badge (`draft` \| `published`), song count |
| Detail | Ordered song list, drag reorder (updates `order_index`) |
| Actions | Add song from library, remove item, publish |
| Mobile | Sticky bottom: Add song, Rehearsal link |
| Permission | `setlists:*` |

### `/worship/rehearsals`

| Element | Spec |
|---------|------|
| List | Linked setlist, datetime, location (optional string, not in schema — store in notes MVP) |
| Create | setlistId, datetime, notes |
| Permission | `rehearsals:*` |

### `/worship/team`

| Element | Spec |
|---------|------|
| Roster | Member name, role (vocal, keys, … — JSON in notes MVP) |
| Permission | `team_roster:read`, `team_roster:update` |

## API (`/api/v1/worship`)

Base path per `docs/06_PERMISSION_MATRIX.md`. All responses paginated where list.

### Songs

| Method | Path | Permission | Body |
|--------|------|------------|------|
| GET | `/songs` | `songs:read` | — |
| POST | `/songs` | `songs:create` | `{ title, artist?, key?, chords? }` |
| PATCH | `/songs/:id` | `songs:update` | partial |
| DELETE | `/songs/:id` | `songs:delete` | — |

### Setlists

| Method | Path | Permission | Body |
|--------|------|------------|------|
| GET | `/setlists` | `setlists:read` | query: page, limit, sort |
| POST | `/setlists` | `setlists:create` | `{ departmentId, serviceDate, status? }` |
| GET | `/setlists/:id` | `setlists:read` | includes `items[]` with song |
| PATCH | `/setlists/:id` | `setlists:update` | `{ status?, serviceDate? }` |
| POST | `/setlists/:id/items` | `setlists:update` | `{ songId, orderIndex }` |
| PATCH | `/setlists/:id/items/reorder` | `setlists:update` | `{ itemIds: string[] }` |
| DELETE | `/setlists/:id/items/:itemId` | `setlists:update` | — |

### Rehearsals (MVP — extend `WorshipSetlist` notes or separate table in V1)

MVP: store rehearsal datetime in client + `CellMeeting`-style optional future table.  
**P2 minimum:** GET/POST `/rehearsals` returning `{ setlistId, scheduledAt, notes }` stored as JSON metadata on setlist until V1 migration.

| Method | Path | Permission |
|--------|------|------------|
| GET | `/rehearsals` | `rehearsals:read` |
| POST | `/rehearsals` | `rehearsals:create` |

## Data model (Prisma)

- `Song`, `WorshipSetlist`, `SetlistItem` — see `apps/api/prisma/schema.prisma`
- `SetlistStatus`: `draft` | `published`

## UI states (required)

| State | Behavior |
|-------|----------|
| Loading | Skeleton list |
| Empty | CTA “첫 셋리스트 만들기” |
| Error | Toast + retry |
| Forbidden | Hide nav + 403 page |

## Audit events

| Action | resource_type |
|--------|---------------|
| create/update/delete song | `songs` |
| create/update setlist | `worship_setlists` |
| publish setlist | `worship_setlists` |

## i18n keys (add to `messages/ko.json`)

`worship.songs.*`, `worship.setlists.*`, `worship.rehearsals.*`

## Out of scope (MVP)

- CCLI integration, chord pro import, AI worship suggest (V2)

## Related

- [Permission Matrix](../06_PERMISSION_MATRIX.md)
- [Development Guide](../DEVELOPMENT.md)
