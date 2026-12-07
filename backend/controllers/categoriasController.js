const Categoria = require("../models/Categoria");

const obtenerCategorias = async (req, res) => {
  const categorias = await Categoria.find().sort({ nombre: 1 });
  res.status(200).json(categorias);
};

const crearCategoria = async (req, res) => {
  const { nombre } = req.body || {};
  const categoria = await Categoria.create({ nombre });
  res.status(201).json(categoria);
};

module.exports = { obtenerCategorias, crearCategoria };
