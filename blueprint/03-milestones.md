# Milestones (vertical slices — each ends runnable and verified)

_Order is by risk and dependency: nothing can be demonstrated before the server boots, and the error pipeline must be real before any bonus route exists. Every milestone ends with `npm run dev` working and the affected rows of `docs/02` §15 re-run. Checkpoint IDs refer to `docs/01`._

**M1 — Scaffold and boot** · story `001` · touches: repo root
Goal: a project that installs, starts, prints its port, and serves nothing but a welcome route.
Exit: `npm install && npm run dev` clean · `GET /` → 200 with name + theme · `.gitignore` blocks `node_modules` · checkpoints **A1–A6** green.

**M2 — The request pipeline** · story `002` · touches: `index.js`, `middleware.js`
Goal: the four middlewares and the boot order are real before any resource exists — the pipeline is the part the demo grades verbally.
Exit: logger prints on every request including 404s · unknown URL → 404 envelope · a deliberately thrown error reaches the 4-parameter handler · checkpoints **F1, F4, F5, G4–G6** green.

**M3 — Books read + write** · story `003` · touches: `routes/books.js`, `index.js`
Goal: the 6 CRUD routes with the exact status codes and auto-generated ids.
Exit: matrix rows 2–9 pass · data lives only in the route file · `router.route('/:id')` used · checkpoints **B1–B5, C3–C8, E1–E4, F2–F3, G1–G3** green.

**M4 — Path matching and error hardening** · story `004` · touches: `routes/books.js`, `index.js`, `middleware.js`
Goal: the three Express 5 path patterns, the correct ordering, and a process that survives every bad input.
Exit: `/books/category{/:name}` and `/files/*path` work · ordering invariant holds · 6/6 stress rows pass with the server still up · checkpoints **D1–D5, G7** green.

**M5 — Bonus triple** · story `005` · touches: `routes/authors.js`, `routes/books.js`, `index.js`, `README.md`
Goal: +5 second router, +3 search, +2 error format — only after M4 is green.
Exit: `/authors` full CRUD · `/books/search?title=laskar` returns exactly 1 · four error screenshots byte-identical in shape · checkpoints **K1–K6** green.

**M6 — Evidence and rehearsal** · story `006` · touches: `screenshots/`, `README.md`, `docs/`
Goal: convert working code into gradeable proof, then rehearse it.
Exit: the 14 required screenshots + up to 5 bonus ones from `docs/03` §5 · README complete and truthful · fresh-clone test passed · demo rehearsed 3× · drills ≥ 16/18 and ≥ 34/40 · checkpoints **H1–H5, I1–I6, J1–J5, L1, L2, L4, L6** green (L3 and L5 — publishing the repo/zip and hitting the deadline — close in the submission step below).

---

## After M6

- **S1 — Submission logistics (closes L3 and L5):** rename the folder to `midterm-<nim>-<name>`, publish the repo public or build the zip without `node_modules`, verify the link in a private browser window, submit before the announced deadline. Runs immediately after M6 — a two-step task, not a new milestone.

## Later (outline only — do not start without the owner's decision)

- **S2 — Optional API polish** (declined in `blueprint/opportunities.md` §5): 405 handling, pagination, `/health`, correlation ids. Only if the owner asks after the midterm.

## Verification attached to every milestone

1. `npm run dev` starts clean (no deprecation/path warnings).
2. The touched rows of `docs/02` §15 return the documented status **and** envelope.
3. One deliberate error is reproduced to prove the handler still catches it.
4. `docs/05` §4 journal rows filled for every unit added.
5. `docs/STATUS.md` updated: current milestone, next step, blockers, and anything I cannot yet explain.
