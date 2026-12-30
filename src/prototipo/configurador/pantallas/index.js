import campana from './campana.js';
import capacidades from './capacidades.js';
import catalogos from './catalogos.js';
import extensiones from './extensiones.js';
import inicio from './inicio.js';
import mundo from './mundo.js';
import progresion from './progresion.js';
import recorrido from './recorrido.js';
import simulador from './simulador.js';
import sistema from './sistema.js';
import validacion from './validacion.js';
import versiones from './versiones.js';

/** Destinos del panel de navegación, agrupados. */
export const GRUPOS = [
  { destinos: [inicio] },
  { titulo: 'Definir', destinos: [sistema, catalogos, recorrido, progresion, capacidades] },
  { titulo: 'Adaptar', destinos: [mundo, extensiones, campana] },
  { titulo: 'Comprobar', destinos: [simulador, { ...validacion, aviso: '5' }, versiones] },
];

export const PANTALLAS = Object.fromEntries(
  [inicio, sistema, catalogos, recorrido, progresion, capacidades, mundo, extensiones, campana, simulador, validacion, versiones].map((p) => [p.id, p]),
);
