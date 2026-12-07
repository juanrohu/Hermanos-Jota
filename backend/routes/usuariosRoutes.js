const express = require("express");
const { verificarToken } = require("../middlewares/auth");
const { registro, login, perfil } = require("../controllers/usuariosController");

const router = express.Router();

router.get("/perfil", verificarToken, perfil);

router.post("/registro", registro);
router.post("/login", login);

module.exports = router;
