const mongoose = require("mongoose");

const LIGAS = ["NBA", "Euroliga", "Liga Nacional", "Selecciones", "Otra"];
const TALLES = ["S", "M", "L", "XL", "XXL"];

const camisetaSchema = new mongoose.Schema(
  {
    equipo: { type: String, required: true, trim: true },
    jugador: { type: String, trim: true, default: "" },
    numero: { type: Number, min: 0, max: 99 },
    liga: { type: String, enum: LIGAS, required: true },
    temporada: { type: String, required: true, trim: true },
    talle: { type: String, enum: TALLES, required: true },
    precio: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    imagen: { type: String, trim: true, default: "" },
    descripcion: { type: String, trim: true, default: "" },
    // Baja lógica: en vez de borrar, se marca como inactiva y deja de verse en la página pública
    activo: { type: Boolean, default: true },
    creadoPor: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Camiseta", camisetaSchema);
module.exports.LIGAS = LIGAS;
module.exports.TALLES = TALLES;
