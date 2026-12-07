# AGENTS.md — Backend de Mueblería Hermanos Jota

## Qué es este proyecto
API REST de un e-commerce de muebles. Express + MongoDB (Atlas) con Mongoose.
El frontend (React, en /client) consume esta API.

## Stack (no cambiar versiones ni agregar librerías sin pedirlo)
- Node 22 · Express 5 · Mongoose 9 · CommonJS (`require` / `module.exports`)
- Variables de entorno con `dotenv` (`server.js`) y `node --env-file=.env` (scripts CLI).
- Pruebas: `node --test` (sin Jest, sin Mocha).

## Estructura
- `app.js`: arma la app de Express, middlewares, routers y manejo de errores.
- `server.js`: carga `.env`, conecta a MongoDB y levanta el servidor HTTP.
- `middlewares/`: middlewares compartidos (`auth.js`, `logger.js`, `errorHandler.js` con 404 y manejador de errores central).
- `utils/db.js`: conexión a MongoDB.
- `scripts/`: scripts CLI standalone (`seed.js`, `imagenes-a-webp.js`).
- `models/`: un archivo por modelo en singular.
- `routes/`: solo definición de endpoints y middlewares.
- `controllers/`: lógica HTTP de cada recurso (nunca en `routes/`, `app.js` ni `server.js`); delega transacciones u operaciones complejas a `services/`.
- `services/`: lógica de negocio compleja y transacciones multi-modelo, desacoplada de `req`/`res`.

## Reglas de la API
- Rutas bajo `/api/<recurso-en-plural>`.
- Errores SIEMPRE con la forma `{ "error": "mensaje en español" }`.
- Códigos: 200 ok · 201 creado · 400 datos inválidos o id mal formado ·
  404 id con formato válido que no existe · 409 duplicado · 500 error del servidor.
- Los errores de Mongoose los traduce el manejador de errores central de `middlewares/errorHandler.js` (ValidationError → 400, CastError → 400, código 11000 → 409). No dupliques esa lógica en los controllers, services ni rutas.
- Nombres de campos en español, como el modelo Producto: nombre, descripcion, precio, stock, imagenUrl.

## Límites negativos (lo que NO hay que hacer)
- NO usar try/catch en las rutas: Express 5 manda solo los errores de rutas async al manejador.
- NO usar `{ new: true }` en findByIdAndUpdate: está deprecado en Mongoose 9. Usar `returnDocument: 'after'` y `runValidators: true`.
- NO devolver 500 cuando un recurso no existe: es 404.
- NO poner rutas fijas (ej. `/ofertas`) después de `/:id` en un router: Express tomaría "ofertas" como id.
- NO escribir el connection string en el código ni tocar el archivo .env.
- NO cambiar nombres de campos ni de rutas que ya existen: el frontend depende de ellos.
- NO modificar archivos fuera de lo que pide cada tarea. Si hace falta, preguntar primero.

## Reglas de trabajo
- Una tarea por vez. Al terminar cada tarea o fase, listá TODOS los archivos que tocaste (incluso cambios de formato) y por qué.
- NO corras comandos que escriban en la base (`npm test`, `npm run test:auth`, `npm run seed`) sin pedir permiso antes. Antes de dar una tarea por terminada, pedime permiso para correr los tests correspondientes y verificar que pasen.
- Si una regla de este archivo choca con el código que ya existe, avisá y preguntá antes de refactorizar código que no es parte de la tarea.
- Si la spec no define un caso, preguntá. No decidas.
- NO cambies los mensajes ni el formato de respuestas que ya existen.
- NO mates procesos, liberes puertos ni reinicies el servidor sin pedir permiso.
- Si la misma lógica va en dos rutas, usá una función o un middleware compartido.

## Seguridad (autenticación)

- NO leas, muestres ni copies el contenido de `.env`. Si necesitás una variable nueva, agregá la clave vacía a `.env.example` y avisá.
- NO escribas secretos en el código: el secreto del token se lee de `process.env.JWT_SECRET`.
- NUNCA devuelvas la contraseña ni su hash en una respuesta, ni la pongas en el payload del token.
- NO instales paquetes nuevos sin aprobación explícita en el ticket actual.
- NO modifiques `tests/auth.test.cjs` (pruebas de contrato). Si falla una prueba, se corrige el backend. Para crear nuevos archivos de prueba, pedí permiso y confirmación del nombre antes.