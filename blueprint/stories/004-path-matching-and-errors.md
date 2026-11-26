# 004 Path matching and error hardening   status: done

**Goal and user value:** the three Express 5 path patterns (criterion 4, 10 points), the ordering invariant that protects them, and a process that survives everything a grader types.

**Acceptance criteria (testable):**
1. `GET /books/category` → 200 with all books; `GET /books/category/Novel` → 200 with the 3 novels; `GET /books/category/nope` → 200 `[]` (documented: a filter is not a lookup).
2. `GET /files/docs/2026/report.pdf` → 200 `{ "path": ["docs","2026","report.pdf"] }` — an array, not a string.
3. Declaration order inside the router is `/search` → `/category{/:name}` → `/` → `POST /` → `/:id` chain; `GET /books/category` does **not** fall into `/:id`.
4. No legacy syntax anywhere (`:id?`, bare `*`) — the server starts with no path warnings.
5. All 6 stress rows of `docs/02` §15 return the documented status and the server is still up afterwards.
6. `GET /books/abc` → 404 `NOT_FOUND` with the standard envelope.

**Surfaces touched:** none (API only).
**Contracts touched:** R3, R7, R8, R9; ordering invariants.
**Depends on:** 003.
**Files likely touched:** `routes/books.js`, `index.js`, `middleware.js`.

**Risks / edge cases:** moving `category` after `/:id` breaks it silently (returns 404 for id `"category"`) · `/*path` does not match bare `/files` — that is a 404 from `notFound`, which is correct and worth stating · Express 5 wildcard returns an **array**; stringifying it in the response would undermine the demo · an empty `:name` segment (`/books/category/`) is a different path than `/books/category`.

**Verification:** matrix rows 10–13 and the stress list S1–S6 · journal rows 25 and 8–9 re-checked · checkpoints D1–D5, G7.
**Definition of done:** criteria met, both category screenshots + the wildcard screenshot taken, `docs/STATUS.md` updated.
**Evidence:** implemented and verified on 2026-11-26 - `docs/VERIFICATION.md` (66/66 checks; server log shows one line per request; every row of `docs/02` section 15 passed).
