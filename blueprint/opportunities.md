# Opportunities — Library REST API (hypotheses, 2026-11-26)

**Sources:** the brief (`Midterm-Project-ExpressJS.pdf`), the owner's request, and general knowledge of comparable student REST-API briefs (**unverified** — no competitor research was possible or useful for a graded individual assignment). No repo analysis: the repo is empty.

**Honest framing:** this is not a product looking for a market. "Opportunity" here means *opportunities to gain or protect points*, plus a few things a grader instinctively expects from a REST API. Everything the brief requires is already approved by the brief itself; everything else needs the owner's decision.

## 1. Gaps in the brief (things a grader will notice)

| # | Gap | Why it matters | Lens | Value | Effort | Risk | Suggested tier |
|---|---|---|---|---|---|---|---|
| 1 | No `405 Method Not Allowed` (e.g. `PATCH /books/1` currently 404s) | a REST-literate grader may try it; 404 is defensible for a course API | journey | low | low | low | **Later** (document the choice in README) |
| 2 | No pagination / sorting / field selection on `GET /books` | table stakes in real APIs, explicitly out of scope for a course API | journey | low | medium | medium (adds surface to test) | **Later** |
| 3 | Non-numeric id (`GET /books/abc`) has no specified answer | must not crash and must be explainable | journey | medium | none | low | **MVP — decided**: 404 with the standard envelope |
| 4 | PUT semantics unspecified (full replace vs partial) | a grader may PUT one field only | data | medium | low | low | **MVP — decided**: partial-accept, every supplied field validated |
| 5 | No automated tests, only Postman evidence | the brief grades by manual demo; a test framework is a forbidden extra dependency | operations | low | medium | medium (stack rule) | **Not doing** — the manual matrix is the test suite |
| 6 | No correlation/request id in logs | nice for debugging, invisible to grading | operations | low | low | low | **Not doing** (logger already prints method + URL + status) |
| 7 | No `/health` endpoint | hosting convenience only; nothing is deployed | operations | low | low | low | **Not doing** |
| 8 | No CORS | matters only if something in a browser calls the API; no front-end exists | journey | low | low | low (extra dependency) | **Not doing** |
| 9 | Category filter route name (`/category`) vs theme fields | the brief's example route does not exist in every theme's field list | data | high | none | medium | **MVP — decided**: Library gets a real `category` field |
| 10 | Deadline announced later | a missed deadline is unrecoverable | business | high | none | high | **MVP — track in `docs/STATUS.md`** |

## 2. Table stakes seen in comparable APIs (general knowledge, unverified)

| # | Feature | Seen in (verified?) | Value | Effort | Suggested tier |
|---|---|---|---|---|---|
| 1 | Consistent JSON error shape with a code | most public APIs (unverified) | high — it is literally the +2 bonus | low | **MVP** |
| 2 | Filtering by a field | list endpoints everywhere (unverified) | high — it is required route #7 | low | **MVP** |
| 3 | Search by query string | list endpoints everywhere (unverified) | medium — the +3 bonus | low | **MVP** |
| 4 | Second resource proving the router pattern | REST examples (unverified) | medium — the +5 bonus | medium | **MVP** |
| 5 | Auth on destructive verbs | every real API (unverified) | high — it is requirement #6 | low | **MVP** |
| 6 | Pagination, sorting, 405, health, CORS, OpenAPI | real APIs (unverified) | low for this grade | medium | **Not doing** |

## 3. Unique ideas (specific to *this* submission, not generic API advice)

| # | Idea | Why only this submission gains | Value | Effort | Risk | Tier |
|---|---|---|---|---|---|---|
| 1 | **Evidence-first design:** every route is built together with the screenshot that proves it, in a fixed filename that matches the checkpoint ID | turns 15 documentation/demo points into a checklist instead of an afterthought; a grader can match file → route in seconds | high | low | low | **MVP** |
| 2 | **One error-envelope proof sheet** — four error screenshots showing byte-identical shape | converts the +2 bonus from a claim into visible evidence, and doubles as the criterion-7 proof | medium | low | low | **MVP** |
| 3 | **Deterministic seed data** — 6 books where `?title=laskar` returns exactly 1 and `category/Novel` returns exactly 3 | a demo that cannot produce an ambiguous result; no "why did it return 0?" moment on stage | medium | none | low | **MVP** |
| 4 | **An explainability journal with acceptance criteria** (`docs/05` §4) — each route must have its three answers before it counts as done | the Q&A is 10 points and is the only part that cannot be faked late; journaling during the build is nearly free, journaling the night before is not | high | low | low | **MVP** |
| 5 | **Docs as the product's memory** — this blueprint + `docs/STATUS.md` so any future session (human or AI) resumes without re-reading the PDF | protects the owner's time; the brief itself never asks for it | medium | low | low | **MVP** |

## 4. Risks and hidden costs found in the brief

- **Scoring arithmetic is brutal on one criterion:** losing all of criterion 3 (20) drops an otherwise perfect project to 80 (B+). The protected order is in `docs/04` §7.
- **Bonuses cap at 100:** with a perfect base the +10 is decoration; with a partial base it is insurance. So bonuses never outrank evidence.
- **"Structure not followed" is a real 2–3 point cut** on an otherwise correct project — plan documents must stay clearly meta (`docs/`, `blueprint/`, `AGENTS.md`).
- **Theme collisions** are first-come-first-served and produce rework, not just a rename (screenshots, README).
- **Explainability is graded twice** — criterion 10 and the rules section. It is the only requirement that cannot be satisfied at the last minute.
- **No persistence** — any grader who restarts the server sees the seed data again; the README must say so or it reads as data loss.

## 5. Recommended cut

**MVP (must — the brief plus its own bonuses):** requirements 1–7 · 9 routes · mandated structure · README + screenshots · demo script + Q&A drill · understanding journal · the three bonuses (+5/+3/+2) · the decided answers for non-numeric id and partial PUT (gaps #3, #4, #9).

**Next (should, only if the owner asks after submission):** 405 handling (#1) · correlation id in logs (#6).

**Later (could):** pagination/sorting (#2) · `/health` (#7) · OpenAPI description.

**Not doing (and why):** automated test framework (#5 — forbidden extra dependency; the manual matrix is the evidence) · CORS (#8 — no browser client) · database, auth system, front-end, TypeScript, Docker, CI (all outside the brief's rules).

## 6. Owner decisions

| Item | Status |
|---|---|
| Brief's 7 requirements, 9 routes, structure, README, screenshots, demo | **approved by the brief** — no separate decision needed |
| Three bonuses (+5 / +3 / +2) | **approved by the brief**; order of attack in `docs/04` §4 |
| Category field on books (gap #9), 404 for non-numeric id (#3), partial PUT (#4) | **proposed**, recorded as decisions in `docs/decisions/` — say if you want different behaviour |
| Theme `Library` | **proposed** — needs one confirmation (is it still unclaimed?) |
| 405, pagination, health, CORS, test framework, correlation id | **declined** for v1; kept here as *Later* if the owner wants them later |
