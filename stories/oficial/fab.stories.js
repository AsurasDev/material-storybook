import { html } from 'lit';
import { fn } from 'storybook/test';
import '@material/web/fab/branded-fab.js';
import '@material/web/fab/fab.js';
import '@material/web/icon/icon.js';
import { booleano, docs, evento, icono, opcion, texto } from '../ayuda.js';

export default {
  title: 'Oficial/FAB',
  component: 'md-fab',
  parameters: docs('Botón de acción flotante para la acción más importante de la pantalla. Con `label` se convierte en FAB extendido.'),
};

export const Interactivo = {
  args: { variant: 'primary', size: 'medium', label: '', icono: 'edit', etiqueta: 'Redactar', lowered: false, onClick: fn() },
  argTypes: {
    variant: opcion(['surface', 'primary', 'secondary', 'tertiary'], 'Color del FAB'),
    size: opcion(['small', 'medium', 'large'], 'Tamaño; no se aplica al FAB extendido'),
    label: texto('Texto visible; convierte el FAB en extendido'),
    icono: texto('Nombre de un icono de Material Symbols'),
    etiqueta: texto('Nombre accesible cuando no hay texto visible'),
    lowered: booleano('Reduce la elevación'),
    onClick: evento('Al pulsar el FAB'),
  },
  render: (a) => html`<md-fab
    variant=${a.variant}
    size=${a.size}
    label=${a.label}
    aria-label=${a.label || a.etiqueta}
    ?lowered=${a.lowered}
    @click=${a.onClick}
  >${icono(a.icono, 'icon')}</md-fab>`,
};

export const Colores = {
  render: () => html`<div class="fila">
    ${['surface', 'primary', 'secondary', 'tertiary'].map(
      (v) => html`<md-fab variant=${v} aria-label="Añadir">${icono('add', 'icon')}</md-fab>`,
    )}
  </div>`,
};

export const Tamanos = {
  name: 'Tamaños',
  render: () => html`<div class="fila">
    ${['small', 'medium', 'large'].map(
      (t) => html`<md-fab variant="primary" size=${t} aria-label="Añadir">${icono('add', 'icon')}</md-fab>`,
    )}
  </div>`,
};

export const Extendido = {
  render: () => html`<div class="fila">
    <md-fab variant="primary" label="Redactar">${icono('edit', 'icon')}</md-fab>
    <md-fab variant="tertiary" label="Nuevo viaje"></md-fab>
  </div>`,
};

export const DeMarca = {
  name: 'De marca',
  parameters: docs('`md-branded-fab` reserva el espacio para un logotipo a color. Aquí el dibujo usa los colores del tema.'),
  render: () => {
    const logo = html`<svg slot="icon" viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="13" cy="18" r="10" fill="var(--md-sys-color-primary-container)"></circle>
      <circle cx="23" cy="18" r="10" fill="var(--md-sys-color-extra-container)" fill-opacity="0.8"></circle>
    </svg>`;
    return html`<div class="fila">
      <md-branded-fab aria-label="Crear">${logo}</md-branded-fab>
      <md-branded-fab size="large" aria-label="Crear">${logo}</md-branded-fab>
      <md-branded-fab label="Crear">${logo}</md-branded-fab>
    </div>`;
  },
};
