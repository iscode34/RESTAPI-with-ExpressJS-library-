# 005 — A missing request body must be a 400, not a 500

**Context.** The assignment's self-check list says *"`POST` with an empty body returns 400"*. Testing the literal
case — a `POST` with no body and no `Content-Type` header — returned **500**. In Express 5 a request that no body
parser handled leaves `req.body` **`undefined`** (Express 4 defaulted it to `{}`), so `validateBook(undefined)` threw
a `TypeError` on `body.title`. The error handler correctly reported it as `500 INTERNAL_ERROR`, which is the wrong
answer for a client mistake — and exactly the kind of case a grader types first.

A second instance hid in `updateBook`: validation was guarded, but the field assignments below it read
`req.body.title` directly, so a bodyless `PUT` still crashed the same way.

**Decision.** Normalise the body once, at the top of each handler that reads it:

```js
const body = req.body || {};
validateBook(body, { partial: true });
if (body.available !== undefined) book.available = body.available;
```

Applied to all four write handlers (`createBook`, `updateBook`, `createAuthor`, `updateAuthor`). Validation and
assignment then read the same object, so the two cannot drift apart again.

**Alternatives considered.**
- *Mount a permissive parser default* (e.g. a middleware setting `req.body = {}` globally): hides the same bug class
  everywhere, including in future handlers, and adds a middleware the assignment does not ask for.
- *Guard only inside `validateBook`*: fixes the 400 but leaves `updateBook`'s later `req.body.x` reads broken —
  which is exactly what the first attempt did, and the test caught it immediately.
- *Accept `{}` silently and return 200*: wrong; a create with no data must be rejected.

**Consequences.**
- `POST`/`PUT` with no body now follow the normal error contract: 400 with every missing field named, or a no-op 200
  for a partial update that sends nothing.
- `PUT` on a non-existent id still returns 404 before validation — the request is about a resource that does not
  exist, so that answer is more informative.
- Verified: 66/66 suite plus seven explicit empty-body cases (`docs/VERIFICATION.md`, Run V6).

**Date:** 2026-11-27 · **Approved:** found in review while answering the owner's question about the bonus routes.
