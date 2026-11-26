# 003 — Express 5 path syntax, ordering, and async error forwarding

**Context.** Criterion 4 (10 points) requires three patterns that only exist in the Express 5 / path-to-regexp v8 syntax: a route parameter, an optional part written with `{}`, and a *named* wildcard. Criterion 7 requires a 404 **thrown inside an async route**. Both criteria are graded on visible behaviour, and both have legacy-Express traps that produce silent 404s.

**Decision.**
- Route parameter: `/books/:id`, read as `req.params.id` (a string) and compared as `Number(id)`.
- Optional part: `/books/category{/:name}` — braces, **not** `:name?`. The `:name?` form was removed in Express 5 and throws at startup.
- Named wildcard: `/files/*path` → `req.params.path` is an **array** of path segments (the brief asks for it "as an array"). A bare `*` was removed and throws "Missing parameter name".
- Ordering invariant inside `routes/books.js`: `/search` → `/category{/:name}` → `/` → `POST /` → the `/:id` chain. Specific paths always precede the parameterised one, because Express matches in declaration order.
- Missing items are thrown, not returned: `async (req, res) => { ... throw new AppError(404, 'NOT_FOUND', ...) }`, and Express 5 forwards the rejection to `errorHandler`. No `try/catch` unless an error needs translating.
- The `/files/*path` demo lives in `index.js` rather than a third router file, to keep the mandated tree (`index.js`, `middleware.js`, `routes/books.js`) intact.

**Alternatives considered.**
- *Express 4 style* (`:name?`, bare `*`): the entire requirement is "Express 5", so this would fail the criterion it is meant to satisfy.
- *`try/catch` + `res.status(404).json(...)` instead of throwing*: works, but then the 404 never passes through the error handler — losing the "thrown in an async route" wording and the single-envelope bonus.
- *`/files/*path` in its own router*: more idiomatic, but adds a file the structure does not list.

**Consequences.**
- The ordering invariant is now a checkpoint (`D4`) and part of the contract (`blueprint/01-contracts.md`), not a code comment that can drift.
- The exact behaviour of `{}` and the wildcard-array result must be **confirmed empirically** in M2/M4 before being claimed in the README or the demo.
- Reordering routes later is a contract change, not a refactor.

**Date:** 2026-11-26 · **Approved:** planning session; to be verified at M2/M4.
