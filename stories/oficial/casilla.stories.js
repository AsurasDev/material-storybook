import { html } from 'lit';
import { fn } from 'storybook/test';
import '@material/web/checkbox/checkbox.js';
import { booleano, docs, evento } from '../ayuda.js';

export default {
  title: 'Oficial/Casilla',
  component: 'md-checkbox',
  parameters: docs('Permite elegir una o varias opciones de una lista, o activar una sola.'),
};

export const Interactiva = {
  args: { checked: true, indeterminate: false, disabled: false, onChange: fn() },
  argTypes: {
    checked: booleano('Marcada'),
    indeterminate: booleano('Estado indeterminado'),
    disabled: booleano('Deshabilita la casilla'),
    onChange: evento('Al cambiar el estado'),
  },
  render: (a) => html`<label class="fila">
    <md-checkbox
      touch-target="wrapper"
      .checked=${a.checked}
      .indeterminate=${a.indeterminate}
      ?disabled=${a.disabled}
      @change=${a.onChange}
    ></md-checkbox>
    Recibir novedades
  </label>`,
};

export const Estados = {
  render: () => html`<div class="fila">
    <md-checkbox aria-label="Sin marcar"></md-checkbox>
    <md-checkbox checked aria-label="Marcada"></md-checkbox>
    <md-checkbox indeterminate aria-label="Indeterminada"></md-checkbox>
    <md-checkbox disabled aria-label="Deshabilitada"></md-checkbox>
    <md-checkbox disabled checked aria-label="Marcada y deshabilitada"></md-checkbox>
  </div>`,
};
