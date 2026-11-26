# 006 Evidence and rehearsal   status: doing

**Goal and user value:** turn working code into gradeable proof — 15 points (README/screenshots/demo) plus the submission-hygiene checks that prevent penalties.

**Acceptance criteria (testable):**
1. `screenshots/` holds the images in `docs/03` §5 — rows **1–14 required** by the brief, rows 15–19 if the bonus is built — named exactly as listed, each showing request **and** response, with the token header visible on the 200 DELETE.
2. `README.md` carries name, NIM, theme, how to run, the full route table, the error format, the bonus routes — and describes **only** routes that actually work.
3. Fresh-clone test passes: copy without `node_modules` → `npm install` → `npm run dev` → matrix row 1 works.
4. 15/15 matrix rows and 6/6 stress rows pass in one continuous run with the server still alive at the end.
5. Demo rehearsed 3× within 5:00 with the `docs/03` §6 script; the `index.js` order explained out loud each time.
6. Drills scored: Q&A ≥ 16/18 (`docs/03` §7), understanding ≥ 34/40 (`docs/05` §6).
7. `node_modules` absent from the submission; no `.env`, no scratch files; folder named `midterm-<nim>-<name>`.

**Surfaces touched:** none (API only) — but every surface is inspected through Postman as the end user would.
**Contracts touched:** all of `blueprint/01-contracts.md` — this story is where **planned** becomes **implemented with evidence**.
**Depends on:** 001–005.
**Files likely touched:** `screenshots/`, `README.md`, `docs/STATUS.md`, `docs/04` (tick the boxes).

**Risks / edge cases:** screenshots taken before a later code change go stale — retake after the last code edit · a README listing a route that was renamed loses points · the demo failing on the venue laptop (Node version, port 3000 busy, no repo cloned) — pre-flight in `docs/03` §6 · ticking boxes from memory instead of from artefacts.

**Verification:** the checklist itself is the verification; attach the run log and the drill scores.
**Definition of done:** every box in `docs/01` and `docs/04` ticked with evidence, submitted before the deadline.
**Evidence:** automated part done - `docs/VERIFICATION.md` (66/66). Still pending: screenshots, fresh-clone test, demo rehearsal, drills.
