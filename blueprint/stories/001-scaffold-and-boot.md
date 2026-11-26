# 001 Scaffold and boot   status: done

**Goal and user value:** a project that installs, starts, prints its port and answers `GET /` — the foundation every later checkpoint sits on, and the first thing the lecturer runs.

**Acceptance criteria (testable):**
1. `npm init` produced a valid `package.json` with `name`, `version`, `main`, `scripts`, `engines.node >= 18`.
2. `express` is a dependency at **version 5.x**; `nodemon` is a devDependency; nothing else is installed.
3. `npm run dev` starts `nodemon index.js` and prints `Library REST API running on http://localhost:3000`.
4. `GET /` returns **200** with `name`, `nim`, `theme: 'Library'`, `resource: '/books'`.
5. `.gitignore` excludes `node_modules/`; `package-lock.json` is committed.
6. Copying the project to an empty folder, then `npm install && npm run dev`, reproduces 3 and 4.

**Surfaces touched:** none (API only).
**Contracts touched:** R1 (`GET /`); `blueprint/01-contracts.md` stack rules.
**Depends on:** theme confirmation (`Library` still free) and the owner's name + NIM.
**Files likely touched:** `package.json`, `index.js`, `.gitignore`, `README.md` (skeleton).

**Risks / edge cases:** Node < 18 on the grader's machine (mitigate with `engines` + a README line) · a stray global install masking a missing dependency (verify from a clean folder) · placeholder `20250040225` accidentally submitted.

**Verification:** `npm ls express` shows 5.x · `npm run dev` output captured · `GET /` body captured · clean-folder install test · checkpoints A1–A6.

**Definition of done:** criteria met, verified from a clean folder, `docs/05` journal rows 1–4 and 10 filled, `docs/STATUS.md` updated.
**Evidence:** implemented and verified on 2026-11-26 - `docs/VERIFICATION.md` (66/66 checks; server log shows one line per request; every row of `docs/02` section 15 passed).
