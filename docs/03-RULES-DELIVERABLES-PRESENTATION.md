# 03 — Rules, Deliverables & Presentation

> Everything the brief says about *how* the project is judged and handed in, turned into actions. Pair with `docs/04-SCORESHET-AND-BONUS.md` (points) and `docs/05-CODE-UNDERSTANDING-RULES.md` (being able to explain it).

---

## 1. The rules — verbatim, and what each means for me

| Rule (from the brief) | What it actually means in practice | Failure cost |
|---|---|---|
| "This is an **individual** project." | my own repo, my own code, my own explanation | 0 points for **both** students if copied |
| "Use only Node.js and Express 5. **No database, no front-end framework**." | dependencies = `express` + `nodemon` only; data in an array; no HTML/CSS/React | instant violation of a stated rule |
| "You may read documentation and class examples, but you must **understand and explain every line** you submit." | the explainability drill in `docs/05` §6 must pass before submission | demo/Q&A points, and credibility |
| "**Copied projects get 0 points for both students.**" | do not share files, do not accept files, do not copy a public repo | 0 |
| "You may use **AI tools to ask questions**, but you must be able to explain your code during the Q&A. If you can't, points are deducted." | using AI to learn is allowed; submitting code I cannot explain is not. If asked directly, say honestly that I used the docs/AI to learn and then prove the understanding by answering | deductions on #10 (10 pts) |
| "**Different theme** per student, first come first served." | confirm `Library` is not taken before writing code; otherwise swap (§16 of `docs/02`) | rework, not a rule break |
| "Deadline and submission link **to be announced**." | check the announcement daily; record the date in `docs/STATUS.md` the same day | −10 per day late, rejected after 3 days |

---

## 2. What I submit

| # | Item | Exact form |
|---|---|---|
| 1 | Code | **public GitHub repo link** *or* a **`.zip` of the project folder without `node_modules`** |
| 2 | `README.md` | my name, NIM, theme, how to run the project, the list of routes |
| 3 | `screenshots/` | a screenshot of **each route** tested in Postman or Thunder Client |

**Naming:** the folder (and repo) is `midterm-<nim>-<name>` — e.g. `midterm-20250040225-mohammad-istahad-alam-chowdhury`.
Inside it: `index.js`, `middleware.js`, `routes/`, `package.json`, `README.md`, `screenshots/`, `.gitignore`. `docs/`, `blueprint/`, `AGENTS.md` are optional meta — safe to exclude from a zip, harmless in a repo.

---

## 3. Deliverable checklist (tick before submitting)

- [ ] `README.md` — name, NIM, theme, how to run, **all** routes in a table, error format, bonus routes
- [ ] `screenshots/` — the 14 required images (rows 1–14 of §5) plus rows 15–19 if the bonus is built
- [ ] `node_modules/` absent from the repo/zip; `.gitignore` committed
- [ ] `package-lock.json` committed (proves Express 5)
- [ ] Fresh-clone test passed: copy to an empty folder → `npm install` → `npm run dev` → `GET /` works
- [ ] Repo is **public** (open the link in a private browser window to check)
- [ ] Folder named `midterm-<nim>-<name>`
- [ ] Demo rehearsed 3× and the Q&A drill (§7) answered out loud
- [ ] Deadline recorded; submitted **before** it

---

## 4. `README.md` — required content and a working template

The brief requires four things. The template below has all four plus the extras that earn the README/screenshot points and document the bonuses.

```markdown
# Library REST API — Midterm Project ExpressJS

**Name:** Mohammad Istahad Alam Chowdhury
**NIM:** 20250040225
**Theme:** Library (`/books`) — bonus second resource: Authors (`/authors`)

A small REST API built with Node.js and Express 5 that manages library books.
Data is stored in a JavaScript array (no database).

## How to run
    npm install
    npm run dev          # nodemon, restarts on save
    # or: npm start
Server: http://localhost:3000   (override with PORT=<port>)
Protected routes need the header:  x-api-key: library-secret-2026

## Routes
| No | Method | Path | Description | Success | Errors | Auth |
|----|--------|------|-------------|---------|--------|------|
| 1 | GET | / | Welcome message (name + theme) | 200 | — | no |
| 2 | GET | /books | List all books | 200 | — | no |
| 3 | GET | /books/:id | Get one book | 200 | 404 | no |
| 4 | POST | /books | Add a book (id generated automatically) | 201 | 400 | no |
| 5 | PUT | /books/:id | Update a book | 200 | 400, 404 | no |
| 6 | DELETE | /books/:id | Delete a book | 200 | 401, 404 | yes |
| 7 | GET | /books/category{/:name} | Filter by category; no name = all books | 200 | — | no |
| 8 | GET | /files/*path | Show the wildcard path as an array | 200 | — | no |
| 9 | any | unknown URL | 404 from the custom 404 handler | — | 404 | no |
| B1 | GET | /books/search?title=&author=&category=&available= | Search books | 200 | 400 | no |
| B2 | GET/POST | /authors, /authors/:id (PUT, DELETE) | Second resource (bonus) | 200/201 | 400,401,404 | DELETE yes |

## Examples
POST /books
    { "title": "Bumi Manusia", "author": "Pramoedya Ananta Toer",
      "year": 1980, "category": "Novel", "available": true }

DELETE /books/6  ->  header x-api-key: library-secret-2026

## Error format (same for every error)
    {
      "success": false,
      "error": { "code": "NOT_FOUND", "message": "Book with id 99 not found",
                 "status": 404, "path": "/books/99", "method": "GET",
                 "timestamp": "2026-11-26T05:30:12.345Z" }
    }
codes: VALIDATION_ERROR (400), INVALID_JSON (400), UNAUTHORIZED (401),
       NOT_FOUND (404), ROUTE_NOT_FOUND (404), INTERNAL_ERROR (500)

## Project structure
    index.js         boot order: express.json -> logger -> routes -> notFound -> errorHandler
    middleware.js    AppError, logger, requireAuth, notFound, errorHandler
    routes/books.js  books data array + all /books routes
    routes/authors.js bonus: authors data array + /authors routes
    screenshots/     one screenshot per route

## Screenshots
See the `screenshots/` folder — one image per route and per error case.
```

Keep it short, factual, and **only describe routes that really work**.

---

## 5. Screenshots — exact list and naming

Take them in Postman (or Thunder Client), with the request **and** the response (status + JSON body) visible in the same frame.

| # | File name | Shows |
|---|---|---|
| 1 | `01-GET-root-200.png` | welcome with name + theme |
| 2 | `02-GET-books-200.png` | full list |
| 3 | `03-GET-books-1-200.png` | one book |
| 4 | `04-GET-books-99-404.png` | unknown id → envelope 404 |
| 5 | `05-POST-books-201.png` | body **without** id → 201 with new id |
| 6 | `06-POST-books-400.png` | empty/invalid body → 400 |
| 7 | `07-PUT-books-2-200.png` | update |
| 8 | `08-PUT-books-999-404.png` | update unknown → 404 |
| 9 | `09-DELETE-books-6-200.png` | with `x-api-key` → 200 |
| 10 | `10-DELETE-books-5-401.png` | without header → 401 |
| 11 | `11-GET-books-category-200.png` | no value → all books |
| 12 | `12-GET-books-category-novel-200.png` | value → filtered |
| 13 | `13-GET-files-wildcard-200.png` | `path` array |
| 14 | `14-GET-unknown-url-404.png` | custom 404 handler |
| 15 | `15-GET-books-search-title-200.png` | bonus: `?title=laskar` |
| 16 | `16-GET-books-search-empty-400.png` | bonus: no query → 400 |
| 17 | `17-GET-authors-200.png` | bonus: second resource |
| 18 | `18-POST-authors-201.png` | bonus: create author |
| 19 | `19-DELETE-authors-1-401.png` | bonus: protected delete |
| 20 | `20-error-envelope-four-cases.png` | optional: 400/401/404/404 side by side |

Rules for screenshots: readable zoom (not a full-desktop blur), filename states method + path + status, no personal secrets visible, and the token header visible on the 200 DELETE.

---

## 6. The 5-minute demo script

Pre-flight (before the class, not during the 5 minutes): `npm install` already run, `npm run dev` running, Postman open with the `books` folder and `token` env, terminal font large, screenshots folder open as a backup.

| Time | Do | Say |
|---|---|---|
| 0:00–0:20 | Show terminal: `npm install`, `npm run dev` | "Library REST API, Node.js + Express 5, data in an array. Server is on port 3000." |
| 0:20–0:40 | Show the folder tree | "`index.js` boots, `middleware.js` holds the four middlewares, `routes/books.js` holds the data and the resource routes — that's the structure the brief requires." |
| 0:40–0:55 | `GET /` | "Welcome route: my name, NIM and theme." |
| 0:55–1:15 | `GET /books`, `GET /books/1` | "List, then one item by route parameter." |
| 1:15–1:55 | `POST /books` valid (no `id` in the body) | "201, and the id comes from the server — it is generated and never reused, the user never types an id." |
| 1:55–2:15 | **ERROR 1 — `POST /books`** with an empty or invalid body | "**400** — `if/else` validation, and the message names the field that failed." |
| 2:15–2:35 | `PUT /books/2` | "200 with the updated object." |
| 2:35–3:05 | **ERROR 2 — `DELETE /books/5`** without the header, then `DELETE /books/6` with it | "**401** without `x-api-key`, 200 with it. `requireAuth` guards only the DELETE." |
| 3:05–3:25 | **ERROR 3 — `GET /books/99`**, then `GET /nope` | "**404** for an unknown id — thrown inside an async handler — and the same envelope for an unknown URL, from my own 404 middleware." |
| 3:25–3:45 | `GET /books/category`, then `/books/category/Novel` | "The optional `{}` part: without the name it returns everything, with it, one category." |
| 3:45–4:00 | `GET /files/docs/2026/report.pdf` | "Named wildcard `*path` — Express 5 gives the segments back as an array." |
| 4:00–4:15 | Bonus, if time allows: `GET /books/search?title=laskar`, `GET /authors` | "Query-string search, and a second resource with its own router." |
| 4:15–5:00 | Open `index.js`, point at each block | "Order: body parser, logger, welcome, wildcard, routers, notFound, error handler last with four parameters — because Express runs `app.use` top to bottom and only an arity-4 function is treated as an error handler." |

**All three mandated errors are scripted on purpose** (400 at 1:55, 401 at 2:35, 404 at 3:05). If time is short: drop the bonus row first, then tighten the tree and `GET /books` rows — never drop a scripted error row and never drop the `index.js` explanation.

---

## 7. Q&A drill — 18 likely questions with model answers

Answer in one or two sentences, then stop. Being short and correct beats rambling.

1. **Why is `express.json()` first?** — It parses a JSON body into `req.body`; without it, `req.body` is `undefined` in POST/PUT because later handlers never see parsed data.
2. **Why is the error handler last, and why four parameters?** — Express runs `app.use` in order, so the handler must sit after every route to catch their errors; Express identifies error handlers by arity, so it must declare `(err, req, res, next)` — all four, even if `next` is unused.
3. **What if you put `notFound` before the routes?** — Every request would be turned into a 404 before reaching a route; nothing would ever work.
4. **Why is `/books/category{/:name}` declared before `/books/:id`?** — Express matches in declaration order; `:id` would match `"category"` as an id and route #7 would never run.
5. **How is a new `id` generated?** — A counter seeded once from the highest existing id, then incremented on every create. ids the client sends are ignored, and a deleted id is never handed to a different item, so numbers can have gaps but never recycle.
6. **Why `express.Router()` instead of `app.get` in `index.js`?** — Modular routing: each resource keeps its own file and is mounted with `app.use('/books', booksRouter)`, so `index.js` stays a boot file and resources can be added without touching each other.
7. **What does `next()` do, and `next(err)`?** — `next()` hands control to the next middleware/route; `next(err)` skips normal middleware and jumps to the error handler.
8. **Where is the data stored? What happens on restart?** — A `const` array in `routes/books.js`; edits live in memory only and reset when the server restarts — that is the assignment's constraint, not a bug.
9. **Difference between 400, 401, 404 and 500?** — 400 the client sent invalid data, 401 the request lacks valid credentials, 404 the resource/URL does not exist, 500 my server failed unexpectedly.
10. **Why is `getBook` `async`?** — So `throw` becomes a rejected promise, and Express 5 forwards rejections to the error handler instead of crashing the process.
11. **`req.params` vs `req.query` vs `req.body`?** — Params come from the route pattern (`:id`), query from the URL after `?`, body from the parsed JSON payload.
12. **Why is `req.params.path` an array?** — In Express 5 a named wildcard `*path` captures the remaining segments split by `/`, so `/files/a/b.pdf` → `["a","b.pdf"]`; the brief asks to show it as an array.
13. **Why doesn't 401 need a try/catch?** — `requireAuth` calls `next(new AppError(...))` itself; errors passed to `next` go straight to the error handler.
14. **How would you add a real database?** — Replace the array with a model/repository in `routes/books.js` and `await` its calls; the routes, status codes and error envelope stay the same — the array is the only swap point.
15. **Why does `GET /books/category/nonsense` return 200 and not 404?** — It is a filter, not a lookup; an empty result set is a valid answer. 404 is reserved for a specific item that does not exist.
16. **Why is `requireAuth` only on DELETE?** — The requirement is to protect the delete; putting it on the whole router would also block GET/POST and break the other routes.
17. **Is the token secure?** — No. It is a hardcoded demo token compared from a header, to demonstrate middleware and 401; real auth needs hashed credentials, sessions or signed tokens.
18. **What happens if two people submit the same code?** — The brief gives both students 0; that is why the project is individual and why I can explain every line of mine.

---

## 8. Speaking rules for the demo

- **Never** say "the AI wrote this" as an explanation of *how it works*. If asked whether I used AI, answer honestly: "I used the documentation and AI to learn; here is my explanation of the code" — then explain. The graded thing is whether I can explain it.
- Never say "I don't know" and stop: say what I *do* know, then reason out loud about the rest.
- Never say "it should work"; instead: "it returns 201 with the new id — let me show you".
- Name the status code out loud for every request before sending it: "this one is a 400".
- When an error appears: read the `code` and `message` from the envelope out loud — the envelope is a feature, not a failure.
- Keep the terminal visible; a printed log line per request is the logger criterion made visible.
- If something breaks: `Ctrl+C` then `npm run dev` again in the second terminal, and narrate "nodemon restarts the server" — do not debug silently for 30 seconds.

---

## 9. Deadline, penalties, and the risk list

| Risk | Penalty | Prevention |
|---|---|---|
| Late submission | −10/day, rejected after 3 days | record the announced deadline in `docs/STATUS.md` immediately; submit one day early |
| Server crashes in the demo and cannot restart | −10 | run the §15 stress list of `docs/02` before the demo; second terminal ready; `npm run dev` from a clean install |
| Copied work | 0 for both | own code, own explanations |
| `node_modules` submitted | loses setup points | `.gitignore`, check the zip listing |
| Missing README/screenshots | loses up to 5 | §3 checklist |
| Unannounced deadline discovered late | catastrophic | check the class channel daily until announced |

---

## 10. Final submission sequence

**T−1 day**
1. Fresh-clone test: copy the project (without `node_modules`) to an empty folder → `npm install` → `npm run dev` → run all 15 rows of the test matrix.
2. Re-take any outdated screenshot; re-read `README.md` against the real routes.
3. Zip check (if zipping): open the zip, confirm **no** `node_modules`, confirm `README.md`, `screenshots/`, `package.json` are inside.
4. Rehearse the demo once end to end with a timer.

**T−2 hours**
5. Close heavy apps; free port 3000; re-run `npm install`; keep Postman open on the collection.
6. Read the §7 Q&A answers out loud once.

**T−10 minutes**
7. `npm run dev` running, terminal font large, `GET /` already loaded once.
8. `index.js` open in the editor, scrolled to the `app.use` block, ready for the closing explanation.
