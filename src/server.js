import { app } from "./app.js";
import { config } from "./config/env.config.js";

console.log("Aplicación inicializada correctamente");
console.log(app);
console.log("Configuración cargada:", {
  port: config.port,
  nodeEnv: config.nodeEnv,
});
