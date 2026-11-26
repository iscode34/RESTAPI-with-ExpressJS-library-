# 003 Books CRUD   status: done

**Goal and user value:** the 6 CRUD routes with the exact status codes and server-generated ids — 20 points (criterion 3) plus the data criterion (10) and the modular-routing criterion (10).

**Acceptance criteria (testable):**
1. `routes/books.js` holds the only `books` array: 6 seed items, each with `id` + `title`, `author`, `year` (number), `category`, `available` (boolean).
2. `nextId()` returns `max(id) + 1` (and `1` for an empty array); a client-supplied `id` is ignored by `POST`.
3. `GET /books` → 200 `Book[]` · `GET /books/1` → 200 `Book` · `GET /books/99` → 404 `NOT_FOUND` thrown inside an **async** handler.
4. `POST /books` valid → **201** with the created object and its new id; missing/invalid field → **400** `VALIDATION_ERROR` naming the field.
5. `PUT /books/2` partial body → 200 updated object; unknown id → 404; invalid supplied field → 400.
6. `DELETE /books/6` with `x-api-key` → 200 with a confirmation; without the header → **401**; unknown id → 404.
7. `booksRouter.route('/:id').get().put().delete()` is visibly used; `index.js` contains no CRUD logic.
8. `requireAuth` guards **only** DELETE — all GETs and POST/PUT remain public.

**Surfaces touched:** none (API only).
**Contracts touched:** R2–R6; Book data model; validation rules (`docs/02` §11).
**Depends on:** 002 (pipeline must catch throws and format errors).
**Files likely touched:** `routes/books.js`, `index.js`, `middleware.js` (export `requireAuth`).

**Risks / edge cases:** `req.params.id` is a string — compare with `Number()` or every lookup misses · `PUT` with an empty body must be a no-op 200 or a 400 — pick one and document it · `DELETE` twice returns 404 the second time (correct, but say so in the demo) · **ids must never be recycled**: a naive `max(id) + 1` recomputed per create reuses the highest id after it is deleted (found in review 2026-11-27, fixed with a monotonic counter) · missing `available` typed as `"true"` string must be rejected, not coerced.

**Verification:** matrix rows 2–9 · journal rows 16–24 and 27 filled · checkpoints B1–B5, C3–C8, E1–E4, F2–F3, G1–G3.
**Definition of done:** criteria met, all screenshots 2–10 taken, `docs/STATUS.md` updated.
**Evidence:** implemented and verified on 2026-11-26 - `docs/VERIFICATION.md` (66/66 checks; server log shows one line per request; every row of `docs/02` section 15 passed).
