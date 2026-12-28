const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const LONGITUD_MINIMA = 8;

/** Devuelve el mensaje de error de cada campo, o una cadena vacía si es válido. */
export function validar({ correo, clave }) {
  let errorCorreo = '';
  if (!correo.trim()) errorCorreo = 'Escribe tu correo electrónico';
  else if (!CORREO.test(correo.trim())) errorCorreo = 'Escribe un correo válido, como ana@ejemplo.com';

  let errorClave = '';
  if (!clave) errorClave = 'Escribe tu contraseña';
  else if (clave.length < LONGITUD_MINIMA) errorClave = `Debe tener al menos ${LONGITUD_MINIMA} caracteres`;

  return { correo: errorCorreo, clave: errorClave };
}
