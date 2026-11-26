# 004 — Update semantics, id generation, and "not found" vs "no results"

**Context.** The brief says "update an item" and "an item that does not exist returns 404", but it does not define whether PUT is a full replacement, how the id is derived, or what the category filter returns when nothing matches. A grader will poke exactly these edges, so each one is decided here instead of being discovered during the demo.

**Decisions.**

1. **PUT accepts a partial body.** Every field that *is* supplied is type-checked; omitted fields keep their value. Rationale: a grader who PUTs `{"available": true}` expects a 200, not a 400 about three missing fields. The README states the semantics so it is a documented choice. (Strict PUT-replace semantics are defensible in REST theory, but cost demo risk and no points.)
2. **Ids come from a monotonic counter** that is seeded once from the data (`max(id) + 1`, with `0` as the `Math.max` floor so an empty array yields `1`) and then only increases. A client-supplied `id` is ignored — never merged into the object. Rationale: the brief awards full points only when the id is *not typed by the user*; ignoring the field makes that visible in a single screenshot where the request body has no `id`.
3. **A deleted id is never reused, so the sequence can have gaps.** This was found in review on 2026-11-27: the first version recomputed `max(id) + 1` on every create, which meant deleting the *highest* id handed that number straight to the next book — a client holding id 6 would suddenly see a different book. Reading the counter once and incrementing makes gaps the only consequence, which is correct: real systems use a database sequence that behaves the same way.
4. **A non-numeric id (`/books/abc`) returns 404** with the standard envelope, not 400. Rationale: `Number('abc')` is `NaN`, no item matches, the same "not found" path handles it, and the demo stays at three error codes (400, 401, 404). A stricter 400 variant would add a fourth code for a case worth no points.
5. **The category filter returns `200 []` when nothing matches**, because it is a filter, not a lookup. This is documented in the README so it reads as a decision, not a bug.
6. **Search with no filter at all returns 400** `VALIDATION_ERROR` ("provide at least one of title, author, category, available") — an extra, intentional demonstration of `if/else` validation on a query string.

**Alternatives considered.**
- Full-replacement PUT: more "correct" REST, more demo risk, zero extra points.
- Reusing ids after deletion: keeps ids dense but creates a real bug risk (the deleted item's id can be re-inserted while a client still holds the stale id).
- 400 for `/books/abc`: more precise, adds a code the rubric does not ask for.
- 404 for an empty category filter: conflates "no match" with "no such resource" and would make the "no value shows all items" requirement ambiguous.

**Consequences.**
- `docs/02` §11 (validation), §8 (route #7 semantics) and the README must stay consistent with these five rules; drift is a bug in the docs or the code, never in the grader's reading.
- Q&A answers #5, #15 and #23 in `docs/03` §7 exist because of these decisions.

**Date:** 2026-11-26 · **Approved:** planning session; owner may override any of the five before M3.
