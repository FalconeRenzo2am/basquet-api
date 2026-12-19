const { Router } = require("express");
const authRoutes = require("./auth.routes");
const camisetasRoutes = require("./camisetas.routes");

const router = Router();

router.use("/auth", authRoutes);
router.use("/camisetas", camisetasRoutes);

module.exports = router;
