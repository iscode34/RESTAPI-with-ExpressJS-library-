# Screenshots — what goes in this folder

The brief requires "screenshots of each route tested in Postman or Thunder Client".
Target: the 14 required images below (rows 1–14). Rows 15–19 prove the bonus.

## 15-minute procedure

1. `npm run dev` in the project folder — leave the terminal visible, it prints one line per request.
2. Postman → **Import** → `docs/postman-collection.json` **and** `docs/postman-environment.json`.
3. Top-right: select the environment **Library API - local** (it gives `{{baseUrl}}` and `{{token}}`).
4. Run the requests **in numbering order** (01 → 19). Running them out of order changes the data
   (05 adds a book, 09 deletes one), and some counts would not match the screenshots.
5. For each request: keep the window so **the request (method, URL, headers, body) and the response
   (status + JSON) are both readable in the same frame**, then `Win + Shift + S` → save into this folder
   using the exact name below.
6. If a screenshot looks wrong, restart the server (`Ctrl + C` then `npm run dev`) — this restores the
   seed data — and start again from 01.

## Required files (base 14)

| File | What the image must show |
|---|---|
| `01-GET-root-200.png` | 200, body with my name, NIM and theme |
| `02-GET-books-200.png` | 200, the array of 6 books |
| `03-GET-books-1-200.png` | 200, one book (id 1) |
| `04-GET-books-99-404.png` | 404, error envelope, `code: "NOT_FOUND"` |
| `05-POST-books-201.png` | 201, request body **without** `id`, response has the new id |
| `06-POST-books-400.png` | 400, `code: "VALIDATION_ERROR"`, message names `title` |
| `07-PUT-books-2-200.png` | 200, updated book |
| `08-PUT-books-999-404.png` | 404, `code: "NOT_FOUND"` |
| `09-DELETE-books-6-200.png` | 200, confirmation body, and the `x-api-key` header **visible** |
| `10-DELETE-books-5-401.png` | 401, `code: "UNAUTHORIZED"` |
| `11-GET-books-category-200.png` | 200, all books (no category given) |
| `12-GET-books-category-novel-200.png` | 200, only the `Novel` books |
| `13-GET-files-wildcard-200.png` | 200, `{"path":["docs","2026","report.pdf"]}` |
| `14-GET-unknown-url-404.png` | 404, `code: "ROUTE_NOT_FOUND"` |

## Bonus files (bonus +13 points' worth of proof)

| File | What the image must show |
|---|---|
| `15-GET-books-search-title-200.png` | 200, exactly one result for `?title=laskar` |
| `16-GET-books-search-empty-400.png` | 400, "provide at least one of..." |
| `17-GET-authors-200.png` | 200, the authors array |
| `18-POST-authors-201.png` | 201, new author with generated id |
| `19-DELETE-authors-1-401.png` | 401 without the header |

Optional, if the marker likes proof at a glance: `20-error-envelope-four-cases.png` — one frame with
requests 04, 06, 10 and 14 side by side, all showing the same six error fields.

## Already verified without screenshots

`docs/VERIFICATION.md` records a 66/66 automated run over the same routes, including the four identical
error envelopes. The screenshots are the **human** evidence the brief asks for; they do not replace it.
