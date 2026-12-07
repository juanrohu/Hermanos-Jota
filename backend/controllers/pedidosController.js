const pedidosService = require("../services/pedidosService");

// POST /api/pedidos
// Body: { items: [{ id, cantidad }] }
const crearPedido = async (req, res) => {
  const { items } = req.body || {};
  const pedido = await pedidosService.crearPedido(req.usuario.id, items);
  res.status(201).json(pedido);
};

// GET /api/pedidos
const obtenerPedidosDelUsuario = async (req, res) => {
  const pedidos = await pedidosService.obtenerPedidosDelUsuario(req.usuario.id);
  res.status(200).json(pedidos);
};

module.exports = {
  crearPedido,
  obtenerPedidosDelUsuario
};