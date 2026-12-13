console.log("Sistema de gestión de turnos y reservas");
import { ServiceManager } from "./ServiceManager.js";

const manager = new ServiceManager();

manager.addService({
  id: 1,
  name: "Consulta",
  price: 5000,
});

manager.addService({
  id: 2,
  name: "Masaje",
  price: 8000,
});

function consultarServiciosAsync() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(manager.getServices());
    }, 1000);
  });
}

async function iniciarSistema() {
  console.log("1. Solicitud recibida - Sistema de gestión de turnos y reservas");
  console.log("2. El servidor continúa trabajando mientras se consultan datos...");

  try {
    const servicios = await consultarServiciosAsync();
    console.log("3. Servicios disponibles:", servicios);
    console.log("Servicio ID 1:", manager.getServiceById(1));
    console.log("Servicio ID 99 (inexistente):", manager.getServiceById(99));
  } catch (error) {
    console.error("Error al consultar los servicios:", error);
  }
}

iniciarSistema();