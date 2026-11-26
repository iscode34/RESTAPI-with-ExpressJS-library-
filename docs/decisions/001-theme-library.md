# 001 — Theme: Library (`/books`) with a `category` field

**Context.** The brief lists 8 themes and requires each student to have a different one, first come first served. The route table, the folder-structure example and the bonus example are all written for the Library theme (`/books`, `/authors`). The brief's `id + 4 other fields` rule and route #7 (`/books/category{/:name}`) require the item to have a field that can actually be filtered by category.

**Decision.**
- Theme **Library**, main resource `/books`, second resource `/authors` (bonus).
- Book fields: `id`, `title`, `author`, `year` (number), `category` (string), `available` (boolean) — `id` + 5 fields.
- `category` is added on purpose so `/books/category{/:name}` filters a real field instead of being decorative.

**Alternatives considered.**
- *A different listed theme* (movies, menus, students, tasks, products, events): equally valid, but every example in the brief would then need translation, and the bonus example (`/authors` next to `/books`) would have to be invented rather than followed.
- *Library without `category`*, filtering on `author` instead: contradicts the route's own name and makes the demo confusing to a grader.
- *Own idea theme*: highest risk, needs the lecturer's prior approval, no upside for grading.

**Consequences.**
- Every document in this repo is themed on `/books`; a theme change is the mechanical rename in `docs/02` §16 (~30 min including screenshots).
- The theme must be confirmed as unclaimed **before** M1. If it is taken, swap the theme, not the plan.
- `year` is the required number field, `title`/`author`/`category` the string fields, `available` a boolean — the brief's type requirement is satisfied with margin.

**Date:** 2026-11-26 · **Approved:** proposed by the planning session; owner confirmation pending.
