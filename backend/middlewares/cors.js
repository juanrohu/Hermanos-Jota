const cors = require("cors");
const { crearError } = require("../utils/crearError");

const ORIGENES_DESARROLLO = ["http://localhost:5173", "http://localhost:3000"];

function obtenerOrigenesPermitidos() {
  const desdeEnv = (process.env.FRONTEND_URL || "")
    .split(",")
    .map((url) => url.trim().replace(/\/+$/, ""))
    .filter(Boolean);

  if (process.env.NODE_ENV === "production") {
    return desdeEnv;
  }

  return [...new Set([...desdeEnv, ...ORIGENES_DESARROLLO])];
}

const corsMiddleware = cors({
  origin(origin, callback) {
    // Permite requests sin Origin (curl, healthchecks de Render, tests en Node)
    if (!origin) {
      return callback(null, true);
    }

    const origenesPermitidos = obtenerOrigenesPermitidos();

    if (origenesPermitidos.includes(origin)) {
      return callback(null, true);
    }

    const error = crearError(403, "Origen no permitido por CORS");
    return callback(error);
  },
});

module.exports = corsMiddleware;
