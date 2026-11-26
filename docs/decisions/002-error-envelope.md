# 002 — One error envelope, produced only by `errorHandler`

**Context.** Criterion 7 (15 points) needs 400 validation, a 404 thrown from an async route, a 404 handler for unknown URLs and a 4-parameter error handler last. The +2 bonus needs "a custom error message format used the same way across every error response". Two goals therefore point at the same design: a single place that formats every failure.

**Decision.**
- One `AppError extends Error` class carrying `status` and `code`, defined in `middleware.js`.
- One producer: `errorHandler(err, req, res, next)` in `middleware.js`, mounted last in `index.js`. No route writes its own error JSON.
- One shape: `{ success: false, error: { code, message, status, path, method, timestamp } }`, with six codes: `VALIDATION_ERROR`, `INVALID_JSON`, `UNAUTHORIZED`, `NOT_FOUND`, `ROUTE_NOT_FOUND`, `INTERNAL_ERROR`.
- The unknown-URL path goes through `notFound` → `next(new AppError(404, 'ROUTE_NOT_FOUND', ...))`, so it shares the shape.
- Success responses stay **unwrapped** (plain array/object, as the brief's route table describes); the envelope is reserved for errors.
- `if/else` branching in the handler, not nested ternaries — lecture 3 grades branching, and readable branches survive the Q&A better.

**Alternatives considered.**
- *Plain-text or Express's default HTML errors*: fails the 400/404 demo and the +2 bonus.
- *Per-route `res.status(400).json(...)`*: the fastest wrong answer; shapes drift and the bonus is lost.
- *Wrapping success in `{ success: true, data }`* for symmetry: symmetric and defensible, but the brief's route table says "list all items" / "get one item", and a grader comparing the response to the documented table is less likely to be surprised by the raw array. Rejected on grading risk, not on taste.
- *A dedicated `errors.js` file*: cleaner separation, but the brief mandates the file list; extra files should be limited to the bonus router.

**Consequences.**
- Any new route must `throw new AppError(...)` or `next(...)`; a hand-made error response is now a rule violation (`docs/05` §7).
- 500s log `err.stack` server-side and leak nothing to the client.
- Four screenshots (400, 401, 404 id, 404 URL) become the single piece of evidence for both criterion 7 and the +2 bonus.

**Date:** 2026-11-26 · **Approved:** planning session; recorded in `blueprint/01-contracts.md` §Error conventions.
