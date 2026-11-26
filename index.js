// index.js
// Boot file. Its whole job is the order below: parse body -> log -> routes ->
// 404 -> error handler. No resource logic lives here.

const express = require('express');
const { logger, notFound, errorHandler } = require('./middleware');
const booksRouter = require('./routes/books');
const authorsRouter = require('./routes/authors');

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Body parser first: without it req.body is undefined in POST/PUT.
app.use(express.json());

// 2. Logger before the routes so it also logs requests that match no route.
app.use(logger);

// 3. Welcome route: name, NIM and theme, as the assignment asks.
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Library REST API - Midterm Project ExpressJS',
    name: 'Mohammad Istahad Alam Chowdhury',
    nim: '20250040225',
    theme: 'Library',
    resource: '/books',
    bonusResource: '/authors',
    endpoints: [
      'GET /',
      'GET /books',
      'GET /books/:id',
      'POST /books',
      'PUT /books/:id',
      'DELETE /books/:id (needs x-api-key header)',
      'GET /books/category{/:name}',
      'GET /books/search?title=',
      'GET /files/*path',
      'GET /authors (bonus)'
    ]
  });
});

// 4. Express 5 named wildcard demo: req.params.path is an ARRAY of segments.
app.get('/files/*path', (req, res) => {
  res.status(200).json({ path: req.params.path });
});

// 5. Resource routers. Each one owns its data and its routes.
app.use('/books', booksRouter);
app.use('/authors', authorsRouter);

// 6. No route matched: build a 404 and send it to the error handler.
app.use(notFound);

// 7. Last, and with exactly four parameters: this is the only place that
//    writes an error response, which is why every error has the same shape.
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Library REST API running on http://localhost:${PORT}`);
});
