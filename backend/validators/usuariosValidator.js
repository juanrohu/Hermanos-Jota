const { z } = require("zod");

const emailSchema = z
  .string("El email es obligatorio")
  .trim()
  .toLowerCase()
  .pipe(z.email("El email no es válido"));

const loginSchema = z.object({
  email: emailSchema,
  password: z
    .string("La contraseña es obligatoria")
    .min(1, "La contraseña es obligatoria")
    .max(72, "La contraseña no puede superar los 72 caracteres"),
});

const registerSchema = z.object({
  nombre: z
    .string("El nombre es obligatorio")
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(100, "El nombre no puede superar los 100 caracteres"),
  email: emailSchema,
  password: z
    .string("La contraseña es obligatoria")
    .min(8, "La contraseña debe tener al menos 8 caracteres")
    .max(72, "La contraseña no puede superar los 72 caracteres"),
});

module.exports = {
  loginSchema,
  registerSchema,
};