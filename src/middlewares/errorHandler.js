// Manejo centralizado de errores: cualquier next(error) termina acá.
const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.name === "ValidationError") {
    const message = Object.values(err.errors)[0].message;
    return res.status(400).json({ message, error: true });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ message: "El id no es válido", error: true });
  }

  if (err.message === "Origen no permitido por CORS") {
    return res.status(403).json({ message: err.message, error: true });
  }

  res.status(500).json({ message: "Error interno del servidor", error: true });
};

module.exports = errorHandler;
