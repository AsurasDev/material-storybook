import { html } from 'lit';
import '@material/web/icon/icon.js';
import '@material/web/iconbutton/icon-button.js';
import '../../src/propio/barra-superior.js';
import { docs, icono, numero, opcion, texto } from '../ayuda.js';
import { noOficial } from './aviso.js';

const VARIANTES = ['pequena', 'centrada', 'mediana', 'grande'];

export default {
  title: 'Propio/Barra superior',
  component: 'propio-barra-superior',
  tags: ['no-oficial'],
  decorators: [noOficial],
  parameters: docs('**No oficial.** `@material/web` no incluye barra superior. Esta sigue las medidas y los colores de M3; las variantes mediana y grande no se contraen al desplazar.'),
};

const contenido = html`
  <md-icon-button slot="navegacion" aria-label="Abrir menú">${icono('menu')}</md-icon-button>
  <md-icon-button slot="acciones" aria-label="Buscar">${icono('search')}</md-icon-button>
  <md-icon-button slot="acciones" aria-label="Más opciones">${icono('more_vert')}</md-icon-button>
`;

export const Interactiva = {
  args: { titulo: 'Mis viajes', variante: 'pequena', nivel: 2 },
  argTypes: {
    titulo: texto('Título de la pantalla'),
    variante: opcion(VARIANTES, 'Disposición'),
    nivel: numero('Nivel de encabezado del título', { control: { type: 'number', min: 1, max: 6 } }),
  },
  render: (a) => html`<propio-barra-superior titulo=${a.titulo} variante=${a.variante} nivel=${a.nivel}>${contenido}</propio-barra-superior>`,
};

export const Variantes = {
  render: () => html`<div style="display: grid; gap: 24px">
    ${VARIANTES.map((v) => html`<propio-barra-superior titulo="Mis viajes" variante=${v} nivel="2">${contenido}</propio-barra-superior>`)}
  </div>`,
};

export const AlDesplazar = {
  name: 'Al desplazar',
  render: () => html`<div tabindex="0" role="region" aria-label="Lista de viajes" style="height: 280px; overflow: auto">
    <propio-barra-superior titulo="Mis viajes" nivel="2">${contenido}</propio-barra-superior>
    ${Array.from({ length: 12 }, (_, i) => html`<p style="margin: 0; padding: 12px 16px">Viaje ${i + 1}</p>`)}
  </div>`,
};
