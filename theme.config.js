/**
 * Única fuente de verdad del tema. Es el único archivo escrito a mano que
 * puede contener colores hex. Tras cambiarlo, ejecuta `npm run theme`.
 */
export default {
  color: {
    // Color semilla. Con SchemeContent, «Color match» conserva este color en primary-container.
    semilla: '#FFDE3F',

    // Colores extra. Cada uno genera --md-sys-color-{nombre}, on-{nombre},
    // {nombre}-container y on-{nombre}-container.
    extras: [{ nombre: 'extra', valor: '#62A1AF', armonizar: false }],
  },

  tipografia: {
    // Roles display, headline y title.
    titulos: { familia: 'Alumni Sans Variable', respaldo: 'sans-serif' },
    // Roles body y label. Agdasima solo tiene pesos 400 y 700: label usa 700 en vez de 500.
    textos: { familia: 'Agdasima', respaldo: 'sans-serif', pesoLabel: 700 },
  },

  // Valores exportados por Material Theme Builder (claro, contraste normal).
  // Si el resultado no coincide, `npm run theme` falla sin escribir nada.
  control: {
    primary: '#6e5d00',
    'primary-container': '#ffde3f',
    'tertiary-container': '#c6ed6b',
  },
};
