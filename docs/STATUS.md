# STATUS

**Updated:** 2026-11-27

**Current milestone / story:** **M6 — evidence and rehearsal** (`blueprint/stories/006-evidence-and-rehearsal.md`), `status: doing`.
M1–M5 are **done and verified**. The API works end to end, the screenshots exist, and the submission zip is built.

**Deadline: today (2026-11-27).** Only two things remain: rehearse the demo, then submit.

**Done recently**
- M1 scaffold: `npm init`, `express@5.3.0` + `nodemon@3.1.14`, `package.json` with `dev`/`start` scripts, `.gitignore`.
- M2 pipeline: `middleware.js` (`AppError`, `logger`, `requireAuth`, `notFound`, `errorHandler`) and the `index.js` boot order.
- M3 CRUD: `routes/books.js` — data array, auto id, validation, 6 routes, `router.route('/:id')`.
- M4 path matching: `/books/category{/:name}`, `/files/*path` (array), ordering invariant, error hardening.
- M5 bonus: `routes/authors.js` (+5), `/books/search` (+3), one error envelope everywhere (+2).
- **Verified:** 66/66 checks passed on `npm run dev` (matrix + stress + four identical envelopes), process alive afterwards — `docs/VERIFICATION.md`. All 15 matrix rows and all 6 stress rows pass.
- Docs: name/NIM filled everywhere, `README.md` final (no placeholders, no PLANNED banner), Postman collection + environment, `screenshots/README.md`, 28/28 `docs/05` journal rows filled, **57/68** checkpoints ticked in `docs/01`.
- **Fresh-clone test passed** (Run V2 in `docs/VERIFICATION.md`): the submission zip was extracted into an empty folder, `npm install` exited 0, `node index.js` served `GET /` 200 and `/books/category/Novel` 200 on port 3100.
- **Submission zip built:** `F:\Nusa Putra\SM2\midterm-20250040225-mohammad-istahad-alam-chowdhury.zip` — 9 entries, correct folder name, no `node_modules`.
- Encoding incident fixed: PowerShell 5.1 mangled 8 markdown files during the placeholder replace; all repaired and re-verified.
- **Study guide produced:** `docs/study-guide.pdf` (34 pages, generated from `docs/study-guide.html`) — run steps, Postman walkthrough, screenshot list, demo script, route reference, line-by-line code explanation, 52 Q&A answers, troubleshooting, and the requirement audit.
- **Re-audit 2026-11-27:** 30/30 static requirement checks pass (Express 5 · dev script · no DB/front-end deps · boot order · 4-parameter handler last · auto id · `router.route()` · route ordering · async 404 · 201 · bonus routes · README · valid Postman JSON), on top of the 66/66 runtime run and the fresh-clone test.

**Next step**
1. **Submit** — the repo is pushed (`https://github.com/iscode34/RESTAPI-with-ExpressJS-library-`, public, `main`, 58 entries, 19 screenshots) and the zip is built. Hand in the link **and** the zip if the submission channel allows both (the zip carries the required `midterm-<nim>-<name>` folder name; the repo name does not). Then set L5.
2. **Rehearse the demo ×3** with Part 4 of `docs/study-guide.pdf` (or `docs/03` §6) — timer, all three errors, the `index.js` order explanation.
3. **Drills:** the 55 Q&A answers (study guide Part 7) and the 40-question understanding drill (`docs/05` §6) — out loud. The id-gap questions are 53–55.

Done already: 14 required + 4 bonus screenshots verified, fresh-clone test (Run V2 + final zip), 66/66 API run (V1), collection run (V3), GitHub push (2026-11-27), zip built and inspected, README verified live on GitHub.
**Id fix (2026-11-27):** `nextId()` recomputed `max(id)+1`, which recycled the highest id after a delete. Now a monotonic counter — ids are never reused, only skipped. Re-verified 66/66; see `docs/decisions/004` and Run V5 in `docs/VERIFICATION.md`.

**Blockers / decisions needed**
- **Screenshots need a human** (Postman GUI). Everything else is code-complete.
- Deadline: **tomorrow**. Record the exact time + submission link here the moment it is confirmed. Penalty −10/day, rejected after 3 days.
- Theme `Library` — still to be confirmed unclaimed; if it turns out taken, `docs/02` §16 is a ~30 min rename (code + README + screenshots).

**Known issues**
- `npm audit` reports 2 moderate advisories inside `nodemon`'s dev-only dependency tree. `express` is clean and dev dependencies never ship to the grader's runtime.
- Data is in memory: a restart restores the seed 6 books / 5 authors. Documented in `README.md`; not a defect.
- `screenshots/` currently contains only its `README.md` — the images are pending (step 1 above).

**Understanding debt (from `docs/05` §10)**
- None open. All 28 journal rows are filled with what / why / what-breaks answers as of 2026-11-26.
