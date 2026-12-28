import { html } from 'lit';
import '@material/web/button/filled-button.js';
import '@material/web/button/text-button.js';
import '../../src/propio/card.js';
import { docs, opcion, texto } from '../ayuda.js';
import { noOficial } from './aviso.js';

const VARIANTES = { elevada: 'Elevada', rellena: 'Rellena', contorno: 'Con contorno' };

export default {
  title: 'Propio/Card',
  component: 'propio-card',
  tags: ['no-oficial'],
  decorators: [noOficial],
  parameters: docs('**No oficial.** `@material/web` solo ofrece cards experimentales en `labs`. Con `href`, toda la card es un enlace y no debe contener otros controles.'),
};

const cuerpo = (titulo, detalle) => html`
  <div class="md-typescale-title-large">${titulo}</div>
  <p style="margin: 8px 0 0; color: var(--md-sys-color-on-surface-variant)">${detalle}</p>
`;

const imagen = html`<svg slot="media" viewBox="0 0 320 160" role="img" aria-label="Ilustración de montañas">
  <rect width="320" height="160" rx="12" fill="var(--md-sys-color-extra-container)"></rect>
  <circle cx="248" cy="48" r="20" fill="var(--md-sys-color-primary-container)"></circle>
  <path d="M0 160 90 60l60 66 40-36 130 70Z" fill="var(--md-sys-color-extra)" clip-path="inset(0 round 0 0 12px 12px)"></path>
</svg>`;

export const Interactiva = {
  args: { variante: 'elevada', titulo: 'Ruta por los Pirineos', detalle: 'Tres días, dificultad media.' },
  argTypes: {
    variante: opcion(Object.keys(VARIANTES), 'Aspecto', { control: { type: 'select', labels: VARIANTES } }),
    titulo: texto('Título'),
    detalle: texto('Texto de apoyo'),
  },
  render: (a) => html`<propio-card variante=${a.variante} style="max-width: 320px">
    ${imagen} ${cuerpo(a.titulo, a.detalle)}
    <md-text-button slot="acciones">Detalles</md-text-button>
    <md-filled-button slot="acciones">Reservar</md-filled-button>
  </propio-card>`,
};

export const Variantes = {
  render: () => html`<div class="fila">
    ${Object.entries(VARIANTES).map(
      ([v, nombre]) => html`<propio-card variante=${v} style="width: 240px">${cuerpo(nombre, 'Texto de apoyo de la card.')}</propio-card>`,
    )}
  </div>`,
};

export const Enlace = {
  render: () => html`<propio-card variante="contorno" href="https://m3.material.io/components/cards" etiqueta="Guía de cards" style="max-width: 320px">
    ${cuerpo('Guía de cards', 'Toda la superficie es un enlace.')}
  </propio-card>`,
};
