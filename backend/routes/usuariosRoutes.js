const express = require("express");
const { verificarToken } = require("../middlewares/auth");
const { registro, login, perfil } = require("../controllers/usuariosController");
const { loginLimiter, registroLimiter } = require("../middlewares/rateLimiter");

const router = express.Router();

router.get("/perfil", verificarToken, perfil);

router.post("/registro", registroLimiter, registro);
router.post("/login", loginLimiter, login);

module.exports = router;
