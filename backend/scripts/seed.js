const mongoose = require('mongoose');
const Producto = require('../models/Producto');
const Categoria = require('../models/Categoria');
const Usuario = require('../models/Usuario');
const bcrypt = require('bcrypt');
const productos = require('../data/productos');

async function seed() {
await mongoose.connect(process.env.MONGO_URI);

const nombresCategoria = [...new Set(productos.map((p) => p.categoria))];
await Categoria.deleteMany({});
const categorias = await Categoria.insertMany(
  nombresCategoria.map((nombre) => ({ nombre }))
);
console.log(`🌱 ${categorias.length} categorías cargadas en ${mongoose.connection.name}`);

// El array usa "imagen" e "id"; el modelo usa "imagenUrl" y Mongo pone su propio _id.
const categoriasPorNombre = Object.fromEntries(
  categorias.map((c) => [c.nombre, c._id])
);
// El array no trae stock: se carga 10 por producto para que se pueda comprar
// (POST /api/pedidos descuenta stock y rechaza la compra si no alcanza).
const documentos = productos.map(({ id, imagen, categoria, ...resto }) => ({
  stock: 10,
  ...resto,
  imagenUrl: imagen,
  categoria: categoriasPorNombre[categoria]
}));

await Producto.deleteMany({});
const creados = await Producto.insertMany(documentos);
console.log(`🌱 ${creados.length} productos cargados en ${mongoose.connection.name}`);

// Usuarios de prueba para el login (el modelo no hashea solo: se hashea acá).
await Usuario.deleteMany({});
await Usuario.create([
  { nombre: 'Admin Jota', email: 'admin@jota.com', password: await bcrypt.hash('admin123', 10), rol: 'admin' },
  { nombre: 'Cliente Demo', email: 'cliente@jota.com', password: await bcrypt.hash('cliente123', 10), rol: 'cliente' }
]);
console.log(`Usuarios de prueba cargados en ${mongoose.connection.name}: admin@jota.com y cliente@jota.com`);

await mongoose.disconnect();
}

seed().catch((error) => {
console.error(':x: Falló el seed:', error.message);
process.exit(1);
});