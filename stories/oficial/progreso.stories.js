import { html } from 'lit';
import '@material/web/progress/circular-progress.js';
import '@material/web/progress/linear-progress.js';
import { booleano, docs, numero } from '../ayuda.js';

export default {
  title: 'Oficial/Indicadores de progreso',
  component: 'md-linear-progress',
  parameters: docs('Muestran el avance de un proceso, con un valor conocido o de forma indeterminada.'),
};

const argTypes = {
  value: numero('Avance actual', { control: { type: 'range', min: 0, max: 1, step: 0.05 } }),
  buffer: numero('Avance del búfer', { control: { type: 'range', min: 0, max: 1, step: 0.05 } }),
  indeterminate: booleano('Duración desconocida'),
  fourColor: booleano('Alterna cuatro colores; requiere `indeterminate`'),
};

export const Lineal = {
  args: { value: 0.6, buffer: 0.8, indeterminate: false, fourColor: false },
  argTypes,
  render: (a) => html`<md-linear-progress
    aria-label="Descarga"
    style="max-width: 400px"
    .value=${a.value}
    .buffer=${a.buffer}
    ?indeterminate=${a.indeterminate}
    ?four-color=${a.fourColor}
  ></md-linear-progress>`,
};

const { buffer: _, ...argTypesCircular } = argTypes;

export const Circular = {
  args: { value: 0.6, indeterminate: false, fourColor: false },
  argTypes: argTypesCircular,
  render: (a) => html`<md-circular-progress
    aria-label="Carga"
    .value=${a.value}
    ?indeterminate=${a.indeterminate}
    ?four-color=${a.fourColor}
  ></md-circular-progress>`,
};

export const Indeterminados = {
  render: () => html`<div class="fila">
    <md-circular-progress indeterminate aria-label="Cargando"></md-circular-progress>
    <md-circular-progress indeterminate four-color aria-label="Cargando en cuatro colores"></md-circular-progress>
    <md-linear-progress indeterminate aria-label="Cargando" style="width: 240px"></md-linear-progress>
  </div>`,
};
