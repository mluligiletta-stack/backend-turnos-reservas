import dotenv from "dotenv";

dotenv.config();

const rawPort = process.env.PORT?.trim();
if (!rawPort) {
  throw new Error("La variable PORT es requerida");
}

const port = Number(rawPort);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error(
    "La variable PORT debe ser un número entero válido entre 1 y 65535"
  );
}

const allowedEnvs = ["development", "production", "test"];
const nodeEnv = process.env.NODE_ENV?.trim();
if (!nodeEnv) {
  throw new Error("La variable NODE_ENV es requerida");
}

if (!allowedEnvs.includes(nodeEnv)) {
  throw new Error(
    `La variable NODE_ENV ("${nodeEnv}") no es válida. Valores permitidos: ${allowedEnvs.join(", ")}`
  );
}

export const config = {
  port,
  nodeEnv,
};