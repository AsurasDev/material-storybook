/** Cuenta ficticia del prototipo. No hay servidor ni se guarda ningún dato. */
export const CUENTA_DEMO = { correo: 'demo@ejemplo.com', clave: 'material3' };

/** Simula la respuesta de un servidor. */
export async function autenticar({ correo, clave }, espera = 900) {
  await new Promise((listo) => setTimeout(listo, espera));
  return correo.trim().toLowerCase() === CUENTA_DEMO.correo && clave === CUENTA_DEMO.clave;
}
