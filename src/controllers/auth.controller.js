const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // password tiene select:false en el modelo, por eso hay que pedirlo explícitamente
    const user = await User.findOne({ email }).select("+password");

    // Mismo mensaje si falla el email o la contraseña, para no revelar qué usuarios existen
    const credencialesInvalidas = () =>
      res.status(401).json({ message: "Email o contraseña incorrectos", error: true });

    if (!user) return credencialesInvalidas();

    const coincide = await bcrypt.compare(password, user.password);
    if (!coincide) return credencialesInvalidas();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "2h",
    });

    res.status(200).json({
      message: "Sesión iniciada correctamente",
      error: false,
      data: { token, user: { id: user._id, nombre: user.nombre, email: user.email } },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/auth/me  (privada) — el frontend la usa para saber si el token guardado sigue siendo válido
const me = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(401).json({ message: "Usuario no encontrado", error: true });
    }
    res.status(200).json({
      message: "Usuario autenticado",
      error: false,
      data: { id: user._id, nombre: user.nombre, email: user.email },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { login, me };
