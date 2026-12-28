import { html } from 'lit';
import { html as htmlEstatico, unsafeStatic } from 'lit/static-html.js';
import { fn } from 'storybook/test';
import '@material/web/icon/icon.js';
import '@material/web/iconbutton/icon-button.js';
import '@material/web/textfield/filled-text-field.js';
import '@material/web/textfield/outlined-text-field.js';
import { booleano, docs, evento, icono, numero, opcion, texto } from '../ayuda.js';

const VARIANTES = { 'md-filled-text-field': 'Relleno', 'md-outlined-text-field': 'Con contorno' };

export default {
  title: 'Oficial/Campo de texto',
  component: 'md-outlined-text-field',
  parameters: docs('Permite introducir y editar texto. Usa la misma variante en todo el formulario.'),
};

export const Interactivo = {
  args: {
    variante: 'md-outlined-text-field', label: 'Nombre', value: '', placeholder: '', type: 'text',
    supportingText: 'Como aparece en tu documento', error: false, errorText: 'Escribe tu nombre',
    maxLength: 40, required: false, readOnly: false, disabled: false, onInput: fn(),
  },
  argTypes: {
    variante: opcion(Object.keys(VARIANTES), 'Elemento que se usa', { control: { type: 'select', labels: VARIANTES } }),
    label: texto('Etiqueta flotante'),
    value: texto('Valor actual'),
    placeholder: texto('Ejemplo que se muestra con el campo vacío'),
    type: opcion(['text', 'email', 'number', 'password', 'search', 'tel', 'url', 'textarea'], 'Tipo de entrada'),
    supportingText: texto('Texto de apoyo'),
    error: booleano('Estado de error'),
    errorText: texto('Texto de error; sustituye al de apoyo'),
    maxLength: numero('Longitud máxima; muestra un contador. Usa -1 para quitarla'),
    required: booleano('Campo obligatorio'),
    readOnly: booleano('Solo lectura'),
    disabled: booleano('Deshabilita el campo'),
    onInput: evento('Al escribir'),
  },
  render: (a) => {
    const tag = unsafeStatic(a.variante);
    return htmlEstatico`<${tag}
      label=${a.label}
      .value=${a.value}
      placeholder=${a.placeholder}
      type=${a.type}
      supporting-text=${a.supportingText}
      ?error=${a.error}
      error-text=${a.errorText}
      .maxLength=${a.maxLength}
      ?required=${a.required}
      ?readonly=${a.readOnly}
      ?disabled=${a.disabled}
      @input=${(e) => a.onInput(e.target.value)}
    ></${tag}>`;
  },
};

export const Variantes = {
  render: () => html`<div class="fila">
    <md-filled-text-field label="Relleno" value="Texto"></md-filled-text-field>
    <md-outlined-text-field label="Con contorno" value="Texto"></md-outlined-text-field>
  </div>`,
};

export const IconosYAfijos = {
  name: 'Iconos y afijos',
  render: () => html`<div class="fila">
    <md-outlined-text-field label="Buscar" type="search">
      ${icono('search', 'leading-icon')}
      <md-icon-button slot="trailing-icon" aria-label="Buscar por voz">${icono('mic')}</md-icon-button>
    </md-outlined-text-field>
    <md-filled-text-field label="Importe" type="number" value="25" suffix-text="€"></md-filled-text-field>
    <md-filled-text-field label="Usuario" value="ana" prefix-text="@"></md-filled-text-field>
  </div>`,
};

export const Estados = {
  render: () => html`<div class="fila" style="align-items: start">
    <md-outlined-text-field label="Correo" value="ana@" error error-text="Escribe un correo válido">
      ${icono('error', 'trailing-icon')}
    </md-outlined-text-field>
    <md-outlined-text-field label="Obligatorio" required supporting-text="Necesario para continuar"></md-outlined-text-field>
    <md-outlined-text-field label="Solo lectura" value="ES-2041" readonly></md-outlined-text-field>
    <md-outlined-text-field label="Deshabilitado" value="Texto" disabled></md-outlined-text-field>
  </div>`,
};

export const Multilinea = {
  name: 'Multilínea',
  render: () => html`<md-outlined-text-field
    type="textarea"
    label="Comentarios"
    rows="4"
    maxlength="200"
    style="width: min(100%, 400px); resize: vertical"
  ></md-outlined-text-field>`,
};
