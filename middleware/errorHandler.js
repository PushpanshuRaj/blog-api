exports.errorHandler = (err, req, res, next) => {

  console.error(err);

  if (res.headersSent) return next(err);

  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message);
    return res.status(400)
              .json({ error: messages.join(', ') });
  }

  if (err.code && err.code === 11000) {
    return res.status(409)
              .json({ error: 'Duplicate key', details: err.keyValue });
  }

  res.status(err.status || 500)
      .json({ error: err.message || 'Internal Server Error' });
};
