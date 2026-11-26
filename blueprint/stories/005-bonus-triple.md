# 005 Bonus triple   status: done

**Goal and user value:** the +10 the brief offers (second router +5, query search +3, one error format +2) — insurance on top of a complete base, never a substitute for it.

**Acceptance criteria (testable):**
1. `routes/authors.js` exists: own 5-item array (`id`, `name`, `nationality`, `birthYear`, `active`), own `Router()`, own `nextId`, full CRUD, `requireAuth` on DELETE.
2. `app.use('/authors', authorsRouter)` is mounted **before** `notFound`; `/authors` GET → 200, POST → 201, DELETE without a token → 401.
3. `GET /books/search?title=laskar` → 200 with exactly **1** result; `?author=hirata` works; `?category=novel&available=true` combines; no query at all → **400** `VALIDATION_ERROR`.
4. `/search` is declared **before** `/:id` and is reachable.
5. Every error path in the whole API (400, 401, 404 id, 404 URL) returns byte-identical envelope shape from the single `errorHandler`, with the six documented codes and no route writing its own error JSON.
6. `README.md` documents `/authors`, the search parameters, and the error format with one example.

**Surfaces touched:** none (API only).
**Contracts touched:** B1, B2 in `blueprint/01-contracts.md`; error envelope.
**Depends on:** 004 (a complete, stress-tested base).
**Files likely touched:** `routes/authors.js`, `routes/books.js`, `index.js`, `README.md`.

**Risks / edge cases:** search declared after `/:id` → 404 for `search` · a route returning hand-made error JSON breaks the +2 · authors mounted after `notFound` → every `/authors` call 404s · duplicated field-validation code between the two route files is acceptable duplication (a shared validator would add a file outside the mandated structure — decide and record why).

**Verification:** matrix rows 14–15 · four error screenshots compared side by side · journal rows 26 and 28 filled · checkpoints K1–K6.
**Definition of done:** criteria met, README updated, screenshots 15–19 taken, `docs/STATUS.md` updated.
**Evidence:** implemented and verified on 2026-11-26 - `docs/VERIFICATION.md` (66/66 checks; server log shows one line per request; every row of `docs/02` section 15 passed).
