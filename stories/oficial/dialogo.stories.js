import { html } from 'lit';
import { fn } from 'storybook/test';
import '@material/web/button/filled-button.js';
import '@material/web/button/text-button.js';
import '@material/web/dialog/dialog.js';
import '@material/web/icon/icon.js';
import '@material/web/textfield/outlined-text-field.js';
import { booleano, docs, evento, icono, texto } from '../ayuda.js';

export default {
  title: 'Oficial/Diálogo',
  component: 'md-dialog',
  parameters: docs('Interrumpe el flujo para pedir una decisión o información. `returnValue` contiene el `value` del botón con el que se cerró.'),
};

const abrir = (e) => e.currentTarget.nextElementSibling.show();

export const Interactivo = {
  args: { titular: '¿Descartar el borrador?', contenido: 'Perderás los cambios que no hayas guardado.', quick: false, onClose: fn() },
  argTypes: {
    titular: texto('Título del diálogo'),
    contenido: texto('Texto del cuerpo'),
    quick: booleano('Abre y cierra sin animación'),
    onClose: evento('Al cerrarse; devuelve `returnValue`'),
  },
  render: (a) => html`<md-filled-button @click=${abrir}>Abrir diálogo</md-filled-button>
    <md-dialog ?quick=${a.quick} @close=${(e) => a.onClose(e.target.returnValue)}>
      <div slot="headline">${a.titular}</div>
      <form slot="content" method="dialog" id="dialogo-interactivo">${a.contenido}</form>
      <div slot="actions">
        <md-text-button form="dialogo-interactivo" value="cancelar">Cancelar</md-text-button>
        <md-text-button form="dialogo-interactivo" value="descartar">Descartar</md-text-button>
      </div>
    </md-dialog>`,
};

export const Alerta = {
  parameters: docs('Con `type="alert"` los lectores de pantalla lo anuncian de inmediato.'),
  render: () => html`<md-filled-button @click=${abrir}>Eliminar cuenta</md-filled-button>
    <md-dialog type="alert">
      ${icono('delete', 'icon')}
      <div slot="headline">¿Eliminar la cuenta?</div>
      <form slot="content" method="dialog" id="dialogo-alerta">Esta acción no se puede deshacer.</form>
      <div slot="actions">
        <md-text-button form="dialogo-alerta" value="cancelar">Cancelar</md-text-button>
        <md-text-button form="dialogo-alerta" value="eliminar">Eliminar</md-text-button>
      </div>
    </md-dialog>`,
};

export const ConFormulario = {
  name: 'Con formulario',
  render: () => html`<md-filled-button @click=${abrir}>Nueva lista</md-filled-button>
    <md-dialog>
      <div slot="headline">Nueva lista</div>
      <form slot="content" method="dialog" id="dialogo-formulario" class="columna">
        <md-outlined-text-field label="Nombre" name="nombre" required autofocus></md-outlined-text-field>
      </form>
      <div slot="actions">
        <md-text-button form="dialogo-formulario" value="cancelar" formnovalidate>Cancelar</md-text-button>
        <md-filled-button form="dialogo-formulario" value="crear">Crear</md-filled-button>
      </div>
    </md-dialog>`,
};
