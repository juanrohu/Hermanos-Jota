const mongoose = require("mongoose");

const productoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, "El nombre es obligatorio"],
    trim: true
  },
  categoria: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Categoria"
  },
  precio: {
    type: Number,
    required: [true, "El precio es obligatorio"],
    min: 0
},
  imagenUrl: {
    type: String
},
  descripcion: {
    type: String
  },
  stock: {
    type: Number,
    default: 0,
    min: 0
  },
  destacado:{
    type: Boolean,
    default: false
  },
  fabricacion:[{
    label:{
        type: String,
        required: true,
        trim: true
    },
    value:{
        type: String,
        required: true,
        trim: true
    }
  }]  
}, 
{ timestamps: true });

const Producto = mongoose.model("Producto", productoSchema, "products");

module.exports = Producto;