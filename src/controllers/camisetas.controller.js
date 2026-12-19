const Camiseta = require("../models/Camiseta");

const noEncontrada = (res) =>
  res.status(404).json({ message: "Camiseta no encontrada", error: true });

// ---------- PÚBLICAS ----------

// GET /api/camisetas  — solo las activas (baja lógica = no se muestran). Filtro opcional ?liga=NBA
const listarPublicas = async (req, res, next) => {
  try {
    const filtro = { activo: true };
    if (req.query.liga) filtro.liga = req.query.liga;

    const camisetas = await Camiseta.find(filtro).sort({ createdAt: -1 });
    res.status(200).json({ message: "Camisetas obtenidas", error: false, data: camisetas });
  } catch (error) {
    next(error);
  }
};

// GET /api/camisetas/:id
const obtenerPublica = async (req, res, next) => {
  try {
    const camiseta = await Camiseta.findOne({ _id: req.params.id, activo: true });
    if (!camiseta) return noEncontrada(res);
    res.status(200).json({ message: "Camiseta obtenida", error: false, data: camiseta });
  } catch (error) {
    next(error);
  }
};

// ---------- PRIVADAS (requieren token) ----------

// GET /api/camisetas/admin/todas — incluye las inactivas, para poder restaurarlas
const listarTodas = async (req, res, next) => {
  try {
    const camisetas = await Camiseta.find().sort({ createdAt: -1 });
    res.status(200).json({ message: "Camisetas obtenidas", error: false, data: camisetas });
  } catch (error) {
    next(error);
  }
};

// POST /api/camisetas
const crear = async (req, res, next) => {
  try {
    const camiseta = await Camiseta.create({ ...req.body, creadoPor: req.userId });
    res.status(201).json({ message: "Camiseta creada", error: false, data: camiseta });
  } catch (error) {
    next(error);
  }
};

// PUT /api/camisetas/:id
const editar = async (req, res, next) => {
  try {
    const camiseta = await Camiseta.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!camiseta) return noEncontrada(res);
    res.status(200).json({ message: "Camiseta actualizada", error: false, data: camiseta });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/camisetas/:id — BAJA LÓGICA: queda guardada pero inactiva
const bajaLogica = async (req, res, next) => {
  try {
    const camiseta = await Camiseta.findByIdAndUpdate(
      req.params.id,
      { activo: false },
      { new: true }
    );
    if (!camiseta) return noEncontrada(res);
    res
      .status(200)
      .json({ message: "Camiseta dada de baja (baja lógica)", error: false, data: camiseta });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/camisetas/:id/restaurar — deshace la baja lógica
const restaurar = async (req, res, next) => {
  try {
    const camiseta = await Camiseta.findByIdAndUpdate(
      req.params.id,
      { activo: true },
      { new: true }
    );
    if (!camiseta) return noEncontrada(res);
    res.status(200).json({ message: "Camiseta restaurada", error: false, data: camiseta });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/camisetas/:id/definitivo — BAJA FÍSICA: se borra de la base de datos
const bajaFisica = async (req, res, next) => {
  try {
    const camiseta = await Camiseta.findByIdAndDelete(req.params.id);
    if (!camiseta) return noEncontrada(res);
    res
      .status(200)
      .json({ message: "Camiseta eliminada definitivamente (baja física)", error: false });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listarPublicas,
  obtenerPublica,
  listarTodas,
  crear,
  editar,
  bajaLogica,
  restaurar,
  bajaFisica,
};
