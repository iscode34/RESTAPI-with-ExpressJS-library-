// routes/authors.js
// Bonus (+5): a second resource with its own router file, mounted next to /books.
// Same shape as books on purpose: data -> helpers -> validation -> handlers -> routes.

const express = require('express');
const { AppError, requireAuth } = require('../middleware');

const authorsRouter = express.Router();

// ---------------------------------------------------------------------------
// Data (in memory, restored on every restart)
// ---------------------------------------------------------------------------
const authors = [
  { id: 1, name: 'Andrea Hirata', nationality: 'Indonesia', birthYear: 1967, active: true },
  { id: 2, name: 'Pramoedya Ananta Toer', nationality: 'Indonesia', birthYear: 1925, active: false },
  { id: 3, name: 'Henry Manampiring', nationality: 'Indonesia', birthYear: 1981, active: true },
  { id: 4, name: 'Gosho Aoyama', nationality: 'Japan', birthYear: 1963, active: true },
  { id: 5, name: 'Rinaldi Munir', nationality: 'Indonesia', birthYear: 1968, active: true }
];

// Same rule as books: seeded once from the data, then only ever increases, so a
// deleted author's id is never handed to a different author.
let nextAuthorId = authors.reduce((max, author) => Math.max(max, author.id), 0) + 1;
const nextId = () => nextAuthorId++;

const findAuthor = (id) => authors.find((author) => author.id === Number(id));

// ---------------------------------------------------------------------------
// Validation (same if/else pattern as books)
// ---------------------------------------------------------------------------
const validateAuthor = (body, { partial = false } = {}) => {
  const errors = [];

  const has = (field) => body[field] !== undefined;
  const isNonEmptyString = (value) => typeof value === 'string' && value.trim() !== '';

  if (!partial || has('name')) {
    if (!isNonEmptyString(body.name)) {
      errors.push('name is required and must be a non-empty string');
    }
  }

  if (!partial || has('nationality')) {
    if (!isNonEmptyString(body.nationality)) {
      errors.push('nationality is required and must be a non-empty string');
    }
  }

  if (!partial || has('birthYear')) {
    if (!Number.isInteger(body.birthYear) || body.birthYear < 1000 || body.birthYear > 2100) {
      errors.push('birthYear is required and must be a whole number between 1000 and 2100');
    }
  }

  if (!partial || has('active')) {
    if (typeof body.active !== 'boolean') {
      errors.push('active is required and must be true or false');
    }
  }

  if (errors.length > 0) {
    throw new AppError(400, 'VALIDATION_ERROR', errors.join('; '));
  }
};

// ---------------------------------------------------------------------------
// Handlers
// ---------------------------------------------------------------------------
const listAuthors = (req, res) => {
  res.status(200).json(authors);
};

const getAuthor = async (req, res) => {
  const author = findAuthor(req.params.id);

  if (!author) {
    throw new AppError(404, 'NOT_FOUND', `Author with id ${req.params.id} not found`);
  }

  res.status(200).json(author);
};

const createAuthor = (req, res) => {
  validateAuthor(req.body || {});

  const newAuthor = {
    id: nextId(),
    name: req.body.name.trim(),
    nationality: req.body.nationality.trim(),
    birthYear: req.body.birthYear,
    active: req.body.active
  };

  authors.push(newAuthor);
  res.status(201).json(newAuthor);
};

const updateAuthor = (req, res) => {
  const author = findAuthor(req.params.id);

  if (!author) {
    throw new AppError(404, 'NOT_FOUND', `Author with id ${req.params.id} not found`);
  }

  const body = req.body || {};   // a request with no body leaves req.body undefined in Express 5
  validateAuthor(body, { partial: true });

  if (body.name !== undefined) author.name = body.name.trim();
  if (body.nationality !== undefined) author.nationality = body.nationality.trim();
  if (body.birthYear !== undefined) author.birthYear = body.birthYear;
  if (body.active !== undefined) author.active = body.active;

  res.status(200).json(author);
};

const deleteAuthor = (req, res) => {
  const index = authors.findIndex((author) => author.id === Number(req.params.id));

  if (index === -1) {
    throw new AppError(404, 'NOT_FOUND', `Author with id ${req.params.id} not found`);
  }

  const [deleted] = authors.splice(index, 1);

  res.status(200).json({
    message: `Author ${deleted.id} "${deleted.name}" deleted`,
    deleted
  });
};

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------
authorsRouter.get('/', listAuthors);
authorsRouter.post('/', createAuthor);

authorsRouter
  .route('/:id')
  .get(getAuthor)
  .put(updateAuthor)
  .delete(requireAuth, deleteAuthor);

module.exports = authorsRouter;
