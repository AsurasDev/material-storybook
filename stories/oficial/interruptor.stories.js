import { html } from 'lit';
import { fn } from 'storybook/test';
import '@material/web/switch/switch.js';
import { booleano, docs, evento } from '../ayuda.js';

export default {
  title: 'Oficial/Interruptor',
  component: 'md-switch',
  parameters: docs('Activa o desactiva un ajuste con efecto inmediato.'),
};

export const Interactivo = {
  args: { selected: true, icons: false, showOnlySelectedIcon: false, disabled: false, onChange: fn() },
  argTypes: {
    selected: booleano('Activado'),
    icons: booleano('Muestra iconos en ambos estados'),
    showOnlySelectedIcon: booleano('Muestra el icono solo cuando está activado'),
    disabled: booleano('Deshabilita el interruptor'),
    onChange: evento('Al cambiar el estado'),
  },
  render: (a) => html`<label class="fila">
    Modo avión
    <md-switch
      .selected=${a.selected}
      ?icons=${a.icons}
      ?show-only-selected-icon=${a.showOnlySelectedIcon}
      ?disabled=${a.disabled}
      @change=${a.onChange}
    ></md-switch>
  </label>`,
};

export const Estados = {
  render: () => html`<div class="fila">
    <md-switch aria-label="Desactivado"></md-switch>
    <md-switch selected aria-label="Activado"></md-switch>
    <md-switch icons aria-label="Desactivado con icono"></md-switch>
    <md-switch icons selected aria-label="Activado con icono"></md-switch>
    <md-switch disabled aria-label="Deshabilitado"></md-switch>
    <md-switch disabled selected aria-label="Activado y deshabilitado"></md-switch>
  </div>`,
};
