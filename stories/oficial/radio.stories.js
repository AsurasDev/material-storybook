import { html } from 'lit';
import { fn } from 'storybook/test';
import '@material/web/radio/radio.js';
import { booleano, docs, evento } from '../ayuda.js';

export default {
  title: 'Oficial/Botón de opción',
  component: 'md-radio',
  parameters: docs('Permite elegir una sola opción de un grupo. Las opciones comparten el mismo `name`.'),
};

const opciones = ['Envío estándar', 'Envío urgente', 'Recogida en tienda'];

export const Interactivo = {
  args: { disabled: false, onChange: fn() },
  argTypes: { disabled: booleano('Deshabilita el grupo'), onChange: evento('Al elegir una opción') },
  render: (a) => html`<div role="radiogroup" aria-label="Tipo de envío" class="columna">
    ${opciones.map(
      (o, i) => html`<label class="fila">
        <md-radio name="envio" value=${o} ?checked=${i === 0} ?disabled=${a.disabled} @change=${a.onChange}></md-radio>
        ${o}
      </label>`,
    )}
  </div>`,
};

export const Estados = {
  render: () => html`<div class="fila">
    <md-radio name="e1" aria-label="Sin elegir"></md-radio>
    <md-radio name="e2" checked aria-label="Elegida"></md-radio>
    <md-radio name="e3" disabled aria-label="Deshabilitada"></md-radio>
    <md-radio name="e4" checked disabled aria-label="Elegida y deshabilitada"></md-radio>
  </div>`,
};
