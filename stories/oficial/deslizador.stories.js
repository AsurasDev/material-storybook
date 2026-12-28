import { html } from 'lit';
import { fn } from 'storybook/test';
import '@material/web/slider/slider.js';
import { booleano, docs, evento, numero } from '../ayuda.js';

export default {
  title: 'Oficial/Deslizador',
  component: 'md-slider',
  parameters: docs('Permite elegir un valor o un rango dentro de un intervalo.'),
};

export const Interactivo = {
  args: { value: 40, min: 0, max: 100, step: 10, ticks: false, labeled: true, disabled: false, onChange: fn() },
  argTypes: {
    value: numero('Valor actual'),
    min: numero('Valor mínimo'),
    max: numero('Valor máximo'),
    step: numero('Incremento'),
    ticks: booleano('Muestra las marcas'),
    labeled: booleano('Muestra el valor al arrastrar'),
    disabled: booleano('Deshabilita el deslizador'),
    onChange: evento('Al confirmar un valor'),
  },
  render: (a) => html`<md-slider
    aria-label="Volumen"
    style="width: 320px"
    .min=${a.min}
    .max=${a.max}
    .step=${a.step}
    .value=${a.value}
    ?ticks=${a.ticks}
    ?labeled=${a.labeled}
    ?disabled=${a.disabled}
    @change=${(e) => a.onChange(e.target.value)}
  ></md-slider>`,
};

export const Rango = {
  render: () => html`<md-slider
    range
    labeled
    ticks
    step="10"
    value-start="20"
    value-end="70"
    aria-label-start="Precio mínimo"
    aria-label-end="Precio máximo"
    style="width: 320px"
  ></md-slider>`,
};

export const Deshabilitado = {
  render: () => html`<md-slider disabled value="50" aria-label="Volumen" style="width: 320px"></md-slider>`,
};
