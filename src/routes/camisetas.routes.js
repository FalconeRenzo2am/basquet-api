const { Router } = require("express");
const c = require("../controllers/camisetas.controller");
const { verifyToken } = require("../middlewares/auth");
const validate = require("../middlewares/validate");
const {
  crearCamisetaSchema,
  editarCamisetaSchema,
  idParamSchema,
} = require("../validations/camiseta.validation");

const router = Router();

// ---------- Públicas ----------
router.get("/", c.listarPublicas);

// ---------- Privadas ----------
// IMPORTANTE: "/admin/todas" va ANTES de "/:id", si no Express tomaría "admin" como un id
router.get("/admin/todas", verifyToken, c.listarTodas);

router.get("/:id", validate(idParamSchema, "params"), c.obtenerPublica);

router.post("/", verifyToken, validate(crearCamisetaSchema), c.crear);
router.put(
  "/:id",
  verifyToken,
  validate(idParamSchema, "params"),
  validate(editarCamisetaSchema),
  c.editar
);
router.patch("/:id/restaurar", verifyToken, validate(idParamSchema, "params"), c.restaurar);
router.delete("/:id", verifyToken, validate(idParamSchema, "params"), c.bajaLogica);
router.delete("/:id/definitivo", verifyToken, validate(idParamSchema, "params"), c.bajaFisica);

module.exports = router;
