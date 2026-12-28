import { html, nothing } from 'lit';
import { html as htmlEstatico, unsafeStatic } from 'lit/static-html.js';
import { fn } from 'storybook/test';
import '@material/web/iconbutton/filled-icon-button.js';
import '@material/web/iconbutton/filled-tonal-icon-button.js';
import '@material/web/iconbutton/icon-button.js';
import '@material/web/iconbutton/outlined-icon-button.js';
import '@material/web/icon/icon.js';
import { booleano, docs, evento, icono, opcion, texto } from '../ayuda.js';

const VARIANTES = {
  'md-icon-button': 'Estándar',
  'md-filled-icon-button': 'Relleno',
  'md-filled-tonal-icon-button': 'Tonal',
  'md-outlined-icon-button': 'Con contorno',
};

export default {
  title: 'Oficial/Botones de icono',
  component: 'md-icon-button',
  parameters: docs('Acciones secundarias representadas con un icono. Necesitan siempre un `aria-label`.'),
};

export const Interactivo = {
  args: { variante: 'md-icon-button', icono: 'favorite', etiqueta: 'Marcar como favorito', toggle: true, selected: false, disabled: false, onChange: fn() },
  argTypes: {
    variante: opcion(Object.keys(VARIANTES), 'Elemento que se usa', { control: { type: 'select', labels: VARIANTES } }),
    icono: texto('Nombre de un icono de Material Symbols'),
    etiqueta: texto('Nombre accesible (`aria-label`)'),
    toggle: booleano('Alterna entre seleccionado y no seleccionado'),
    selected: booleano('Estado seleccionado; requiere `toggle`'),
    disabled: booleano('Deshabilita el botón'),
    onChange: evento('Al cambiar la selección'),
  },
  render: (a) => {
    const tag = unsafeStatic(a.variante);
    return htmlEstatico`<${tag}
      aria-label=${a.etiqueta}
      ?toggle=${a.toggle}
      .selected=${a.selected}
      ?disabled=${a.disabled}
      @change=${a.onChange}
    >${icono(a.icono)}${a.toggle ? html`<md-icon slot="selected" class="icono-relleno">${a.icono}</md-icon>` : nothing}</${tag}>`;
  },
};

export const Variantes = {
  render: () => html`<div class="fila">
    <md-icon-button aria-label="Ajustes">${icono('settings')}</md-icon-button>
    <md-filled-icon-button aria-label="Editar">${icono('edit')}</md-filled-icon-button>
    <md-filled-tonal-icon-button aria-label="Compartir">${icono('share')}</md-filled-tonal-icon-button>
    <md-outlined-icon-button aria-label="Guardar">${icono('bookmark')}</md-outlined-icon-button>
  </div>`,
};

const relleno = (nombre) => html`<md-icon slot="selected" class="icono-relleno">${nombre}</md-icon>`;

export const Alternables = {
  render: () => html`<div class="fila">
    <md-icon-button toggle selected aria-label="Favorito">${icono('favorite')}${relleno('favorite')}</md-icon-button>
    <md-filled-icon-button toggle selected aria-label="Favorito">${icono('favorite')}${relleno('favorite')}</md-filled-icon-button>
    <md-filled-tonal-icon-button toggle selected aria-label="Favorito">${icono('favorite')}${relleno('favorite')}</md-filled-tonal-icon-button>
    <md-outlined-icon-button toggle selected aria-label="Favorito">${icono('favorite')}${relleno('favorite')}</md-outlined-icon-button>
  </div>`,
};

export const Deshabilitados = {
  render: () => html`<div class="fila">
    <md-icon-button disabled aria-label="Ajustes">${icono('settings')}</md-icon-button>
    <md-filled-icon-button disabled aria-label="Editar">${icono('edit')}</md-filled-icon-button>
    <md-filled-tonal-icon-button disabled aria-label="Compartir">${icono('share')}</md-filled-tonal-icon-button>
    <md-outlined-icon-button disabled aria-label="Guardar">${icono('bookmark')}</md-outlined-icon-button>
  </div>`,
};
