# Library REST API — overview

_Plan of record. Created 2026-11-26 from `Midterm-Project-ExpressJS.pdf`. No application code exists yet._

**Problem / users / one-sentence value:** a university midterm requires one individual, demo-ready REST API; the owner needs a submission that a lecturer can run, test in 60 seconds and grade 100/100 — an Express 5 API for one theme with in-memory data, clean modular routes, middleware and a real error pipeline.

**Stage:** prototype (a graded course artefact, not a product). Target end state: a *working implementation* that passes the lecturer's own self-check list.

**First-value journey (smallest useful end-to-end path):**
`npm install` → `npm run dev` prints the port → `GET /` returns my name + theme → `GET /books` lists 6 seeded books → `POST /books` creates one with a server-generated id → `GET /books/99` returns the standard 404 envelope → the process is still alive. That single path touches all seven technical requirements.

**Goals (v1) — all from the brief, nothing invented:**
1. The 7 technical requirements (setup · data · server · path matching · modular routing · middleware · error pipeline).
2. The 9 required routes with the exact status codes.
3. The mandated folder structure and a README with name/NIM/theme/run/routes.
4. A screenshot per route in `screenshots/`.
5. A 5-minute demo and a 3-minute Q&A the owner can carry alone.
6. The three bonuses the brief offers (+5 second router · +3 search · +2 error format).

**Non-goals (v1):** no database, ORM or persistence · no real authentication (a static header token only) · no front-end, templates or static files · no pagination, sorting, PATCH, 405 handling, CORS, health endpoint · no test framework, TypeScript, Docker or CI · no deployment or hosting · no new runtime dependency beyond Express.

**Success metrics (how measured):**
- 68/68 checkpoints in `docs/01` ticked with evidence.
- 100/100 on the lecturer's scoresheet (`docs/04`), bonus included.
- 15/15 rows of the manual test matrix (`docs/02` §15) and 6/6 stress rows pass, server still up.
- Demo rehearsed 3× end to end; Q&A drill ≥ 16/18 (`docs/03` §7); understanding drill ≥ 34/40 (`docs/05` §6).

**Business model and plans:** none — academic submission, no revenue, no users beyond the lecturer and the owner.

**Surfaces:** **API only.** No marketing site, no app UI, no admin panel, no mobile. Therefore **no UI skill and no Brand System** are recorded for this project; the only visual deliverable is Postman screenshots. (If the owner later adds an admin UI, record `ui-frontbyclaude` or `ui-frontglm` and a Brand System path here before any UI work.)

**Assumptions:**
- The theme `Library` (`/books`) is still unclaimed (brief: first come, first served).
- The lecturer grades against the published scoresheet and runs the project on Node ≥ 18.
- Owner's full name and NIM are available (currently `Mohammad Istahad Alam Chowdhury`, `20250040225` placeholders).
- Deadline and submission link are announced later; the plan is day-independent.
- CommonJS (`require`) is acceptable — lecture 5 teaches it, no build step is wanted.

**Risks (risk · likelihood · impact · mitigation):**

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Theme already taken | medium | medium | confirm first; `docs/02` §16 makes the swap a rename + 30 min |
| Grader runs an old Node (<18) | low | high | `engines.node >= 18` in `package.json`, requirement stated in `README.md` |
| Route-order trap (`/category`, `/search` vs `/:id`) | high if careless | medium (loses 10) | ordering is an explicit checkpoint (D4) and a stress test |
| 3-parameter error handler slipped in | medium | high (loses 15) | explicit checkpoint G5 + review ritual in `docs/05` §8 |
| Process crash during demo | low | high (−10) | stress list + nodemon + second terminal (§15/`docs/03` §9) |
| In-memory data resets mistaken for a bug during Q&A | medium | low | stated in README and in the Q&A answer #8 |
| Deadline announced and missed | low | catastrophic | record it in `docs/STATUS.md` the day it appears |
| Owner cannot explain a line during Q&A | medium | high (loses 10) | `docs/05` journal + drills are part of done, not optional |

**Open questions (owner):**
1. Full name and NIM for `README.md`, `GET /`, and the folder name `midterm-<nim>-<name>`.
2. Is `Library` still free? If not, which theme do we take?
3. Has the deadline/submission link been announced?

**Public claims needing evidence:** every route claim in `README.md` and this blueprint is **planned** until Milestone 6 records a screenshot; at submission each claim must read *implemented* with the matching screenshot as evidence. No claim may describe a route the code does not serve.
