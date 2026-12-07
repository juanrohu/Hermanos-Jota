const express = require("express");
const cors = require("cors");
const logger = require("./middlewares/logger");
const productosRoutes = require("./routes/productosRoutes");
const categoriasRoutes = require("./routes/categoriasRoutes");
const usuariosRoutes = require("./routes/usuariosRoutes");
const pedidosRoutes = require("./routes/pedidosRoutes");
const { notFoundHandler, errorHandler } = require("./middlewares/errorHandler");

const app = express();

// Middlewares
app.use(cors());
app.use(logger);
app.use(express.json());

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
