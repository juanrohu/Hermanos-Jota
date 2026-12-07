const Producto = require("../models/Producto");
const Categoria = require("../models/Categoria");

const ID_VALIDO = /^[0-9a-fA-F]{24}$/;

// Filtro ?categoria=: solo acepta _id (un id mal formado lanza CastError → 400).
async function buscarCategoriaPorId(id) {
  return Categoria.findById(id);
}

// POST / PUT: la categoría puede venir como _id o como nombre
// (el formulario del front manda el nombre, ej. "Living").
// Devuelve null si no existe → el controller responde 400 "La categoría no existe".
async function resolverCategoria(valor) {
  if (typeof valor !== "string") return null; // evita inyección de operadores ({ $gt: "" })

  const texto = valor.trim();
  if (!texto) return null;

  if (ID_VALIDO.test(texto)) {
    return Categoria.findById(texto);
  }

  return Categoria.findOne({ nombre: texto });
}

// GET /api/productos
const obtenerProductos = async (req, res) => {
  const filtro = {};

  if (req.query.categoria !== undefined) {
    const categoria = await buscarCategoriaPorId(req.query.categoria);

    if (!categoria) {
      return res.status(200).json([]);
    }

    filtro.categoria = categoria._id;
  }

  const productos = await Producto.find(filtro)
    .populate("categoria", "nombre");

  res.status(200).json(productos);
};

// GET /api/productos/:id
const obtenerProductoPorId = async (req, res) => {
  const producto = await Producto.findById(req.params.id)
    .populate("categoria", "nombre");

  if (!producto) {
    return res.status(404).json({
      error: "Producto no encontrado"
    });
  }

  res.status(200).json(producto);
};

// POST /api/productos
const crearProducto = async (req, res) => {
  const { categoria, ...datosProducto } = req.body || {};

  if (categoria !== undefined) {
    const categoriaEncontrada = await resolverCategoria(categoria);

    if (!categoriaEncontrada) {
      return res.status(400).json({
        error: "La categoría no existe"
      });
    }

    datosProducto.categoria = categoriaEncontrada._id;
  }

  const producto = await Producto.create(datosProducto);
  await producto.populate("categoria", "nombre");

  res.status(201).json(producto);
};

// PUT /api/productos/:id
const actualizarProducto = async (req, res) => {
  const datosActualizados = { ...(req.body || {}) };

  if (datosActualizados.categoria !== undefined) {
    const categoriaEncontrada = await resolverCategoria(
      datosActualizados.categoria
    );

    if (!categoriaEncontrada) {
      return res.status(400).json({
        error: "La categoría no existe"
      });
    }

    datosActualizados.categoria = categoriaEncontrada._id;
  }

  const producto = await Producto.findByIdAndUpdate(
    req.params.id,
    datosActualizados,
    {
      returnDocument: "after",
      runValidators: true
    }
  ).populate("categoria", "nombre");

  if (!producto) {
    return res.status(404).json({
      error: "Producto no encontrado"
    });
  }

  res.status(200).json(producto);
};

// DELETE /api/productos/:id
const eliminarProducto = async (req, res) => {
  const producto = await Producto.findByIdAndDelete(req.params.id);

  if (!producto) {
    return res.status(404).json({
      error: "Producto no encontrado"
    });
  }

  res.status(200).json({
    mensaje: "Producto eliminado correctamente"
  });
};

module.exports = {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto
};