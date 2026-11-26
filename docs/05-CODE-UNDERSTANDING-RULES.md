# 05 — Code Understanding Rules ("I must know why every line works")

> This is a **standing rule file**, not a plan. It governs how the code gets written from here on.
> The brief says: *"you must understand and explain every line you submit"* and *"if you can't [explain it], points are deducted"*. This file is how that is guaranteed instead of hoped for.

---

## 1. The prime rule

> **No line of this project exists unless I can explain, in my own words, what it does, why it is there, and what would break if I deleted it.**

If a line passes that test but the words are fuzzy, the line is not done either. "Fuzzy" is the actual failure mode of copied code — it runs, and then the Q&A exposes it.

Three things count as *not understanding*, and all three are blocked here:
1. I cannot say what the line does without reading the file.
2. I know what it does but not **why this way** instead of another way.
3. I cannot predict what happens when it is removed or reordered.

---

## 2. The three-question standard (applies to every line, function and route)

For the unit under review, answer out loud, in one sentence each:

| Question | Bad answer (do not accept) | Good answer |
|---|---|---|
| **What does it do?** | "it's the middleware thing" | "it parses the JSON body into `req.body` so POST handlers can read fields" |
| **Why here / why this way?** | "that's how it's usually written" | "it must come before the routes, because a handler that runs earlier never sees a parsed body" |
| **What breaks without it?** | "I don't know" | "`req.body` becomes `undefined`, so validation reads `undefined.title` and POST always returns 400 or 500" |

Anything short of the third column means: read the docs, ask, or rewrite the code until the answer is that clear.

---

## 3. Working rules (R1–R12)

| # | Rule |
|---|---|
| R1 | **No unexplained commit.** A commit message may not contain "wip" code I cannot narrate. |
| R2 | **Journal same day.** Every new function or route gets a row in §4 before I start the next one. Not at the end of the project. |
| R3 | **Explain out loud, to a person or a duck.** Silent reading is not verification; saying it forces the gaps into the open. |
| R4 | **Ask "why" three times.** After any AI suggestion: why this line → why not the simpler version → what if I delete it. Only then keep it. |
| R5 | **Never paste from anywhere** (classmate, repo, ChatGPT tab) without rewriting it in my own naming and journaling it. |
| R6 | **A passing test is not understanding.** "It returns 200" is behaviour; "it returns 200 because the handler pushes and responds with 201" is understanding. |
| R7 | **Comment the why, not the what.** If I cannot write the why-comment, I do not understand it yet. |
| R8 | **Re-derive from memory** at the end of each phase: close the editor, write the `app.use` order on paper, reopen, compare. |
| R9 | **No accidental code.** If I cannot name a reason for something existing, delete it (exception: the unused 4th parameter of `errorHandler`, which Express requires by arity — and I must be able to say exactly that). |
| R10 | **Read the error before changing the code.** Every red message has a class, a message and a file:line — say all three out loud first. |
| R11 | **One change at a time.** Never edit two behaviours at once; if it breaks, I must know which change did it. |
| R12 | **Honesty rule.** In the demo, never claim a behaviour I have not seen. "It should" is replaced by "it returns X — here, look". |

---

## 4. Build journal (fill one row per unit, as it is written)

**This table is the proof for demo criterion 10 and for the brief's "explain every line".** A blank row means that unit is not finished.

| # | File | Unit (function / route / block) | What it does (1 line) | Why this way (1 line) | What breaks without it | Understood (date) |
|---|---|---|---|---|---|---|
| 1 | `index.js` | `express()` | Creates the app object that owns the middleware stack and the route table | every `app.use` / `app.get` attaches to it; it is the only thing that can `listen` | nothing to attach routes to — the server cannot exist | 2026-11-26 |
| 2 | `index.js` | `app.use(express.json())` | Parses a JSON request body into `req.body` | must run before any route that reads a body, so it is the first `app.use` | `req.body` is `undefined`, so POST/PUT validation throws on every create | 2026-11-26 |
| 3 | `index.js` | `app.use(logger)` | Registers the logger for every request | mounted before the routers, so requests that match no route are logged too | unknown URLs are never logged and "logs every request" becomes false | 2026-11-26 |
| 4 | `index.js` | `GET /` | Returns name, NIM and theme | it is required route #1, and it is how the demo introduces the author of the code | route #1 fails; criterion 3 loses its first row | 2026-11-26 |
| 5 | `index.js` | `GET /files/*path` | Echoes the captured wildcard segments as an array | one-line demo of the named wildcard; kept in `index.js` so no third router file breaks the mandated tree | criterion 4 loses one of its three patterns (route #8) | 2026-11-26 |
| 6 | `index.js` | `app.use('/books', booksRouter)` | Mounts the books router under `/books` | the mount path is stripped, so the router declares `/:id` and not `/books/:id`; `index.js` stays a boot file | every `/books` request 404s | 2026-11-26 |
| 7 | `index.js` | `app.use('/authors', authorsRouter)` | Mounts the bonus router | a second resource with its own router file is the +5 bonus; mounted before `notFound` | `/authors` requests fall into the 404 handler | 2026-11-26 |
| 8 | `index.js` | `app.use(notFound)` | Turns an unmatched URL into a 404 `AppError` | it sits after the routes, so it only ever sees leftovers, and it hands the error to the one formatter | unknown URLs get Express's HTML page instead of my envelope (route #9, G4, +2 bonus) | 2026-11-26 |
| 9 | `index.js` | `app.use(errorHandler)` | Last layer: formats every error | must be last, and must have 4 parameters, or Express treats it as ordinary middleware | errors fall through to Express's default handler and every envelope disappears | 2026-11-26 |
| 10 | `index.js` | `app.listen(PORT, cb)` | Binds the port and prints the startup line | `PORT` from the environment with a 3000 fallback so the same file runs locally and on any host | nothing listens; the demo cannot start (C1) | 2026-11-26 |
| 11 | `middleware.js` | `class AppError` | Error class carrying `status` + `code` | one error type lets one handler build one shape, which is the +2 bonus | each route invents its own error object and the formats drift | 2026-11-26 |
| 12 | `middleware.js` | `logger` | Logs method, URL, final status and duration | `res.on('finish')` is the only moment the status is final; global mount covers 404s | no request log (F1), and the demo loses its most visible proof | 2026-11-26 |
| 13 | `middleware.js` | `requireAuth` | Checks `x-api-key`, 401 on missing/wrong | it is a header token because the brief says "header token"; applied to DELETE only | DELETE is public: F2 and the 401 demo are gone | 2026-11-26 |
| 14 | `middleware.js` | `notFound` | Creates the 404 for unknown URLs | returning here would duplicate the error format; passing an error keeps one producer | unknown URLs answer in a different shape from everything else | 2026-11-26 |
| 15 | `middleware.js` | `errorHandler` | Single error formatter; `if/else` for malformed JSON; stack only for 5xx | Express identifies error handlers by arity 4, and one producer is what makes "same format everywhere" true | HTML errors, no envelope, and 500s leak internals to the client | 2026-11-26 |
| 16 | `routes/books.js` | `books` array | The 6 seed book objects | the assignment stores data in an array in its own route file (no database), so the resource owns its data | no data: every route returns `[]` and criterion 2 scores 0 | 2026-11-26 |
| 17 | `routes/books.js` | `nextBookId` / `nextId()` | A counter seeded once from the highest existing id, incremented on each create | ids must come from the server and must never be recycled: reading `max` on every create would hand a deleted id to a different book | duplicate ids on create, or a recycled id that a client still holds | 2026-11-27 |
| 18 | `routes/books.js` | `findBook(id)` | Finds a book by `Number(req.params.id)` | route params are always strings and array ids are numbers, so `===` needs the conversion | every `/books/:id` request 404s even for ids that exist | 2026-11-26 |
| 19 | `routes/books.js` | `validateBook()` | `if/else` field checks, collects all errors, `partial` mode for PUT | one place for the rules, the client sees every bad field at once, and PUT may legitimately send one field | wrong types reach the data, and the 400 demo disappears | 2026-11-26 |
| 20 | `routes/books.js` | `listBooks` | Sends the whole array | it is the simplest possible read and exactly what route #2 describes | route #2 missing | 2026-11-26 |
| 21 | `routes/books.js` | `getBook` (async) | Finds one book or throws a 404 | `async` turns the `throw` into a rejection that Express 5 forwards — that is literally the "404 thrown in an async route" requirement | a `throw` in a non-async handler crashes the process; answering inline loses G3 | 2026-11-26 |
| 22 | `routes/books.js` | `createBook` | Validates, builds the object field by field, pushes, replies 201 | building it explicitly is how a client-supplied `id` stays ignored; 201 is the brief's code | a client id could hijack the sequence, or the reply returns 200 instead of 201 | 2026-11-26 |
| 23 | `routes/books.js` | `updateBook` | Finds, validates partially, assigns only the fields sent, replies 200 | the `!== undefined` checks are what make a partial PUT safe | sending one field would erase the others, or unknown ids would 500 | 2026-11-26 |
| 24 | `routes/books.js` | `deleteBook` + `requireAuth` | `findIndex` + `splice`, then a confirmation body | `requireAuth` is attached at the route so GETs stay public; `splice` removes in place and ids are never reused | DELETE unprotected (loses 401), or the wrong item removed by a bad index | 2026-11-26 |
| 25 | `routes/books.js` | `booksByCategory` | Optional `{/:name}`: all books when absent, filtered when present, `200 []` when nothing matches | it is what the brief's "no value shows all items" asks for, and a filter is not a lookup so empty is not an error | route #7 shows nothing, or wrongly 404s for a valid empty result | 2026-11-26 |
| 26 | `routes/books.js` | `searchBooks` | Reads four query params, refuses an empty search, filters with case-insensitive `includes` | the +3 bonus asks for a query-string search; case-insensitivity makes `laskar` match `Laskar Pelangi` | bonus lost, and a case mismatch would make the demo return nothing | 2026-11-26 |
| 27 | `routes/books.js` | `router.route('/:id')` chain | Groups GET, PUT and DELETE of one path | the criterion names `router.route()` explicitly, and it keeps the path in one place; declared **after** `/search` and `/category` so it cannot swallow them | moving it up breaks routes #7 and the bonus search silently | 2026-11-26 |
| 28 | `routes/authors.js` | whole file | Second resource: own data, own validation, own router | duplicating the books shape on purpose — a shared abstraction would add files outside the mandated tree, and the bonus is worth +5 exactly because it is a second router | the +5 bonus is lost, and nothing else breaks (which is why it came last) | 2026-11-26 |

**Journal quality bar** — row 21 filled correctly looks like:
> *What:* finds the book whose id matches the URL and sends it, or throws a 404.
> *Why:* `async` so the throw becomes a promise rejection that Express 5 forwards to the error handler, instead of crashing the process.
> *Without it:* `GET /books/:id` 404s for every id, and screenshot 3 is impossible.

---

## 5. Request lifecycle — the one diagram I must be able to redraw

```
client (Postman/curl)
   │  HTTP request: method + path + headers + JSON body
   ▼
express.json()          → parses body into req.body (or throws INVALID_JSON)
   ▼
logger                  → logs method + url (+ status + ms when the response finishes)
   ▼
route matching           → GET / | GET /files/*path | /books router | /authors router
   ▼  (matched)
handler                  → validate → array ops (find / filter / push / splice) → res.status().json()
   ▼  (unmatched path)
notFound                 → next(new AppError(404, 'ROUTE_NOT_FOUND', ...))
   ▼  (any error, from anywhere above)
errorHandler (4 args)    → logs the stack if 5xx → one JSON envelope with the right status
   ▼
client
```

Redraw it from memory, on paper, once per phase. If a box is missing, that phase is not understood.

---

## 6. The 40-question drill (answers must come out without the file open)

### A. Mechanics (1–20)

1. **What does `require('./routes/books')` give me?** — Whatever that file assigned to `module.exports`: here the `booksRouter` router object. Node caches it after the first load.
2. **`module.exports` vs `exports`?** — They start as the same object; assigning a new value works only through `module.exports`, which is what we do (`module.exports = booksRouter`).
3. **What is `express()`?** — Creates the application object: the middleware stack, the route table, and `listen`.
4. **What does `app.use(x)` actually do?** — Pushes `x` onto the app's middleware stack; it runs for every request whose path matches, in registration order.
5. **`app.use('/books', booksRouter)` vs `app.use(booksRouter)`?** — The mount path is stripped before the router sees the URL, so inside the router the path is `/:id`, not `/books/:id`.
6. **What does `express.json()` do, and what happens on bad JSON?** — Parses `Content-Type: application/json` bodies into `req.body`; malformed JSON produces an `entity.parse.failed` error, which our handler maps to 400 `INVALID_JSON`.
7. **Type of `req.params.id`?** — Always a **string**.
8. **Why `Number(req.params.id)`?** — Array ids are numbers and `===` is type-strict, so `'1' === 1` is false and every lookup would 404.
9. **What does `router.route('/:id')` return?** — A Route object for that one path, so `.get().put().delete()` are chained without repeating `'/:id'`.
10. **`next()`?** — Continue to the next matching middleware/route.
11. **`next(err)`?** — Skip everything normal and jump straight to the error handler.
12. **Why must `errorHandler` declare four parameters?** — Express uses `fn.length === 4` to identify an error handler; three parameters make it ordinary middleware that never receives `err`.
13. **We never `await` anything in the async handler — why `async`?** — `async` makes the function return a promise, so `throw` becomes a rejection; Express 5 forwards rejections to the error handler. Array access needs no `await`.
14. **Does Express 5 catch a throw in a *sync* handler?** — Yes, synchronous throws have always been caught; the async change is about rejected promises.
15. **`find` / `filter` / `findIndex` / `map` / `push` / `splice` — which for what?** — `find` one object by id, `filter` a subset (category, search), `findIndex` the delete position, `map` id extraction / formatting, `push` append, `splice` remove.
16. **The id counter — why seed it once with `Math.max(..., 0) + 1` instead of recomputing `max` on every create?** — Seeding from the data keeps the ids tied to what exists, while incrementing only ever upward means a deleted id can never be reused; the `0` floor keeps the first id at 1 for an empty array, because `Math.max()` of nothing is `-Infinity`.
17. **Why is `books` declared `const` if we mutate it?** — `const` forbids rebinding the *variable*, not mutating the array; `push`/`splice` are fine.
18. **`res.status(201).json(obj)` — why not `res.send`?** — `json` sets the JSON content type and serialises explicitly; and the status must be 201, not the default 200.
19. **`process.env.PORT || 3000`?** — Use the environment value when set, else 3000; `||` falls through on `undefined`.
20. **Why `res.on('finish', ...)` in the logger instead of logging at the start?** — `finish` fires after the response is sent, so `res.statusCode` and the total duration are final on the log line.

### B. Design and "why" (21–30)

21. **Why is the data array inside `routes/books.js`?** — It is the brief's requirement, and it keeps the resource self-contained: data + rules + routes in one file that `index.js` only mounts.
22. **Why is validation in the route file and not in middleware?** — Field rules are resource knowledge; middleware would have to know every resource's schema. Middleware stays generic (logging, auth, 404, errors).
23. **Why return a JSON error envelope instead of a plain string?** — One predictable shape for every failure, machine-checkable in Postman, and it is the +2 bonus; it also makes the 404 handler and thrown errors look identical.
24. **Why 401 and not 403 for a missing token?** — 401 = credentials missing/invalid; 403 = authenticated but not allowed. Nothing authenticates here, so 401.
25. **Why 200 on DELETE and not 204?** — The brief's table requires 200, and we return a confirmation body; 204 means "no content", which would contradict the screenshot.
26. **Why must `/category{/:name}` and `/search` be declared before `/:id`?** — Matching is in declaration order; `/:id` would swallow `"category"` or `"search"` as an id.
27. **Why does the `/files/*path` demo live in `index.js`?** — It is a path-matching demo, not a resource; and the mandated structure only provides `routes/books.js`, so adding a third router file would drift from the required tree.
28. **Why no `try/catch` in the async handlers?** — Express 5 forwards rejections itself; a `try/catch` would only be needed to translate an error into a different one, which `AppError` already does at the source.
29. **Why does PUT validate fields it receives but not all fields?** — PUT accepts a partial update: every field present must be valid, but sending only `{"available": true}` is legal. Full-replacement semantics would demand all five fields — a choice, and the README says which one is implemented.
30. **Where would a real database plug in?** — Only inside `routes/books.js`: replace the array operations with model calls. Routes, status codes, middleware and the error envelope stay unchanged. That is what "no database" is testing.

### C. What-if (31–40)

31. **Move `app.use(notFound)` above the routes?** — Every request 404s; no route ever runs.
32. **Delete `express.json()`?** — `req.body` is `undefined`; POST validation throws while reading `body.title` → 500 on every create.
33. **Move `app.use(logger)` after the routers?** — Requests that match no route are never logged, so "logger runs on every request" becomes false.
34. **Mount `requireAuth` on the whole `/books` router?** — Every GET/POST/PUT returns 401, including the public list; only DELETE may be protected.
35. **Remove the `next` parameter from `errorHandler`?** — It becomes ordinary middleware, `err` becomes `req`, and errors fall through to Express's default HTML 500 page.
36. **Keep the four parameters but move `errorHandler` above the routes?** — Nothing calls it; errors reach Express's default handler and the envelope disappears.
37. **Put a hand-made `res.status(400).json(...)` inside a route instead of `next(new AppError(...))`?** — The response shape drifts from the envelope and the +2 bonus is lost.
38. **Two POSTs at the same instant — duplicate ids?** — Node runs JS on one thread, so each handler completes before the next starts; ids stay unique. A multi-process deployment would break that, which is why real systems use a database sequence.
39. **Restart the server — where does my added book go?** — Nowhere; the array is rebuilt from the seed data in the file. In-memory storage is the assignment's constraint.
40. **What if the token in the header is correct but the code compares it after the delete?** — The delete runs before the auth check and unauthorised clients succeed; middleware order inside the route (`delete('/:id', requireAuth, handler)`) is the fix.

---

## 7. Forbidden patterns (auto-reject)

- Any line whose purpose I cannot state in one sentence.
- `// TODO` code that ships.
- `console.log` used as a substitute for the logger.
- Commented-out experiments left in the submission.
- Copied blocks with foreign naming (`myBooks`, `data2`, `itemList`) that I did not rename and journal.
- `try { } catch { }` that swallows an error silently.
- A dependency added because "it looked easier" without a journal entry and a reason (`docs/02` §1).
- `process.exit()` or any handler that can kill the server on bad input.
- Any route that returns a different error JSON shape than `docs/02` §13.
- Test code, front-end files or database configs in the repository.

---

## 8. Verification ritual — before every commit

Run in this order, out loud where possible:

1. `npm run dev` — clean start, no warning about deprecated paths or APIs.
2. Hit the matrix rows I just changed (`docs/02` §15) — say the expected status **before** sending.
3. Hit one error row — confirm the envelope, confirm the server is still up.
4. Fill the journal row(s) for what changed.
5. `git status --short` — only intended files; no `.env`, no `node_modules`, no screenshots junk.
6. Update `docs/STATUS.md` (current phase, next step, blockers).
7. Read the diff as if I were the lecturer asking "why?". If any line has no answer, revert it and re-derive it.

---

## 9. How to use AI on this project without losing the grade

The brief allows AI "to ask questions" but the Q&A decides. The safe protocol:

| Do | Don't |
|---|---|
| Ask for the **concept** ("how does middleware order work in Express 5?"), then write the code myself | Paste a whole file and submit it |
| Ask "why is this line needed?", "what if I delete it?", "what's the simpler version?" | Accept the first answer without a second question |
| Ask for the **error**, then explain the fix back before applying it | Let an AI fix an error I never read |
| Write the journal row **after** understanding, in my own words | Copy an explanation into the journal |
| Ask for a review of code I wrote ("what would you ask me in the Q&A?") | Ask for code to memorise |

If a line came from AI, the test is simple: **could I have written it myself now?** If no, it is not mine yet.

---

## 10. The 10-minute drill (repeat weekly and before the demo)

1. **2 min — draw** the request lifecycle from §5 on paper, from memory.
2. **2 min — recite** the `index.js` order and one reason per line.
3. **3 min — pick 3 random journal rows** and give the three answers without the file.
4. **2 min — pick 5 questions** from §6 (mix A, B and C) and answer them aloud.
5. **1 min — name one thing I changed this week and one thing I still cannot explain**, then write that second thing into `docs/STATUS.md` blockers.

A week where the "cannot explain" list does not shrink is a week where the project got copied rather than built — which is exactly the state the brief fails.
