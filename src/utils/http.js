class HttpError extends Error { constructor(status, message) { super(message); this.status = status; } }
const asyncHandler = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const send = (res, data, message, status = 200) => res.status(status).json({ success: true, message, data });
const fail = (err, req, res, next) => { void next; const validation = ["SequelizeValidationError", "SequelizeUniqueConstraintError", "SequelizeForeignKeyConstraintError"].includes(err.name); const status = err.status || (validation ? 400 : 500); if (status >= 500) console.error("Error interno:", err.name); res.status(status).json({ success: false, message: status >= 500 ? "Error interno del servidor" : (err.status ? err.message : "Datos inválidos o duplicados"), data: null }); };
module.exports = { HttpError, asyncHandler, send, fail };
