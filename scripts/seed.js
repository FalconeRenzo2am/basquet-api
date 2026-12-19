// Uso: npm run seed
// Crea el usuario administrador (si no existe) y carga camisetas de ejemplo (si la colección está vacía).
require("dotenv").config();
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const connectDB = require("../src/config/db");
const User = require("../src/models/User");
const Camiseta = require("../src/models/Camiseta");

const img = (texto) => `https://placehold.co/400x500?text=${encodeURIComponent(texto)}`;

const ejemplos = [
  { equipo: "Los Angeles Lakers", jugador: "LeBron James", numero: 23, liga: "NBA", temporada: "2023-24", talle: "L", precio: 95000, stock: 5, imagen: img("Lakers 23"), descripcion: "Camiseta Icon Edition" },
  { equipo: "Golden State Warriors", jugador: "Stephen Curry", numero: 30, liga: "NBA", temporada: "2023-24", talle: "M", precio: 92000, stock: 4, imagen: img("Warriors 30"), descripcion: "Camiseta Statement Edition" },
  { equipo: "Chicago Bulls", jugador: "Michael Jordan", numero: 23, liga: "NBA", temporada: "1997-98", talle: "XL", precio: 120000, stock: 2, imagen: img("Bulls 23"), descripcion: "Réplica retro" },
  { equipo: "Boston Celtics", jugador: "Jayson Tatum", numero: 0, liga: "NBA", temporada: "2023-24", talle: "L", precio: 90000, stock: 6, imagen: img("Celtics 0"), descripcion: "Camiseta Icon Edition" },
  { equipo: "Real Madrid", jugador: "", liga: "Euroliga", temporada: "2023-24", talle: "M", precio: 70000, stock: 8, imagen: img("Real Madrid"), descripcion: "Camiseta oficial de local" },
  { equipo: "Argentina", jugador: "Luis Scola", numero: 4, liga: "Selecciones", temporada: "2019", talle: "L", precio: 65000, stock: 3, imagen: img("Argentina 4"), descripcion: "Camiseta de la Generación Dorada" },
  { equipo: "Quimsa", jugador: "", liga: "Liga Nacional", temporada: "2024-25", talle: "M", precio: 45000, stock: 10, imagen: img("Quimsa"), descripcion: "Camiseta oficial de local" },
];

async function run() {
  await connectDB();

  const email = (process.env.ADMIN_EMAIL || "admin@basquet.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "Admin1234";

  let admin = await User.findOne({ email });
  if (!admin) {
    const hash = await bcrypt.hash(password, 10);
    admin = await User.create({ nombre: "Administrador", email, password: hash });
    console.log(`Usuario admin creado: ${email}`);
  } else {
    console.log(`El usuario admin ya existía: ${email}`);
  }

  const cantidad = await Camiseta.countDocuments();
  if (cantidad === 0) {
    await Camiseta.insertMany(ejemplos.map((e) => ({ ...e, creadoPor: admin._id })));
    console.log(`${ejemplos.length} camisetas de ejemplo cargadas`);
  } else {
    console.log(`Ya hay ${cantidad} camisetas, no se cargan ejemplos`);
  }

  await mongoose.disconnect();
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
