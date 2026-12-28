import { html } from 'lit';
import '@material/web/icon/icon.js';
import { booleano, docs, texto } from '../ayuda.js';

export default {
  title: 'Oficial/Icono',
  component: 'md-icon',
  parameters: docs('Muestra un icono de Material Symbols por su nombre. Hereda el color del texto y es decorativo por defecto (`aria-hidden`).'),
};

export const Interactivo = {
  args: { nombre: 'favorite', relleno: false },
  argTypes: { nombre: texto('Nombre del icono en Material Symbols'), relleno: booleano('Usa la versión rellena') },
  render: (a) => html`<md-icon class=${a.relleno ? 'icono-relleno' : ''}>${a.nombre}</md-icon>`,
};

export const TamanoYColor = {
  name: 'Tamaño y color',
  render: () => html`<div class="fila">
    <md-icon style="--md-icon-size: 20px">home</md-icon>
    <md-icon>home</md-icon>
    <md-icon style="--md-icon-size: 40px; color: var(--md-sys-color-primary)">home</md-icon>
    <md-icon style="--md-icon-size: 48px; color: var(--md-sys-color-extra)">home</md-icon>
  </div>`,
};
