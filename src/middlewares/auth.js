const jwt = require("jsonwebtoken");

// Protege las rutas privadas: exige el header  Authorization: Bearer <token>
const verifyToken = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token no proporcionado", error: true });
  }

  const token = header.split(" ")[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = payload.id; // lo usan los controladores para saber quién hace el pedido
    next();
  } catch (error) {
    const message =
      error.name === "TokenExpiredError" ? "La sesión expiró, volvé a iniciar sesión" : "Token inválido";
    return res.status(401).json({ message, error: true });
  }
};

module.exports = { verifyToken };
