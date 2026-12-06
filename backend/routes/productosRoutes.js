const express = require("express");
const router = express.Router();

const {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto
} = require("../controllers/productosController");
const { verificarToken, soloAdmin } = require("../middlewares/auth");

// Obtener todos los productos
router.get("/", obtenerProductos);

// Obtener un producto por ID
router.get("/:id", obtenerProductoPorId);

// Crear un producto
router.post("/", verificarToken, soloAdmin, crearProducto);

// Actualizar un producto
router.put("/:id", verificarToken, soloAdmin, actualizarProducto);

// Eliminar un producto
router.delete("/:id", verificarToken, soloAdmin, eliminarProducto);

module.exports = router;