import { html } from 'lit';
import { html as htmlEstatico, unsafeStatic } from 'lit/static-html.js';
import '@material/web/field/filled-field.js';
import '@material/web/field/outlined-field.js';
import { booleano, docs, opcion, texto } from '../ayuda.js';

const VARIANTES = { 'md-filled-field': 'Relleno', 'md-outlined-field': 'Con contorno' };

export default {
  title: 'Oficial/Contenedor de campo',
  component: 'md-outlined-field',
  parameters: docs('Base visual de los campos de texto y los selectores. Úsalo solo para crear controles nuevos: no gestiona el valor, el foco ni la etiqueta accesible.'),
};

export const Interactivo = {
  args: { variante: 'md-outlined-field', label: 'Fecha', supportingText: 'Día de llegada', populated: true, focused: false, error: false, errorText: 'Fecha no disponible', disabled: false },
  argTypes: {
    variante: opcion(Object.keys(VARIANTES), 'Elemento que se usa', { control: { type: 'select', labels: VARIANTES } }),
    label: texto('Etiqueta flotante'),
    supportingText: texto('Texto de apoyo'),
    populated: booleano('El control tiene contenido: la etiqueta sube'),
    focused: booleano('Aspecto con foco'),
    error: booleano('Estado de error'),
    errorText: texto('Texto de error'),
    disabled: booleano('Aspecto deshabilitado'),
  },
  render: (a) => {
    const tag = unsafeStatic(a.variante);
    return htmlEstatico`<${tag}
      style="width: 280px"
      label=${a.label}
      supporting-text=${a.supportingText}
      ?populated=${a.populated}
      ?focused=${a.focused}
      ?error=${a.error}
      error-text=${a.errorText}
      ?disabled=${a.disabled}
    ><span>${a.populated ? '12 de mayo' : ''}</span></${tag}>`;
  },
};

export const Variantes = {
  render: () => html`<div class="fila">
    <md-filled-field label="Relleno" populated style="width: 200px"><span>Contenido</span></md-filled-field>
    <md-outlined-field label="Con contorno" populated style="width: 200px"><span>Contenido</span></md-outlined-field>
  </div>`,
};
