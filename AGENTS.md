# Library REST API: agent rules

Midterm Project ExpressJS — individual submission, graded against a published 100-point scoresheet (`docs/04`).
Owner: Mohammad Istahad Alam Chowdhury (20250040225) · Theme: Library, resource `/books` (+ `/authors` bonus).

## Orientation
Read `docs/STATUS.md` first, then the story in `blueprint/stories/` for the work at hand and the contracts in `blueprint/01-contracts.md`. Checkpoints and evidence live in `docs/01`; the lecturer's criteria in `docs/04`.
After implementing, record verification in the story and update `docs/STATUS.md` when progress or blockers change. Add a decision record under `docs/decisions/` for a consequential choice.

## Routing
- **No UI surface.** This project is an API only — no marketing site, app, admin or mobile. No UI skill and no Brand System apply. If the owner ever adds a UI, record `ui-frontbyclaude` or `ui-frontbyglm` and a Brand System path here **before** the first UI commit.
- Planning, features, or "what is next": use the `project-blueprint` skill (feature workflow for a new capability, opportunity scan at milestone boundaries).
- Understanding questions ("why does this line exist"): follow `docs/05` — the journal row gets filled before the next unit starts.
- Unsure which: ask one short question.

## Stack and conventions
Node.js ≥ 18 · **Express 5** · plain JavaScript with **CommonJS** (`require` / `module.exports`) · no database, no build step, no TypeScript.
Dependencies: `express` (runtime) and `nodemon` (dev) only. Justify any other dependency in the story before installing it.
Folder layout is fixed by the brief: `index.js`, `middleware.js`, `routes/books.js` (+ `routes/authors.js` for the bonus), `package.json`, `README.md`, `screenshots/`. Meta material stays in `docs/`, `blueprint/`, `AGENTS.md`.
Style: 2-space indent · `camelCase` variables, `PascalCase` classes (`AppError`) · arrow functions · `const`/`let`, never `var` · template literals for messages · one short "why" comment per section, never a "what" comment.
Contracts in `blueprint/01-contracts.md` (detail in `docs/02` §7–§14) guide every change. Investigate drift between code and contract instead of assuming the document is right. Discuss material contract changes before implementing them.

## Build in vertical slices
Follow the milestones in `blueprint/03-milestones.md` (M1 scaffold → M6 evidence). One runnable, verified slice at a time; never a half-file. Do not start the bonus (M5) before path matching and the error pipeline pass the stress list (M4).

## Advice before implementation
Assess the owner's proposal independently. If a materially better option changes points, cost, complexity or demo risk, say so with the alternative and a recommendation before writing code. Do not agree to please, do not object for effect. Once the owner chooses with the tradeoffs understood, implement it.

## Quality gate (proportionate to a graded course API)
- `npm install` then `npm run dev` starts clean, with no path/deprecation warnings.
- The touched rows of `docs/02` §15 return the documented status **and** envelope.
- The six stress rows of `docs/02` §15 leave the process alive.
- After any change to routes or middleware: re-run the affected matrix rows **and** one error path; retake any screenshot the change invalidated.
- The Q&A is graded, so a change is not done until its `docs/05` journal row can be answered aloud (what / why / what breaks without it).
- Never claim a check that was not run. Record commands and results in the story.

## Safety
- The `x-api-key` token is a **demo** credential for the middleware requirement, not security. Never present it as authentication in the README or the demo; say what it is.
- Validate every input at the route boundary (`typeof`, range, non-empty) and never trust a client-supplied `id`.
- One error producer (`errorHandler`); no route writes its own error JSON; stack traces stay in the server log, never in a response body.
- No secrets in the repo; no `.env` committed; `node_modules` never committed or zipped.
- No database, no additional runtime dependency, no front-end framework — these are explicit assignment rules, not preferences.
- Do not commit, push or deploy unless asked.

## Environment (this machine)
PowerShell resolves bare `node`/`npm` to 0-byte stubs in `C:\Windows\System32`. Always run them as `cmd /c "npm install"` / `cmd /c "npm run dev"`, or call `D:\nodejs\npm.cmd` explicitly. If a node command returns empty output or a bare exit 1, suspect the stub and retry through `cmd /c`.

## Done means
Acceptance criteria met · quality gate passed · evidence recorded in the story · `docs/05` journal filled · relevant boxes in `docs/01` and `docs/04` ticked · `docs/STATUS.md` updated.

## Approval points
The five planning documents plus this blueprint are the agreed scope. **Writing application code (M1 onward) starts only after the owner's go-ahead**, and the owner confirms the theme is still unclaimed. Within an approved milestone, proceed through routine steps without asking again. Return to the owner for a material scope change (new dependency, new route outside the brief, dropping a requirement), an unresolved consequential choice, or anything irreversible.
