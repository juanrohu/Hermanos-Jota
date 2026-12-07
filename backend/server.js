require("dotenv").config();
const app = require("./app");
const conectarDB = require("./utils/db");

async function startServer() {
  try {
    await conectarDB();

    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Error al iniciar el servidor:", error.message);
    process.exit(1);
  }
}
startServer();
