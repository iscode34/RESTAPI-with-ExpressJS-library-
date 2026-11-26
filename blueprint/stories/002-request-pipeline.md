# 002 Request pipeline   status: done

**Goal and user value:** the four middlewares and the exact `app.use` order exist before any resource does — this is the slice the demo grades *verbally* (criterion 10), so it is built early and deliberately.

**Acceptance criteria (testable):**
1. `index.js` `app.use` order is exactly: `express.json()` → `logger` → `GET /` → `GET /files/*path` → `/books` router → `/authors` router → `notFound` → `errorHandler` (last).
2. `logger` prints one line per request with method, URL, final status and duration — **including** a 404 for an unknown URL.
3. An unknown URL returns **404** with `code: "ROUTE_NOT_FOUND"` in the standard envelope — not Express's HTML page.
4. A route that throws `new AppError(500, 'INTERNAL_ERROR', 'boom')` reaches `errorHandler`, returns the envelope with 500, logs the stack server-side, and the process stays alive.
5. `express.json()` is proven: `POST` with malformed JSON returns **400** `INVALID_JSON`.
6. `middleware.js` exports `AppError`, `logger`, `requireAuth`, `notFound`, `errorHandler`; `errorHandler` declares **four** parameters.

**Surfaces touched:** none (API only).
**Contracts touched:** R9, the error envelope and error codes in `blueprint/01-contracts.md`.
**Depends on:** 001.
**Files likely touched:** `index.js`, `middleware.js`.

**Risks / edge cases:** a 3-parameter error handler passes silently as normal middleware — check `fn.length === 4` · `logger` mounted after the routers silently stops logging 404s · `res.on('finish')` fires even on aborted requests, so guard the log against `res.writableEnded` if it prints twice · Express's default 404 HTML appearing instead of the envelope means `notFound` is not reached.

**Verification:** hit `/nope` and read the log line + envelope · hit malformed JSON · hit the deliberate throw route (temporarily, then remove it) · checkpoints F1, F4, F5, G4–G6.
**Definition of done:** criteria met, temporary throw route removed, journal rows 2–3 and 8–9 and 11–15 filled.
**Evidence:** implemented and verified on 2026-11-26 - `docs/VERIFICATION.md` (66/66 checks; server log shows one line per request; every row of `docs/02` section 15 passed).
