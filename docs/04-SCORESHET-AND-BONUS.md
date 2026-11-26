# 04 — Scoresheet Checklist & Bonus Plan (100 base + up to 10 bonus)

> The lecturer's own scoresheet, re-cut as tick boxes: **max · full · partial · zero** for each of the 10 criteria, what my evidence is, and whether it is proved. Then the +10 bonus, sized and sequenced.
> Keep this file open during the final audit. Every tick needs a real artefact — a file, a screenshot, a line of code.

**Base split:** code = **85** (criteria 1–8) · README, screenshots, demo, Q&A = **15** (criteria 9–10).
**Final score:** `min(100, base + bonus − penalty)`.

---

## 1. Scoreboard

| # | Criterion | Lecture(s) | Max | My target | Proved | Points at risk |
|---|---|---|---|---|---|---|
| 1 | Project setup | 1, 5 | 5 | 5 | [x] | 0 |
| 2 | Data: objects & arrays | 3, 4 | 10 | 10 | [x] | 0 |
| 3 | Web server & CRUD routes | 2, 6 | 20 | 20 | [x] | 0 |
| 4 | Route path matching (Express 5) | 7 | 10 | 10 | [x] | 0 |
| 5 | Modular routing | 5, 7 | 10 | 10 | [x] | 0 |
| 6 | Middleware | 7 | 10 | 10 | [x] | 0 |
| 7 | Error pipeline | 3, 7 | 15 | 15 | [x] | 0 |
| 8 | Code quality | 2 | 5 | 5 | [x] | 0 |
| 9 | README & screenshots | — | 5 | 5 | [x] 14 required PNG in `screenshots/` | 0 |
| 10 | Demo & Q&A | all | 10 | 10 | [ ] rehearsal pending | 10 until rehearsed |
| | **Base total** | | **100** | **100** | 90 proved, 10 pending the demo | |
| B | Bonus: second router +5 · search +3 · error format +2 | — | +10 | +10 | [x] built, verified and screenshotted (17–18, 15–16, 04/06/10/14) | 0 |

**Audit 2026-11-27:** criteria 1–9 are proved — the 66-check run in `docs/VERIFICATION.md`, the fresh-clone install test, and 14 screenshots in `screenshots/` (plus 15–18 for the bonus). Criterion 10 is the only one left, and it needs the rehearsal (`docs/03` §6–§7).
**Id fix (same day):** the review question "is a gap at id 6 a problem?" exposed that recomputing `max(id) + 1` on every create recycled the highest id after a delete. Corrected to a monotonic counter (never reused, gaps only), re-verified 66/66 — see `docs/decisions/004` and Run V5.

Fill the "Points at risk" column after each audit with the honest number (max − what is actually proved). Submission gate: that column reads **all zeros**.

---

## 2. Criterion-by-criterion

### Criterion 1 — Project setup · 5 pts · lectures 1, 5

| | Requirement |
|---|---|
| ✅ Full (5) | `package.json` correct, Express **5** installed, `dev` script works, **no** `node_modules` submitted |
| ⚠️ Partial (2–3) | runs, but the script is missing or `node_modules` was uploaded |
| ❌ Zero | project does not run |

Boxes: [ ] `package.json` valid JSON with `name`/`version`/`main`/`scripts` · [ ] `express` version 5 in dependencies · [ ] `"dev": "nodemon index.js"` works · [ ] `nodemon` in devDependencies · [ ] `.gitignore` excludes `node_modules` · [ ] clean-clone `npm install && npm run dev` passes.
Evidence: `package.json`, terminal output, repo file list. Detail: `docs/01` A1–A6, `docs/02` §2–§3.

### Criterion 2 — Data: objects & arrays · 10 pts · lectures 3, 4

| | Requirement |
|---|---|
| ✅ Full (10) | 5+ items, `id` + 4 fields, number and string types, **auto id** |
| ⚠️ Partial (4–7) | fewer items or fields, or the id is typed by hand |
| ❌ Zero | no data array |

Boxes: [ ] array lives inside `routes/books.js` · [ ] 6 seed items · [ ] `id` + 5 extra fields (`title`, `author`, `year`, `category`, `available`) · [ ] one number field (`year`) + one string field · [ ] `nextId()` generates the id · [ ] a client-sent `id` is ignored.
Evidence: code + a POST screenshot whose request body has no `id`. Detail: `docs/01` B1–B5, `docs/02` §7.

### Criterion 3 — Web server & CRUD routes · 20 pts · lectures 2, 6

| | Requirement |
|---|---|
| ✅ Full (20) | all 6 routes (`/`, GET all, GET one, POST, PUT, DELETE) work with the right status codes |
| ⚠️ Partial (8–15) | 4–5 routes work, or wrong status codes |
| ❌ Zero | fewer than 3 routes work |

Boxes: [ ] server prints a start message · [ ] `GET /` → 200 name + theme · [ ] `GET /books` → 200 · [ ] `GET /books/:id` → 200 · [ ] `POST /books` → **201** · [ ] `PUT /books/:id` → 200 · [ ] `DELETE /books/:id` → 200 · [ ] `express.json()` mounted · [ ] every success code matches the brief's table.
Evidence: screenshots 1–10. Detail: `docs/01` C1–C8, `docs/02` §8–§10.

### Criterion 4 — Route path matching · 10 pts · lecture 7

| | Requirement |
|---|---|
| ✅ Full (10) | route param, optional `{}` part, and named wildcard all work |
| ⚠️ Partial (3–7) | 1–2 of the 3 patterns work |
| ❌ Zero | none used |

Boxes: [ ] `/books/:id` works · [ ] `/books/category{/:name}` works **with and without** the value · [ ] `/files/*path` returns an **array** · [ ] specific routes declared before `/:id` · [ ] no `:id?` / bare `*` (they throw in Express 5).
Evidence: screenshots 3, 11, 12, 13. Detail: `docs/01` D1–D5, `docs/02` §12.

### Criterion 5 — Modular routing · 10 pts · lectures 5, 7

| | Requirement |
|---|---|
| ✅ Full (10) | routes in a `routes/` file, mounted with `app.use()`, `router.route()` used |
| ⚠️ Partial (4–7) | router used but defined in `index.js`, or no `router.route()` |
| ❌ Zero | all routes in one file with `app.get` |

Boxes: [ ] `routes/books.js` exports an `express.Router()` · [ ] `app.use('/books', booksRouter)` in `index.js` · [ ] `booksRouter.route('/:id').get().put().delete()` present · [ ] `index.js` has no CRUD handlers · [ ] bonus `routes/authors.js` also mounted.
Evidence: code + file tree. Detail: `docs/01` E1–E4, `docs/02` §4–§7.

### Criterion 6 — Middleware · 10 pts · lecture 7

| | Requirement |
|---|---|
| ✅ Full (10) | logger runs on **every** request, `requireAuth` protects DELETE, both in `middleware.js` |
| ⚠️ Partial (4–6) | only one middleware works |
| ❌ Zero | no middleware |

Boxes: [ ] logger prints method + URL on every request · [ ] logger mounted **before** the routes so 404s are logged too · [ ] `requireAuth` on DELETE only · [ ] header token `x-api-key` · [ ] missing/wrong token → **401** · [ ] all four middlewares exported from `middleware.js`.
Evidence: terminal log + screenshots 9 and 10. Detail: `docs/01` F1–F5, `docs/02` §6.

### Criterion 7 — Error pipeline · 15 pts · lectures 3, 7

| | Requirement |
|---|---|
| ✅ Full (15) | 400 validation, 404 thrown in an **async** route, 404 handler, 4-parameter error handler **last** |
| ⚠️ Partial (6–11) | 2–3 of the 4 parts work |
| ❌ Zero | app crashes on bad input |

Boxes: [ ] `if/else` validation → 400 on POST · [ ] the same on PUT · [ ] unknown id thrown inside an `async` handler → 404 · [ ] `notFound` middleware for unknown URLs → 404 · [ ] error handler has **4 parameters** · [ ] error handler is the **last** `app.use` in `index.js` · [ ] malformed JSON → 400, no crash · [ ] all six stress rows pass with the server still up.
Evidence: screenshots 4, 6, 8, 10, 14 + terminal still alive after the stress list. Detail: `docs/01` G1–G7, `docs/02` §11–§13, §15.

### Criterion 8 — Code quality · 5 pts · lecture 2

| | Requirement |
|---|---|
| ✅ Full (5) | clear names, consistent indentation, short comments, folder structure followed |
| ⚠️ Partial (2–3) | works but messy, or the structure is not followed |
| ❌ Zero | unreadable |

Boxes: [ ] `const`/`let` only, arrow functions, no `var` · [ ] template literals for messages · [ ] `find`/`findIndex`/`filter`/`map`/`push`/`splice` used where they fit · [ ] one short "why" comment per section · [ ] mandated structure exact (2-space indent, `camelCase`, `AppError` class).
Evidence: code review pass over the three app files. Detail: `docs/01` H1–H5.

### Criterion 9 — README & screenshots · 5 pts

| | Requirement |
|---|---|
| ✅ Full (5) | README complete + a screenshot for **every** route |
| ⚠️ Partial (2–3) | README or screenshots incomplete |
| ❌ Zero | missing |

Boxes: [ ] name, NIM, theme in `README.md` · [ ] how to run + port + token · [ ] every route in a table · [ ] the 14 required screenshots (rows 1–14 of `docs/03` §5), or 19 with the bonus · [ ] error cases shown · [ ] bonus routes documented.
Evidence: `README.md` + `screenshots/` listing. Detail: `docs/03` §4–§5.

### Criterion 10 — Demo & Q&A · 10 pts

| | Requirement |
|---|---|
| ✅ Full (10) | demo runs smoothly, explains middleware order, answers questions correctly |
| ⚠️ Partial (4–7) | demo works but answers are unclear |
| ❌ Zero | cannot run or explain own code |

Boxes: [ ] fresh `npm install` + `npm run dev` on stage · [ ] all 5 CRUD shown · [ ] 400, 401, 404 shown · [ ] `index.js` order explained aloud · [ ] 18-question drill answered without notes · [ ] demo rehearsed 3×.
Evidence: run of `docs/03` §6 with a timer; drill score ≥ 16/18. Detail: `docs/03` §6–§8, `docs/05`.

---

## 3. Running score calculator

| Row | Value |
|---|---|
| Base earned (sum of criteria 1–10, out of 100) | ____ |
| Bonus earned (0 … 10) | ____ |
| Penalty note (−10/day late · −10 demo crash) | ____ |
| Copied work? → final score becomes **0** (not a subtraction) | — |
| **Total** `min(100, base + bonus − penalty)` | ____ |
| Grade band (see §6) | ____ |

Recompute after every audit. Anything below 98 with time left is a to-do, not a worry.

---

## 4. Bonus plan — up to +10

Three bonuses, each with a build part and a proof part. Full contracts are in `docs/02` §13–§14; checkpoints K1–K6 in `docs/01`.

### B1 · +5 — a second resource with its own router file

| | |
|---|---|
| Requirement (brief) | "a second resource with its own router file, e.g. `/authors` next to `/books`" |
| Build | `routes/authors.js` — own 5-item array (`id`, `name`, `nationality`, `birthYear`, `active`), own `Router()`, own `nextId`, `router.route('/:id')` with GET/PUT/DELETE, `requireAuth` on DELETE; mounted `app.use('/authors', authorsRouter)` |
| Proof | README bonus section + screenshots 17–19 + it appears in the demo if time allows |
| Effort | ~40 min (a disciplined copy of `books.js`, renamed — **not** a copy-paste of a classmate's work) |
| Risk | low; the only real risk is mounting it after `notFound` |
| Why it is worth it | it also reinforces criterion 5 (modular routing) a second time |

Six tick boxes: [ ] file created · [ ] own array + auto id · [ ] full CRUD · [ ] DELETE protected · [ ] mounted before `notFound` · [ ] README + screenshots.

### B2 · +3 — search with a query string

| | |
|---|---|
| Requirement (brief) | "a search route using a query string, e.g. `GET /books/search?title=laskar`" |
| Build | `GET /books/search?title=&author=&category=&available=` — case-insensitive partial match on strings, strict compare on `available`; no query at all → 400 `VALIDATION_ERROR`; declared **before** `/:id` |
| Proof | README row + screenshots 15 (hit) and 16 (no query → 400) |
| Effort | ~10 min |
| Risk | the ordering trap — if it sits after `/:id`, `search` is read as an id and returns 404 |

Six tick boxes: [ ] route declared before `/:id` · [ ] `title` search works · [ ] second filter works (`author` or `category`) · [ ] `available` combines · [ ] no-query → 400 · [ ] README + screenshots.

### B3 · +2 — one custom error format everywhere

| | |
|---|---|
| Requirement (brief) | "a custom error message format used the same way across every error response" |
| Build | `AppError(status, code, message)` + the single envelope `{ success:false, error:{ code, message, status, path, method, timestamp } }` produced only by `errorHandler`; six codes (`VALIDATION_ERROR`, `INVALID_JSON`, `UNAUTHORIZED`, `NOT_FOUND`, `ROUTE_NOT_FOUND`, `INTERNAL_ERROR`); the unknown-URL 404 goes through the same handler |
| Proof | README "Error format" section + screenshots 4, 6, 10 and 14 showing the identical shape |
| Effort | ~free — this is the same code `docs/02` §13 already needs for criterion 7 |
| Risk | none, as long as no route returns its own hand-made error JSON |

Six tick boxes: [ ] `AppError` class used by every error path · [ ] one formatter in `errorHandler` · [ ] 400/401/404-URL/404-id all identical in shape · [ ] unknown URL uses it · [ ] 500 path logs the stack but hides it from the response · [ ] README documents it.

### Bonus order of attack

| If time left | Do | Expected |
|---|---|---|
| ~15 min | B3 (+2) then B2 (+3) | +5, both low risk |
| ~1 h | B3 → B1 → B2 | +10 (all of it) |
| 0 min | none — finish README + screenshots first | base 100 is worth more than any bonus |

**Never** let the bonus delay evidence collection: `docs/04` §2 boxes 9 and 10 are worth 15 points; a bonus is worth at most 10 and only on top of a complete base.

---

## 5. Self-check before submitting (the brief's own list, verbatim → my box)

- [ ] `npm install` then `npm run dev` starts the server with no errors
- [ ] all 9 routes in the routes table work in Postman or Thunder Client
- [ ] `POST` with an empty body returns **400**
- [ ] `DELETE` without the token returns **401**, with the token returns **200**
- [ ] unknown id **and** unknown URL both return **404**
- [ ] the error handler has **4 parameters** and is the **last** `app.use()` in `index.js`
- [ ] `node_modules` is not in the submission
- [ ] README and screenshots are complete

---

## 6. Grade bands (from the brief)

| Score | Grade | Score | Grade |
|---|---|---|---|
| 90.00–100 | **A** | 70.00–74.99 | B− |
| 85.00–89.99 | A− | 65.00–69.99 | C+ |
| 80.00–84.99 | B+ | 60.00–64.99 | C |
| 75.00–79.99 | B | 55.00–59.99 | D |
| | | 0–54.99 | E |

Target is **100**; the practical floor to protect is **A (≥90)** — that means never losing more than one criterion's full value.

---

## 7. If time runs short — the protected cut order

Cut from the bottom, never from the top:

1. **Protect:** criteria 3 (20) and 7 (15) — CRUD status codes and the error pipeline. Together 35 points.
2. **Then:** 2 and 4 and 5 and 6 (10 each) — these are all small, visible, and cheap to get right.
3. **Then:** 1 and 8 (5 each) and 9 (5) — never skip 9: it is pure documentation work.
4. **Then:** criterion 10 — rehearse, because a broken demo costs 10 *and* looks like not understanding the code.
5. **Cut first:** bonus B1 (the second router). It is the most effort for the least insurance.
6. **Never cut:** the 400/401/404 demos, the `index.js` order explanation, and the README.

---

## 8. Sign-off

| Gate | Condition | Date | Initials |
|---|---|---|---|
| Code frozen | all code boxes in `docs/01` green, stress list passes | | |
| Evidence frozen | screenshots + README final | | |
| Demo ready | rehearsal ×3 done, drill ≥ 16/18 | | |
| Submitted | link/zip accepted, before the deadline | | |
