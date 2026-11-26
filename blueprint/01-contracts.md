# Contracts for the next working slice

_Status: every entry **provisional** until Milestone 4 passes the manual matrix and Milestone 6 records screenshots. Full bodies, code shapes and validation rules live in `docs/02` (§7–§14) — this file is the compact index that code and tests must agree with. If they disagree, repair the drift; a markdown contract does not make unimplemented behaviour real._

## Tenancy and identity
- **No tenancy.** One owner, one process, one in-memory store. No users, no accounts, no sessions.
- **One credential:** header `x-api-key: <API_TOKEN>`, default `library-secret-2026` (overridable by `process.env.API_TOKEN`). It authorises **DELETE only**, on both resources.
- Identity shown publicly: the owner's name + NIM on `GET /`.

## Data model

**Book** (array `books` in `routes/books.js`)

| Field | Type | Rules | Example |
|---|---|---|---|
| `id` | number | server-generated = `max(id)+1`; client-supplied ids ignored | `1` |
| `title` | string | required, non-empty | `"Laskar Pelangi"` |
| `author` | string | required, non-empty | `"Andrea Hirata"` |
| `year` | number | integer 1000–2100 | `2005` |
| `category` | string | required, non-empty | `"Novel"` |
| `available` | boolean | required, `true` / `false` | `true` |

**Author** (array `authors` in `routes/authors.js`, bonus): `id` (generated) · `name` (string) · `nationality` (string) · `birthYear` (number) · `active` (boolean).

Both arrays start with **5–6 seed items** and are never persisted.

## Roles and permissions

| Role | Can do | Enforced where |
|---|---|---|
| anonymous caller | `GET /`, `GET /books`, `GET /books/:id`, `GET /books/category{/:name}`, `GET /books/search`, `GET /files/*path`, `POST`, `PUT`, `GET /authors*` | route table in `index.js` / routers |
| token holder | everything above **plus** `DELETE` on both resources | `requireAuth` on the DELETE route only |
| nobody | anything else | `notFound` → 404 envelope |

## Plans and entitlements
Not applicable — no plans, quotas, billing or usage limits in this project.

## Feature flags
None. The only optional behaviour is the bonus set (a second router, search, error envelope); it ships enabled and is documented in `README.md`.

## API contracts

| ID | Method | Path | Auth | Input | Success | Errors |
|---|---|---|---|---|---|---|
| R1 | GET | `/` | – | – | 200 `{message,name,nim,theme,resource,bonusResource}` | – |
| R2 | GET | `/books` | – | – | 200 `Book[]` | – |
| R3 | GET | `/books/:id` | – | param `id` | 200 `Book` | 404 `NOT_FOUND` |
| R4 | POST | `/books` | – | body (no `id`) | **201** `Book` | 400 `VALIDATION_ERROR`, 400 `INVALID_JSON` |
| R5 | PUT | `/books/:id` | – | param `id`, partial body | 200 `Book` | 400, 404 |
| R6 | DELETE | `/books/:id` | **token** | param `id` | 200 `{message,deleted}` | **401** `UNAUTHORIZED`, 404 |
| R7 | GET | `/books/category{/:name}` | – | optional param `name` | 200 `Book[]` (all when absent, `[]` when no match) | – |
| R8 | GET | `/files/*path` | – | wildcard path | 200 `{path: string[]}` | – |
| R9 | any | unknown URL | – | – | – | **404** `ROUTE_NOT_FOUND` |
| B1 | GET/POST/PUT/DELETE | `/authors`, `/authors/:id` | DELETE only | same rules as books | 200 / **201** | 400, 401, 404 |
| B2 | GET | `/books/search?title=&author=&category=&available=` | – | query string | 200 `Book[]` | 400 `VALIDATION_ERROR` when no filter is given |

**Ordering invariants (they are part of the contract):** inside `routes/books.js` → `/search`, then `/category{/:name}`, then `/`, then `POST /`, then the `/:id` chain. In `index.js` → `express.json()`, `logger`, `GET /`, `GET /files/*path`, `app.use('/books')`, `app.use('/authors')`, `notFound`, `errorHandler`.

## Events and jobs
None. No queues, schedulers, webhooks or background work. All work happens inside the request.

## Audit log shape
Not an audit log — a request log on stdout, written by `logger`:
`<METHOD> <originalUrl> → <status> (<n> ms)` on every request, including 404s. Server-side stack traces only for 5xx.

## Error conventions
- One producer: `errorHandler` in `middleware.js`. No route writes its own error JSON.
- One shape: `{ success: false, error: { code, message, status, path, method, timestamp } }`.
- Codes: `VALIDATION_ERROR` (400) · `INVALID_JSON` (400) · `UNAUTHORIZED` (401) · `NOT_FOUND` (404) · `ROUTE_NOT_FOUND` (404) · `INTERNAL_ERROR` (500).
- User-facing `message` is short and safe; stack traces stay in the server log. 5xx never leaks internals.

## Design tokens
Not applicable — no UI surface. The only visuals are Postman screenshots (`docs/03` §5).

## Change log

| Date | Change | Approved |
|---|---|---|
| 2026-11-26 | initial contracts for the whole project (v1 is small enough that all contracts fit one slice) | owner request to plan the project |
