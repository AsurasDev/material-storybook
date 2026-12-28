import { html } from 'lit';
import { docs } from '../ayuda.js';

export default {
  title: 'Fundamentos/Tipografía',
  parameters: docs('Escala tipográfica de M3 con Alumni Sans en `display`, `headline` y `title`, y Agdasima en `body` y `label`. Aplica las clases `md-typescale-*`.'),
};

const muestra = (rol, frase) =>
  ['large', 'medium', 'small'].map(
    (t) => html`<div style="padding: 12px 0; border-bottom: 1px solid var(--md-sys-color-outline-variant)">
      <div class="md-typescale-label-medium" style="color: var(--md-sys-color-on-surface-variant)">md-typescale-${rol}-${t}</div>
      <div class="md-typescale-${rol}-${t}">${frase}</div>
    </div>`,
  );

export const Titulos = {
  name: 'Títulos',
  render: () => html`${['display', 'headline', 'title'].map((r) => muestra(r, 'El pingüino añoró su cigüeña'))}`,
};

export const Textos = {
  render: () => html`${['body', 'label'].map((r) =>
    muestra(r, 'El veloz murciélago hindú comía feliz cardillo y kiwi. ¿Quién añadió 1.250 €?'),
  )}`,
};
