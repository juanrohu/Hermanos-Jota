const express = require("express");
const helmet = require("helmet");
const corsMiddleware = require("./middlewares/cors");
const logger = require("./middlewares/logger");
const productosRoutes = require("./routes/productosRoutes");
const categoriasRoutes = require("./routes/categoriasRoutes");
const usuariosRoutes = require("./routes/usuariosRoutes");
const pedidosRoutes = require("./routes/pedidosRoutes");
const { notFoundHandler, errorHandler } = require("./middlewares/errorHandler");
const { generalLimiter } = require("./middlewares/rateLimiter");

const app = express();

app.set("trust proxy", 1);

// Middlewares
app.use(helmet());
app.use(corsMiddleware);
app.use(logger);
app.use(generalLimiter);
app.use(express.json({ limit: "100kb" }));

// Registrar rutas
app.get("/api", (req, res) => {
  res.send("Esta es la API de Hermanos Jota");
});

app.use("/api/productos", productosRoutes);
app.use("/api/categorias", categoriasRoutes);
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/pedidos", pedidosRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
