const rateLimit = require("express-rate-limit");
const { crearError } = require("../utils/crearError");

const QUINCE_MINUTOS_MS = 15 * 60 * 1000;

function crearLimiter({ limit, mensaje, skipSuccessfulRequests = false }) {
  return rateLimit({
    windowMs: QUINCE_MINUTOS_MS,
    limit,
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests,
    handler: (req, res, next) => {
      next(crearError(429, mensaje));
    },
  });
}

const generalLimiter = crearLimiter({
  limit: 300,
  mensaje: "Demasiadas solicitudes desde esta IP, intentá nuevamente en 15 minutos.",
});

const loginLimiter = crearLimiter({
  limit: 15,
  skipSuccessfulRequests: true,
  mensaje: "Demasiados intentos de inicio de sesión, intentá nuevamente en 15 minutos.",
});

const registroLimiter = crearLimiter({
  limit: 10,
  mensaje: "Demasiados intentos de registro desde esta IP, intentá nuevamente en 15 minutos.",
});

module.exports = { generalLimiter, loginLimiter, registroLimiter };
