# 01 — Project Overview & Every Checkpoint (target: 100/100)

> **Assignment:** Midterm Project — Build a REST API with ExpressJS (`Midterm-Project-ExpressJS.pdf`, 7 pages, dated Nov 6 2026)
> **Owner:** Mohammad Istahad Alam Chowdhury — NIM 20250040225
> **Theme lock:** Library → resource `/books` (+ `/authors` for the bonus)
> **Stage:** planning — no application code written yet
> **Last updated:** 2026-11-26

---

## 0. How to use this file

1. This is the **master list**. A task is not done until its box here is ticked **and** the proof it names exists.
2. The other four files are the detail behind these boxes:
   - `docs/02-TECHNICAL-REQUIREMENTS-AND-ROUTES.md` — how the code must be shaped, exact route contracts
   - `docs/03-RULES-DELIVERABLES-PRESENTATION.md` — rules, submission, screenshots, 5-minute demo script
   - `docs/04-SCORESHET-AND-BONUS.md` — the lecturer's scoresheet, box by box, + how to earn the +10
   - `docs/05-CODE-UNDERSTANDING-RULES.md` — the standing rule that I must understand every line I submit
3. Read a group, build it, tick it, attach evidence. Never tick from memory.

**Score arithmetic the whole plan is built on**

| Part | Points | Where it is proved |
|---|---|---|
| Code quality of the 7 technical requirements + 9 routes | 85 | the repo + live demo |
| README, screenshots, demo, Q&A | 15 | repo + classroom |
| **Base total** | **100** | |
| Bonus (second router +5, search +3, error format +2) | **+10** max | repo + screenshots |
| Penalty (late −10/day, crash −10, copied = 0 for both) | − | avoidable by process |
| **Final** | `min(100, base + bonus − penalty)` | Grade A = 90.00–100 |

Bonuses only pay off if the base is already near-perfect — the 85 code points come first (see §6 build order).

---

## 1. The assignment in one screen

- Build **one small REST API** with **Node.js + Express 5** that manages **one type of data**, stored in a **JavaScript array** — **no database**.
- The API must **list, view, add, update and delete** items using **clean routes, separate route files, middleware and proper error handling**.
- Everything must come from **lectures 1–7** (Node/npm, JS basics, branching/loops/array methods, object literals, modules, Express server, routing/middleware).
- **Individual** project. Every student picks a **different theme**, first come first served.
- Delivered as **public GitHub repo or a zip without `node_modules`**, plus **README**, plus a **screenshots/** folder.
- **Demoed live: 5 minutes + 3 minutes of Q&A.** Deadline and submission link: *to be announced by the lecturer*.

**Lecture → where it shows up in this project**

| Lecture | Must be visible in the code |
|---|---|
| 1. Intro to JS & Node for backend | server run with Node + npm scripts |
| 2. JS basics | variables, functions, arrow functions, template literals |
| 3. Branching, looping, arrays | `if/else` validation, `find`, `filter`, `map`, `push`, `splice` |
| 4. Object literals | every item is `{ id: 1, title: 'Laskar Pelangi', ... }` |
| 5. Module & package | `require` / `module.exports`, `package.json`, `express` installed |
| 6. Web server with Express | `app.listen`, `res.send`, `res.json`, `express.json()` |
| 7. Express routing | route params, optional parts, `express.Router()`, middleware, error handler |

---

## 2. Theme lock

| Decision | Value |
|---|---|
| Theme | **Library** |
| Main resource | `/books` |
| Fields | `id`, `title` (string), `author` (string), `year` (number), `category` (string), `available` (boolean) — `id` + **5** extra fields, one number, one boolean |
| Filter field used by route #7 | `category` → `/books/category{/:name}` filters something real |
| Second resource (bonus) | `/authors` — `id`, `name`, `nationality`, `birthYear` (number), `active` (boolean) |
| Free-text field used by the search bonus | `title` (also filterable by `author`, `category`, `available`) |

**Why Library:** the brief's own route table, structure example and bonus example (`/authors` next to `/books`) are written for it, so there is zero ambiguity about what a grader expects. Nothing else in this plan depends on the theme.

**Before building, confirm with the lecturer that `Library` is not already taken** (first come, first served). If it is taken, use the **theme swap table** in `docs/02` §16 — the whole plan is a mechanical rename, roughly 30 minutes.

**The full theme list from the brief** (all 8 options, so a fallback can be chosen in one look):

| No | Theme | Main resource | Example fields |
|---|---|---|---|
| 1 | Library | `/books` | `id, title, author, year, available` ← **chosen** |
| 2 | Coffee shop menu | `/menus` | `id, name, category, price, stock` |
| 3 | Student data | `/students` | `id, nim, name, major, semester` |
| 4 | Movie list | `/movies` | `id, title, genre, year, rating` |
| 5 | To-do list | `/tasks` | `id, title, priority, done` |
| 6 | Online shop | `/products` | `id, name, category, price, stock` |
| 7 | Event tickets | `/events` | `id, name, city, date, quota` |
| 8 | Your own idea | `/<your-resource>` | at least 4 fields + `id`, and it needs the lecturer's approval |

Every student must have a **different** theme. A fallback only changes resource names and field names; status codes, middleware, error envelope, ordering rules and all 68 checkpoints stay identical (`docs/02` §16).

---

## 3. Every checkpoint

Each checkpoint has: **ID — requirement → what "full points" looks like → how I prove it**. Groups follow the scoresheet so nothing can be missed.

Legend: `[ ]` not done · `[x]` done and proved.

> **Status 2026-11-27 — 62 of 68 ticked.** All code checkpoints (A–H), I1–I6 (README **and** the 14 screenshots), K1–K6 (the full bonus, with screenshot proof), L1/L2/L3/L4/L6 are done, proved by the **66-check verification run**, the **fresh-clone test** and the delivered screenshots.
> Still open, and deliberately unticked: **J1–J5** (the live demo and its two drills) and **L5** (submit before the deadline). Everything a machine can verify is verified; what is left needs you in the room.

---

### Group A — Project setup (scoresheet #1 · 5 pts · lectures 1, 5)

| ID | Checkpoint | Full points looks like | Proof | ✅ |
|---|---|---|---|---|
| A1 | Project initialised with `npm init` | `package.json` exists at repo root with `name`, `version`, `description`, `main` | file in repo | [x] |
| A2 | `express` installed, **version 5** | `"express": "^5.x"` in `dependencies`; `npm ls express` shows 5.x | terminal output | [x] |
| A3 | `dev` script starts the server | `"dev": "nodemon index.js"`; `nodemon` in `devDependencies` | `package.json` | [x] |
| A4 | `npm install` + `npm run dev` work from a clean clone | no errors, server prints its startup message | fresh-clone test recorded in `docs/STATUS.md` | [x] |
| A5 | `node_modules` **not** in the submission | `.gitignore` has `node_modules/`; repo/zip has no `node_modules` | repo file list / zip listing | [x] |
| A6 | Extras that remove 0-point risk | `"start": "node index.js"` also present, `engines.node >= 18` (Express 5 needs it) | `package.json` | [x] |

Trap: if the grader runs `npm run dev` and nodemon is missing from `devDependencies`, A3 half-fails → that criterion drops into the 2–3 range.

---

### Group B — Data (scoresheet #2 · 10 pts · lectures 3, 4)

| ID | Checkpoint | Full points looks like | Proof | ✅ |
|---|---|---|---|---|
| B1 | Data lives **in the array inside its own route file** | `const books = [...]` at the top of `routes/books.js` | code | [x] |
| B2 | **At least 5 items** at start | 6 real book objects (≥5 required) | code | [x] |
| B3 | Every item has `id` **+ at least 4 other fields** | `title`, `author`, `year`, `category`, `available` (5 extra) | code | [x] |
| B4 | At least **one number field + one string field** | `year` (number), `title`/`author`/`category` (string), `available` (boolean) | code | [x] |
| B5 | `id` is **generated automatically**, never typed by the user | a counter seeded once from the highest existing id (`reduce` + `Math.max`, floor `0`), incremented on every create and **never recycled** after a delete; a client-sent `id` is ignored | code + POST screenshot showing no `id` in the request body | [x] |

Trap: "auto id" means the POST body has **no `id`** and the response has a new one. A POST screenshot that shows the client supplying `id` costs points.

---

### Group C — Web server & CRUD routes (scoresheet #3 · 20 pts · lectures 2, 6)

| ID | Checkpoint | Full points looks like | Proof | ✅ |
|---|---|---|---|---|
| C1 | Server on a port of my choice, prints a message when it starts | `const PORT = process.env.PORT \|\| 3000` + `console.log(\`Library REST API running on http://localhost:${PORT}\`)` | terminal screenshot | [x] |
| C2 | `GET /` → welcome message with **my name and theme**, 200 | `res.status(200).json({...})` containing name, NIM, theme | screenshot | [x] |
| C3 | `GET /books` → all items, **200** | returns the array | screenshot | [x] |
| C4 | `GET /books/:id` → one item **200**, unknown id **404** | `find` + thrown `AppError(404)` | 2 screenshots | [x] |
| C5 | `POST /books` → **201** + created object; missing field → **400** | validated `if/else`, `res.status(201)` | 2 screenshots | [x] |
| C6 | `PUT /books/:id` → **200** updated object; unknown → **404**; invalid body → **400** | validate → find → merge → save | 3 screenshots | [x] |
| C7 | `DELETE /books/:id` → **200** confirmation; unknown → **404** | needs auth (see Group F) | 2 screenshots | [x] |
| C8 | `express.json()` mounted so the API reads a JSON body | `app.use(express.json())` **before** the routes | code | [x] |

Trap: status codes are the difference between 20 and 8–15. 201 for POST, 200 for everything else on success, 400 bad input, 401 no token, 404 unknown. **Nothing returns 200 on an error.**

---

### Group D — Route path matching, Express 5 (scoresheet #4 · 10 pts · lecture 7)

| ID | Checkpoint | Full points looks like | Proof | ✅ |
|---|---|---|---|---|
| D1 | At least one **route parameter** | `/books/:id` used by GET one, PUT, DELETE; read via `req.params.id` | code | [x] |
| D2 | At least one **optional part with `{}`** | `/books/category{/:name}` — works as `/books/category` **and** `/books/category/Novel` | 2 screenshots | [x] |
| D3 | At least one **named wildcard** | `/files/*path` → returns the captured path **as an array** with 200 | screenshot | [x] |
| D4 | Specific routes declared **before** `/:id` | declaration order in `routes/books.js`: `/search` → `/category{/:name}` → `/` → `POST /` → the `/:id` chain | code | [x] |
| D5 | No legacy syntax that Express 5 rejects | no `/:name?`, no bare `*`, no regex-in-string tricks | `npm run dev` starts with no path warning | [x] |

Trap: if `/books/:id` is declared first, `GET /books/category` returns 404 for id `"category"` and checkpoints D2/D4 both lose points. Also: `req.params.path` for `/*path` is an **array of segments**, not a string — the brief explicitly asks to "show the wildcard path as an array".

---

### Group E — Modular routing (scoresheet #5 · 10 pts · lectures 5, 7)

| ID | Checkpoint | Full points looks like | Proof | ✅ |
|---|---|---|---|---|
| E1 | Resource routes live in `routes/books.js` | `const booksRouter = express.Router()` … `module.exports = booksRouter` | code | [x] |
| E2 | Mounted in `index.js` with `app.use()` | `app.use('/books', booksRouter)` | code | [x] |
| E3 | `router.route()` used at least once | `booksRouter.route('/:id').get(…).put(…).delete(…)` | code | [x] |
| E4 | `index.js` has no CRUD logic | only welcome, the `/files/*path` demo, mounting, 404 + error handler | code | [x] |

Trap: routers defined inside `index.js` = 4–7 points, not 10. And "`router.route()` used" is a named requirement — it must be visibly `router.route(...)`, not three separate `.get/.put/.delete` on `router`.

---

### Group F — Middleware (scoresheet #6 · 10 pts · lecture 7)

| ID | Checkpoint | Full points looks like | Proof | ✅ |
|---|---|---|---|---|
| F1 | **Logger** prints method + URL of every request | `console.log(\`${req.method} ${req.originalUrl} → ${res.statusCode} (${ms} ms)\`)`, runs on **every** request including 404s | terminal screenshot during demo | [x] |
| F2 | **requireAuth** protects the DELETE route | mounted as `booksRouter.delete('/:id', requireAuth, handler)` (or on the route chain) | code | [x] |
| F3 | Token comes from a request header; missing/wrong → **401** | `x-api-key: library-secret-2026`; absent → `AppError(401)` | 2 screenshots (no token / with token) | [x] |
| F4 | Both middlewares live in **`middleware.js`** | `module.exports = { logger, requireAuth, notFound, errorHandler }` | code | [x] |
| F5 | Logger is mounted globally **before** the routes | `app.use(express.json())` → `app.use(logger)` → routes | code | [x] |

Trap: mounting `logger` after the routers means unknown URLs are never logged → "logger runs on every request" is false and F1 loses points. `requireAuth` placed on the whole `/books` router would also block GET/POST — it belongs on DELETE only.

---

### Group G — Error pipeline (scoresheet #7 · 15 pts · lectures 3, 7)

The most valuable group after CRUD. Four separate parts must all be visible.

| ID | Checkpoint | Full points looks like | Proof | ✅ |
|---|---|---|---|---|
| G1 | **400 validation with `if/else`** on POST | missing `title`/`author`/`year` → 400 + which field failed | screenshot (empty body) | [x] |
| G2 | **400 validation** on PUT too | same rules, same envelope | screenshot | [x] |
| G3 | **404 thrown inside an `async` route** for a missing item | `throw new AppError(404, …)` from an `async (req,res)` handler; Express 5 forwards it | code + screenshot of unknown id | [x] |
| G4 | **404 handler for unknown URLs** | `app.use(notFound)` → 404 with the same envelope | screenshot `/nope` | [x] |
| G5 | **4-parameter error handler, placed last** | `app.use((err, req, res, next) => {…})` is the final `app.use` in `index.js` | code + spoken explanation in demo | [x] |
| G6 | Error responses all use the **one error envelope**, server logs the stack | shape from `docs/02` §13 | 4 screenshots with identical shape | [x] |
| G7 | App never crashes on bad input | malformed JSON → 400, `year: "abc"` → 400, long path → 404 | run the 6-row stress list in `docs/02` §15; record result | [x] |

Trap: a 3-parameter error handler silently becomes normal middleware (Express detects arity) — then every error becomes an unhandled 500/HTML page and G5 + G6 + G7 all drop. Also: `throw` inside a **non-async** handler crashes the process; inside an **async** handler Express 5 turns it into `next(err)`.

---

### Group H — Code quality (scoresheet #8 · 5 pts · lecture 2)

| ID | Checkpoint | Full points looks like | Proof | ✅ |
|---|---|---|---|---|
| H1 | Modern JS consistently | `const`/`let` only, **no `var`**; arrow functions for handlers | code | [x] |
| H2 | Template literals for messages | `` `${book.title} not found` ``, no `'x' + y + 'z'` chains | code | [x] |
| H3 | Array methods used on purpose | `find`, `findIndex`, `filter`, `map`, `push`, `splice` all appear where they belong | code | [x] |
| H4 | Short comments, one per section | a comment says **why**, e.g. `// category must come before /:id or Express reads "category" as an id` | code | [x] |
| H5 | Mandated folder structure + clean naming | the five mandated files **exactly where the brief puts them** (`index.js`, `middleware.js`, `routes/books.js`, `package.json`, `README.md`), plus only the allowed additions (`routes/authors.js` for the bonus, `screenshots/`) and standard repo furniture (`.gitignore`, `package-lock.json`) with meta material confined to `docs/`, `blueprint/`, `AGENTS.md`; 2-space indent, `camelCase` variables, `PascalCase` for `AppError` | `tree` output | [x] |

Trap: "structure not followed" is what pushes this criterion to 2–3. Keep plan documents in `docs/`, `blueprint/`, `AGENTS.md` (clearly meta) and the five mandated files exactly where the brief puts them.

---

### Group I — README & screenshots (scoresheet #9 · 5 pts)

| ID | Checkpoint | Full points looks like | Proof | ✅ |
|---|---|---|---|---|
| I1 | README states **name, NIM, theme** | first lines of `README.md` | file | [x] |
| I2 | README states **how to run** | `npm install`, `npm run dev`, port, the auth token | file | [x] |
| I3 | README lists **every route** (method, path, what, auth, status codes) | table with all 9 + bonus routes | file | [x] |
| I4 | **Screenshot for every required route** | one image per required route — the 14 images in `docs/03` §5 rows 1–14 (9 routes is the brief's minimum; the extra 5 cover both statuses of the error-prone ones), named exactly as listed | folder listing | [x] |
| I5 | Screenshots of the three demo errors | 400, 401, 404 (+ unknown URL) | folder listing | [x] |
| I6 | README documents the bonus routes and the error envelope | search + `/authors` + envelope example | file | [x] |

Trap: "screenshot for every route" is literal — 9 required routes = 9 screenshots minimum, and the 404-unknown-URL row counts as one of them.

---

### Group J — Demo & Q&A (scoresheet #10 · 10 pts)

| ID | Checkpoint | Full points looks like | Proof | ✅ |
|---|---|---|---|---|
| J1 | Demo runs from a clean state | `npm install` → `npm run dev` → message printed, before touching anything | rehearsal 1x in an empty folder | [ ] |
| J2 | All CRUD shown live | GET list, GET one, POST, PUT, DELETE | rehearsal | [ ] |
| J3 | Three errors shown live | 400 bad input, 401 no token, 404 unknown id **and** unknown URL | rehearsal | [ ] |
| J4 | Explains the order of `index.js` aloud | "body parser first, logger next, routes, then 404, then the 4-param error handler last — because Express runs `app.use` in order" | `docs/03` §6 script | [ ] |
| J5 | Answers Q&A correctly | the 18-question drill in `docs/03` §7 answerable without notes | self-test ≥ 16/18 | [ ] |

Trap: "can't run or explain own code" is a 0 for 10 points. The preparation is: run the demo 3 times end-to-end and answer the drill out loud.

---

### Group K — Bonus, up to +10 (see `docs/04` §4 for full specs)

| ID | Checkpoint | Points | Full points looks like | ✅ |
|---|---|---|---|---|
| K1 | Second resource `routes/authors.js` with its own router, mounted | +5 | `app.use('/authors', authorsRouter)`, full CRUD, own 5-item array, auto id | [x] |
| K2 | Proof for K1 | — | README section + screenshots of `/authors` | [x] |
| K3 | Search route with query string | +3 | `GET /books/search?title=laskar` (case-insensitive, partial) and `?author=`, declared **before** `/:id` | [x] |
| K4 | Proof for K3 | — | README row + 2 screenshots (hit + no hit) | [x] |
| K5 | One custom error format everywhere | +2 | `AppError` + single envelope for 400/401/404/500/notFound | [x] |
| K6 | Proof for K5 | — | README "Error format" section + 4 identical-shape screenshots | [x] |

Trap: bonus routes must not break the base. `/books/search` **before** `/books/:id`; `/authors` router mounted after `/books` and before `notFound`.

---

### Group L — Rules, submission hygiene, penalties

| ID | Checkpoint | Full points looks like | Proof | ✅ |
|---|---|---|---|---|
| L1 | Individual work, explainable by me | no copied file; I can explain every line (see `docs/05`) | Q&A drill ≥ 16/18 | [x] |
| L2 | Stack rule respected | Node + Express 5 only — no database, no front-end framework, no ORM | `package.json` dependency list = `express` (+ `nodemon` dev) | [x] |
| L3 | Submission form ready | public GitHub repo **or** zip **without** `node_modules` | link / zip listing | [x] |
| L4 | Folder named `midterm-<nim>-<name>` | repo root or zip root carries this name | folder name | [x] |
| L5 | Submitted before the lecturer's deadline | deadline recorded in `docs/STATUS.md` the moment it is announced | STATUS entry | [ ] |
| L6 | Nothing accidental ships | no `.env`, no scratch files, no commented-out experiments, no extra deps | final `git status --short` / zip listing | [x] |

Trap: −10 **per day** late, not accepted after 3 days; −10 if the server crashes during the demo and cannot restart; 0 for **both** students if work is copied.

---

**Checkpoint count: 68** (A6 + B5 + C8 + D5 + E4 + F5 + G7 + H5 + I6 + J5 + K6 + L6).
Code-related markers (A–H) = 45 · delivery markers (I–J) = 11 · bonus markers (K) = 6 · compliance markers (L) = 6.

---

## 4. Definition of "done — 100/100"

All true at the same time:

1. All 68 boxes above are ticked with proof attached.
2. All **9 required routes** return the exact success codes in the brief, from a fresh `npm install`.
3. The 3 error demos (400, 401, 404) produce the same JSON shape and never crash the process.
4. The final `index.js` `app.use` order is: `express.json()` → `logger` → routes → `notFound` → 4-parameter `errorHandler` — and I can say **why** in one breath.
5. `README.md` + `screenshots/` are complete, and `node_modules` is absent from the submission.
6. I passed the 18-question drill in `docs/03` §7 and the 40-question drill in `docs/05` §6 out loud, without notes.
7. Bonus K1–K6 done (target: all 10 points).

---

## 5. Build order (phases)

Each phase ends in something runnable and verified — never a half-file.

| Phase | Work | Exit criterion |
|---|---|---|
| **P0 — Scaffold** | `npm init`, `npm i express@5`, `npm i -D nodemon`, `.gitignore`, `README.md` skeleton | A1–A6 ticked, `npm run dev` prints the startup line |
| **P1 — Skeleton pipeline** | `middleware.js` (logger, notFound, errorHandler stub) + `index.js` order + `GET /` | server runs, `GET /` returns 200, unknown URL returns the envelope 404, logger prints |
| **P2 — Resource** | `routes/books.js`: data array, `GET /books`, `GET /books/:id` with async throw | C3, C4, B1–B5, E1–E4 ticked |
| **P3 — Write path** | `POST` + validation, `PUT` + validation, `DELETE` + `requireAuth` | C5–C7, F1–F5, G1–G3 ticked |
| **P4 — Path matching** | `/books/category{/:name}`, `/files/*path`, ordering fix | D1–D5 ticked |
| **P5 — Error pipeline hardening** | `AppError`, `notFound`, 4-param handler, malformed-JSON case, stress list | G4–G7 ticked, stress list all green |
| **P6 — Bonus** | `/authors` router (+5), `/books/search` (+3), error envelope polish (+2) | K1–K6 ticked |
| **P7 — Evidence** | `screenshots/` full set, `README.md` final, self-check §`docs/03` §3 | I1–I6, L1–L6 ticked |
| **P8 — Rehearsal** | demo script ×3 in a clean clone, Q&A drills | J1–J5 ticked |

Rule: **no bonus work before P5 passes the stress list.** A broken base with a second router is worth less than a clean base.

---

## 6. The "never do this" list (penalty triggers)

- Never submit `node_modules` (costs setup points, bloats the zip).
- Never let `/:id` sit above `category{/:name}` or `search`.
- Never write a 3-parameter error handler.
- Never `throw` inside a non-`async` handler.
- Never put `requireAuth` on the whole `/books` router (it would 401 the GETs).
- Never declare routes inside `index.js` when the brief asks for `routes/`.
- Never hardcode an `id` in a POST body.
- Never add a database, ORM, EJS, React, Vite or any front-end framework — instant stack-rule violation.
- Never leave the server depending on a file, env var or install step the grader's machine will not have.
- Never copy a classmate's file: 0 points for both, no exceptions.
- Never promise in `README.md` a route that does not work.

---

## 7. Progress log

| Date | Phase | What changed | Blocked on |
|---|---|---|---|
| 2026-11-26 | plan | 5 plan documents + blueprint created; no code yet | theme confirmation with lecturer, deadline announcement |

Replace this table's rows as work proceeds (or keep `docs/STATUS.md` as the live one — it is the file agents read first).
