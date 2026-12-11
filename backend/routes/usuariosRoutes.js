const express = require("express");
const { verificarToken } = require("../middlewares/auth");
const { registro, login, perfil } = require("../controllers/usuariosController");
const { loginLimiter, registroLimiter } = require("../middlewares/rateLimiter");
const { validate } = require("../middlewares/validate");
const { loginSchema, registerSchema } = require("../validators/usuariosValidator");

const router = express.Router();

router.get("/perfil", verificarToken, perfil);

router.post("/registro", registroLimiter, validate(registerSchema), registro);
router.post("/login", loginLimiter, validate(loginSchema), login);

module.exports = router;
