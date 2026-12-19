require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const routes = require("./routes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

// CORS: solo permitimos pedidos desde el/los dominios del frontend.
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim());

app.use(
  cors({
    origin(origin, callback) {
      // Sin origin = herramientas como Postman o pedidos del mismo servidor
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      callback(new Error("Origen no permitido por CORS"));
    },
  })
);

app.use(express.json());

// Antes de cada request nos aseguramos de tener la conexión a Mongo lista
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
});

app.get("/", (req, res) => {
  res.json({ message: "API de camisetas de básquet funcionando", error: false });
});

app.use("/api", routes);

app.use((req, res) => {
  res.status(404).json({ message: "Ruta no encontrada", error: true });
});

app.use(errorHandler);

module.exports = app;
