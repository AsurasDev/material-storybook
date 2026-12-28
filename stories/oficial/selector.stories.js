import { html } from 'lit';
import { html as htmlEstatico, unsafeStatic } from 'lit/static-html.js';
import { fn } from 'storybook/test';
import '@material/web/icon/icon.js';
import '@material/web/select/filled-select.js';
import '@material/web/select/outlined-select.js';
import '@material/web/select/select-option.js';
import { booleano, docs, evento, icono, opcion, texto } from '../ayuda.js';

const VARIANTES = { 'md-filled-select': 'Relleno', 'md-outlined-select': 'Con contorno' };
const CIUDADES = ['Bogotá', 'Buenos Aires', 'Ciudad de México', 'Madrid'];

export default {
  title: 'Oficial/Selector',
  component: 'md-filled-select',
  parameters: docs('Muestra una lista de opciones en un menú y permite elegir una.'),
  decorators: [(historia) => html`<div style="min-height: 280px">${historia()}</div>`],
};

const opciones = (elegida) =>
  CIUDADES.map(
    (c) => html`<md-select-option value=${c} ?selected=${c === elegida}><div slot="headline">${c}</div></md-select-option>`,
  );

export const Interactivo = {
  args: { variante: 'md-outlined-select', label: 'Ciudad', supportingText: 'Elige la más cercana', error: false, errorText: 'Elige una ciudad', required: false, disabled: false, onChange: fn() },
  argTypes: {
    variante: opcion(Object.keys(VARIANTES), 'Elemento que se usa', { control: { type: 'select', labels: VARIANTES } }),
    label: texto('Etiqueta'),
    supportingText: texto('Texto de apoyo'),
    error: booleano('Estado de error'),
    errorText: texto('Texto de error; sustituye al de apoyo'),
    required: booleano('Campo obligatorio'),
    disabled: booleano('Deshabilita el selector'),
    onChange: evento('Al elegir una opción'),
  },
  render: (a) => {
    const tag = unsafeStatic(a.variante);
    return htmlEstatico`<${tag}
      label=${a.label}
      supporting-text=${a.supportingText}
      ?error=${a.error}
      error-text=${a.errorText}
      ?required=${a.required}
      ?disabled=${a.disabled}
      @change=${(e) => a.onChange(e.target.value)}
    >${opciones()}</${tag}>`;
  },
};

export const Variantes = {
  render: () => html`<div class="fila">
    <md-filled-select label="Ciudad">${icono('location_on', 'leading-icon')}${opciones('Madrid')}</md-filled-select>
    <md-outlined-select label="Ciudad">${icono('location_on', 'leading-icon')}${opciones('Bogotá')}</md-outlined-select>
    <md-outlined-select label="Ciudad" disabled>${opciones('Madrid')}</md-outlined-select>
    <md-outlined-select label="Ciudad" required error error-text="Elige una ciudad">${opciones()}</md-outlined-select>
  </div>`,
};
