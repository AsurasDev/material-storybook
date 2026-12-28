import { html, nothing } from 'lit';
import { html as htmlEstatico, unsafeStatic } from 'lit/static-html.js';
import { fn } from 'storybook/test';
import '@material/web/button/elevated-button.js';
import '@material/web/button/filled-button.js';
import '@material/web/button/filled-tonal-button.js';
import '@material/web/button/outlined-button.js';
import '@material/web/button/text-button.js';
import '@material/web/icon/icon.js';
import { booleano, docs, evento, icono, opcion, texto } from '../ayuda.js';

const VARIANTES = {
  'md-filled-button': 'Relleno',
  'md-filled-tonal-button': 'Tonal',
  'md-elevated-button': 'Elevado',
  'md-outlined-button': 'Con contorno',
  'md-text-button': 'Texto',
};

export default {
  title: 'Oficial/Botones',
  component: 'md-filled-button',
  parameters: docs('Inician una acción. Usa un solo botón relleno por pantalla para la acción principal y los demás según su importancia.'),
};

export const Interactivo = {
  args: { variante: 'md-filled-button', etiqueta: 'Guardar', icono: '', trailingIcon: false, disabled: false, softDisabled: false, onClick: fn() },
  argTypes: {
    variante: opcion(Object.keys(VARIANTES), 'Elemento que se usa', { control: { type: 'select', labels: VARIANTES } }),
    etiqueta: texto('Texto del botón'),
    icono: texto('Nombre de un icono de Material Symbols'),
    trailingIcon: booleano('Coloca el icono después del texto'),
    disabled: booleano('Deshabilita el botón'),
    softDisabled: booleano('Lo deshabilita, pero sigue recibiendo el foco'),
    onClick: evento('Al pulsar el botón'),
  },
  render: (a) => {
    const tag = unsafeStatic(a.variante);
    return htmlEstatico`<${tag}
      ?trailing-icon=${a.trailingIcon}
      ?disabled=${a.disabled}
      ?soft-disabled=${a.softDisabled}
      @click=${a.onClick}
    >${a.etiqueta}${a.icono ? icono(a.icono, 'icon') : nothing}</${tag}>`;
  },
};

export const Variantes = {
  render: () => html`<div class="fila">
    <md-filled-button>Relleno</md-filled-button>
    <md-filled-tonal-button>Tonal</md-filled-tonal-button>
    <md-elevated-button>Elevado</md-elevated-button>
    <md-outlined-button>Con contorno</md-outlined-button>
    <md-text-button>Texto</md-text-button>
  </div>`,
};

export const ConIcono = {
  name: 'Con icono',
  render: () => html`<div class="fila">
    <md-filled-button>${icono('send', 'icon')}Enviar</md-filled-button>
    <md-filled-tonal-button>${icono('add', 'icon')}Añadir</md-filled-tonal-button>
    <md-elevated-button>${icono('download', 'icon')}Descargar</md-elevated-button>
    <md-outlined-button>${icono('edit', 'icon')}Editar</md-outlined-button>
    <md-text-button trailing-icon>Siguiente${icono('arrow_forward', 'icon')}</md-text-button>
  </div>`,
};

export const Deshabilitados = {
  render: () => html`<div class="fila">
    <md-filled-button disabled>Relleno</md-filled-button>
    <md-filled-tonal-button disabled>Tonal</md-filled-tonal-button>
    <md-elevated-button disabled>Elevado</md-elevated-button>
    <md-outlined-button disabled>Con contorno</md-outlined-button>
    <md-text-button disabled>Texto</md-text-button>
  </div>`,
};

export const Enlace = {
  render: () => html`<md-outlined-button href="https://m3.material.io" target="_blank">
    ${icono('open_in_new', 'icon')}Abrir la guía de Material 3
  </md-outlined-button>`,
};
