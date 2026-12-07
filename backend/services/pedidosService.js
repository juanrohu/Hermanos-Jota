const mongoose = require("mongoose");
const Pedido = require("../models/Pedido");
const Producto = require("../models/Producto");

const ID_VALIDO = /^[0-9a-fA-F]{24}$/;

function crearError(status, mensaje) {
  const error = new Error(mensaje);
  error.status = status;
  return error;
}

function normalizarCantidades(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw crearError(400, "El carrito está vacío");
  }

  const cantidades = new Map();

  for (const item of items) {
    const id = item?.id;
    const cantidad = item?.cantidad;

    if (typeof id !== "string" || !ID_VALIDO.test(id)) {
      throw crearError(400, "Hay un producto con id inválido");
    }

    if (!Number.isInteger(cantidad) || cantidad < 1) {
      throw crearError(
        400,
        "Las cantidades deben ser números enteros mayores a 0"
      );
    }

    cantidades.set(id, (cantidades.get(id) || 0) + cantidad);
  }

  return cantidades;
}

async function crearPedido(usuarioId, items) {
  const cantidades = normalizarCantidades(items);
  const ids = [...cantidades.keys()];

  return mongoose.connection.transaction(async (session) => {
    const productos = await Producto.find({ _id: { $in: ids } }).session(session);

    if (productos.length !== ids.length) {
      throw crearError(400, "Alguno de los productos ya no existe");
    }

    for (const producto of productos) {
      const cantidad = cantidades.get(String(producto._id));

      const resultado = await Producto.updateOne(
        { _id: producto._id, stock: { $gte: cantidad } },
        { $inc: { stock: -cantidad } },
        { session }
      );

      if (resultado.modifiedCount === 0) {
        throw crearError(
          400,
          `No hay stock suficiente de "${producto.nombre}" (disponibles: ${producto.stock})`
        );
      }
    }

    const itemsPedido = productos.map((producto) => ({
      producto: producto._id,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: cantidades.get(String(producto._id))
    }));

    const total = itemsPedido.reduce(
      (suma, item) => suma + item.precio * item.cantidad,
      0
    );

    const [creado] = await Pedido.create(
      [{ usuario: usuarioId, items: itemsPedido, total }],
      { session }
    );

    return creado;
  });
}

async function obtenerPedidosDelUsuario(usuarioId) {
  return Pedido.find({ usuario: usuarioId }).sort({ createdAt: -1 });
}

module.exports = {
  crearPedido,
  obtenerPedidosDelUsuario
};