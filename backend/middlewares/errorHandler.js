// Manejar error 404
const { crearError } = require("../utils/crearError");
const { ZodError } = require("zod");

function notFoundHandler(req, res, next) {
  const error = crearError(404, `Ruta no encontrada: ${req.originalUrl}`);
  next(error);
}

// Manejador errores centralizado
function errorHandler(err, req, res, next) {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "El cuerpo de la solicitud no es un JSON válido" });
  }

  if (err.name === "ValidationError") {
    const mensaje = Object.values(err.errors).map((e) => e.message).join(", ");
    return res.status(400).json({ error: mensaje || "Datos inválidos" });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ error: "Id mal formado" });
  }

  if (err.code === 11000) {
    return res.status(409).json({ error: "Ya existe un registro con ese valor" });
  }

  if (err instanceof ZodError) {
    const mensaje = err.issues.map((e) => e.message).join(", ");
    return res.status(400).json({ error: mensaje || "Datos inválidos" });
  }

  const statusCode = err.status || err.statusCode || 500;

  if (statusCode >= 500) {
    console.error(err.message, err.stack);
  }

  const mensaje =
    statusCode >= 500 && process.env.NODE_ENV === "production"
      ? "Ha ocurrido un error en el servidor"
      : err.message || "Ha ocurrido un error en el servidor";

  res.status(statusCode).json({ error: mensaje });
}

module.exports = { notFoundHandler, errorHandler };
