import { html } from 'lit';
import { docs } from '../ayuda.js';

const FORMAS = [
  ['none', '0px', 'Ninguna', 'Pantallas completas'],
  ['extra-small', '4px', 'Extrapequeña', 'Campos, menús, snackbar'],
  ['small', '8px', 'Pequeña', 'Chips'],
  ['medium', '12px', 'Mediana', 'Cards, FAB pequeño'],
  ['large', '16px', 'Grande', 'FAB'],
  ['extra-large', '28px', 'Extragrande', 'Diálogos, FAB grande'],
  ['full', '9999px', 'Completa', 'Botones, interruptores'],
];

export default {
  title: 'Fundamentos/Formas',
  parameters: docs('Escala de esquinas que usa `@material/web`. Cada valor se puede cambiar con `--md-sys-shape-corner-*`.'),
};

export const Escala = {
  render: () => html`<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 24px">
    ${FORMAS.map(
      ([rol, valor, nombre, uso]) => html`<div>
        <div style="height: 112px; background: var(--md-sys-color-primary-container); border-radius: var(--md-sys-shape-corner-${rol}, ${valor})"></div>
        <div class="md-typescale-title-medium" style="margin-top: 8px">${nombre}</div>
        <div class="md-typescale-body-medium">${rol} · ${valor}</div>
        <div class="md-typescale-body-medium" style="color: var(--md-sys-color-on-surface-variant)">${uso}</div>
      </div>`,
    )}
  </div>`,
};
