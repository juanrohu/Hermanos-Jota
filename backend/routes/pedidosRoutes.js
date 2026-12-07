const express = require("express");
const { crearPedido, obtenerPedidosDelUsuario } = require("../controllers/pedidosController");
const { verificarToken } = require("../middlewares/auth");

const router = express.Router();

// Todas las rutas de pedidos requieren sesión.
// El usuario sale siempre del JWT (req.usuario.id), nunca del body.
router.use(verificarToken);

// POST /api/pedidos
router.post("/", crearPedido);

// GET /api/pedidos
router.get("/", obtenerPedidosDelUsuario);

module.exports = router;