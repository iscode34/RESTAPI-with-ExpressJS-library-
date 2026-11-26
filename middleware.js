// middleware.js
// All four middlewares plus the one error type used by the whole API.
// Keeping them here is a project requirement (lecture 7) and keeps index.js a pure boot file.

// ---------------------------------------------------------------------------
// AppError
// One error class for every failure, so errorHandler can build one JSON shape.
// `status` is the HTTP code, `code` is a stable machine-readable string.
// ---------------------------------------------------------------------------
class AppError extends Error {
  constructor(status, code, message) {
    super(message);
    this.name = 'AppError';
    this.status = status;
    this.code = code;
  }
}

// ---------------------------------------------------------------------------
// logger
// Must be mounted BEFORE the routes, otherwise a request that matches no route
// never reaches it and "logs every request" would be false.
// Logging on 'finish' gives us the real status code and the total duration.
// ---------------------------------------------------------------------------
const logger = (req, res, next) => {
  const startedAt = Date.now();

  res.on('finish', () => {
    const ms = Date.now() - startedAt;
    console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${ms} ms)`);
  });

  next();
};

// ---------------------------------------------------------------------------
// requireAuth
// Protects DELETE only. The token comes from a header, so nothing is stored
// in a database or a cookie. This is a demo credential, not real security.
// ---------------------------------------------------------------------------
const requireAuth = (req, res, next) => {
  const expectedToken = process.env.API_TOKEN || 'library-secret-2026';
  const token = req.get('x-api-key');

  if (!token) {
    return next(new AppError(401, 'UNAUTHORIZED', 'Missing x-api-key header'));
  }

  if (token !== expectedToken) {
    return next(new AppError(401, 'UNAUTHORIZED', 'Invalid x-api-key token'));
  }

  next();
};

// ---------------------------------------------------------------------------
// notFound
// Mounted after every route. Any URL that reached this point matched nothing,
// so we hand a 404 to the error handler instead of answering here — that keeps
// one formatting place for all errors.
// ---------------------------------------------------------------------------
const notFound = (req, res, next) => {
  next(
    new AppError(404, 'ROUTE_NOT_FOUND', `Route ${req.method} ${req.originalUrl} does not exist`)
  );
};

// ---------------------------------------------------------------------------
// errorHandler
// MUST be the last app.use() and MUST declare all four parameters: Express
// identifies an error handler by fn.length === 4. It is the only place that
// writes an error response, which is what makes the format consistent.
// ---------------------------------------------------------------------------
const errorHandler = (err, req, res, next) => {
  let status = err.status || err.statusCode || 500;
  let code = err.code || 'INTERNAL_ERROR';
  let message = err.message || 'Unexpected error';

  // express.json() fails on malformed JSON: that is a client mistake, not a crash.
  if (err.type === 'entity.parse.failed') {
    status = 400;
    code = 'INVALID_JSON';
    message = 'Request body is not valid JSON';
  }

  // Details belong in the server log, never in the response body.
  if (status >= 500) {
    console.error(err.stack);
  }

  res.status(status).json({
    success: false,
    error: {
      code,
      message,
      status,
      path: req.originalUrl,
      method: req.method,
      timestamp: new Date().toISOString()
    }
  });
};

module.exports = { AppError, logger, requireAuth, notFound, errorHandler };
