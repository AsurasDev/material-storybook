import { html } from 'lit';

/** Icono de Material Symbols. `ranura` lo coloca en un slot del componente. */
export const icono = (nombre, ranura) =>
  ranura ? html`<md-icon slot=${ranura}>${nombre}</md-icon>` : html`<md-icon>${nombre}</md-icon>`;

// Atajos para describir los controles en español.
const control = (tipo) => (description, extra = {}) => ({ control: tipo, description, ...extra });
export const texto = control('text');
export const booleano = control('boolean');
export const numero = (description, extra = {}) => ({ control: { type: 'number' }, description, ...extra });
export const opcion = (options, description, extra = {}) => ({ control: 'select', options, description, ...extra });

/** Registra eventos en el panel Actions. */
export const evento = (description) => ({ description, control: false, table: { category: 'eventos' } });

/** Descripción que aparece en la página de documentación. */
export const docs = (component) => ({ docs: { description: { component } } });
