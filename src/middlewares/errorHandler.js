export function errorHandler(err, req, res, next) { // eslint-disable-line
    const status = err.status || 500;
    const message = err.message || 'Internal Server Error';
    if (status >= 500) console.error(err);
    res.status(status).json({ error: message });
    }