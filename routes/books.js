// routes/books.js
// The books resource: its data array, its validation and its routes.
// Mounted in index.js with app.use('/books', booksRouter).

const express = require('express');
const { AppError, requireAuth } = require('../middleware');

const booksRouter = express.Router();

// ---------------------------------------------------------------------------
// Data
// A plain array of objects in this file, as the assignment requires.
// It lives in memory: restarting the server restores this seed data.
// ---------------------------------------------------------------------------
const books = [
  { id: 1, title: 'Laskar Pelangi', author: 'Andrea Hirata', year: 2005, category: 'Novel', available: true },
  { id: 2, title: 'Bumi Manusia', author: 'Pramoedya Ananta Toer', year: 1980, category: 'Novel', available: false },
  { id: 3, title: 'Filosofi Teras', author: 'Henry Manampiring', year: 2018, category: 'Non-Fiction', available: true },
  { id: 4, title: 'Detective Conan Vol. 1', author: 'Gosho Aoyama', year: 1994, category: 'Comic', available: true },
  { id: 5, title: 'Struktur Data dan Algoritma', author: 'Rinaldi Munir', year: 2016, category: 'Textbook', available: false },
  { id: 6, title: 'Negeri 5 Menara', author: 'Ahmad Fuadi', year: 2009, category: 'Novel', available: true }
];

// The next id is read from the data once, then only ever increases.
// Deleting a book does NOT free its id for reuse: if the highest id is deleted,
// the next create still gets a higher number. A gap is harmless; a recycled id
// that a client may still hold would point at a different book.
// The 0 seed keeps the first id at 1 even for an empty array (Math.max() of
// nothing is -Infinity).
let nextBookId = books.reduce((max, book) => Math.max(max, book.id), 0) + 1;
const nextId = () => nextBookId++;

// req.params.id is always a string, so convert before comparing it to a number.
const findBook = (id) => books.find((book) => book.id === Number(id));

// ---------------------------------------------------------------------------
// Validation
// Plain if/else branching (lecture 3). Every failing field is collected so the
// client sees all problems at once instead of only the first one.
// `partial` is used by PUT: a field that is not sent is not checked.
// ---------------------------------------------------------------------------
const validateBook = (body, { partial = false } = {}) => {
  const errors = [];

  const has = (field) => body[field] !== undefined;
  const isNonEmptyString = (value) => typeof value === 'string' && value.trim() !== '';

  if (!partial || has('title')) {
    if (!isNonEmptyString(body.title)) {
      errors.push('title is required and must be a non-empty string');
    }
  }

  if (!partial || has('author')) {
    if (!isNonEmptyString(body.author)) {
      errors.push('author is required and must be a non-empty string');
    }
  }

  if (!partial || has('year')) {
    if (!Number.isInteger(body.year) || body.year < 1000 || body.year > 2100) {
      errors.push('year is required and must be a whole number between 1000 and 2100');
    }
  }

  if (!partial || has('category')) {
    if (!isNonEmptyString(body.category)) {
      errors.push('category is required and must be a non-empty string');
    }
  }

  if (!partial || has('available')) {
    if (typeof body.available !== 'boolean') {
      errors.push('available is required and must be true or false');
    }
  }

  if (errors.length > 0) {
    throw new AppError(400, 'VALIDATION_ERROR', errors.join('; '));
  }
};

// ---------------------------------------------------------------------------
// Handlers
// ---------------------------------------------------------------------------

// GET /books
const listBooks = (req, res) => {
  res.status(200).json(books);
};

// GET /books/:id  -> thrown 404 is forwarded by Express 5 because async
const getBook = async (req, res) => {
  const book = findBook(req.params.id);

  if (!book) {
    throw new AppError(404, 'NOT_FOUND', `Book with id ${req.params.id} not found`);
  }

  res.status(200).json(book);
};

// POST /books
const createBook = (req, res) => {
  validateBook(req.body || {});

  // The id is created here; an `id` sent by the client is ignored on purpose.
  const newBook = {
    id: nextId(),
    title: req.body.title.trim(),
    author: req.body.author.trim(),
    year: req.body.year,
    category: req.body.category.trim(),
    available: req.body.available
  };

  books.push(newBook);
  res.status(201).json(newBook);
};

// PUT /books/:id  -> a body with only the fields to change
const updateBook = (req, res) => {
  const book = findBook(req.params.id);

  if (!book) {
    throw new AppError(404, 'NOT_FOUND', `Book with id ${req.params.id} not found`);
  }

  const body = req.body || {};   // a request with no body leaves req.body undefined in Express 5
  validateBook(body, { partial: true });

  if (body.title !== undefined) book.title = body.title.trim();
  if (body.author !== undefined) book.author = body.author.trim();
  if (body.year !== undefined) book.year = body.year;
  if (body.category !== undefined) book.category = body.category.trim();
  if (body.available !== undefined) book.available = body.available;

  res.status(200).json(book);
};

// DELETE /books/:id  -> requireAuth runs first, at the route definition
const deleteBook = (req, res) => {
  const index = books.findIndex((book) => book.id === Number(req.params.id));

  if (index === -1) {
    throw new AppError(404, 'NOT_FOUND', `Book with id ${req.params.id} not found`);
  }

  // splice removes the item in place; ids are never reused afterwards.
  const [deleted] = books.splice(index, 1);

  res.status(200).json({
    message: `Book ${deleted.id} "${deleted.title}" deleted`,
    deleted
  });
};

// GET /books/category{/:name}
// The optional part {} is Express 5 syntax. Without a name the route shows
// every book, exactly as the assignment asks.
const booksByCategory = (req, res) => {
  const { name } = req.params;

  if (!name) {
    return res.status(200).json(books);
  }

  const matches = books.filter(
    (book) => book.category.toLowerCase() === name.toLowerCase()
  );

  // A filter that matches nothing is an empty result, not a 404: this is a
  // filter, not a lookup.
  res.status(200).json(matches);
};

// GET /books/search?title=&author=&category=&available=
// Bonus (+3). Uses filter/map on the array and case-insensitive matching.
const searchBooks = (req, res) => {
  const { title, author, category, available } = req.query;

  if (!title && !author && !category && !available) {
    throw new AppError(
      400,
      'VALIDATION_ERROR',
      'Provide at least one of: title, author, category, available'
    );
  }

  if (available !== undefined && available !== 'true' && available !== 'false') {
    throw new AppError(400, 'VALIDATION_ERROR', 'available must be true or false');
  }

  const matches = books.filter((book) => {
    if (title && !book.title.toLowerCase().includes(title.toLowerCase())) return false;
    if (author && !book.author.toLowerCase().includes(author.toLowerCase())) return false;
    if (category && !book.category.toLowerCase().includes(category.toLowerCase())) return false;
    if (available !== undefined && String(book.available) !== available) return false;
    return true;
  });

  res.status(200).json(matches);
};

// ---------------------------------------------------------------------------
// Routes
// Order matters: /search and /category must be declared BEFORE /:id,
// otherwise Express reads "search" / "category" as an id.
// ---------------------------------------------------------------------------
booksRouter.get('/search', searchBooks);
booksRouter.get('/category{/:name}', booksByCategory);
booksRouter.get('/', listBooks);
booksRouter.post('/', createBook);

// router.route() groups the methods of one path in one place.
booksRouter
  .route('/:id')
  .get(getBook)
  .put(updateBook)
  .delete(requireAuth, deleteBook);

module.exports = booksRouter;
