const { Router } = require("express");
const { login, me } = require("../controllers/auth.controller");
const { verifyToken } = require("../middlewares/auth");
const validate = require("../middlewares/validate");
const { loginSchema } = require("../validations/auth.validation");

const router = Router();

router.post("/login", validate(loginSchema), login);
router.get("/me", verifyToken, me);

module.exports = router;
