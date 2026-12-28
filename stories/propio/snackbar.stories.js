import { html } from 'lit';
import { fn } from 'storybook/test';
import '@material/web/button/filled-tonal-button.js';
import '../../src/propio/snackbar.js';
import { booleano, docs, evento, numero, texto } from '../ayuda.js';
import { noOficial } from './aviso.js';

export default {
  title: 'Propio/Snackbar',
  component: 'propio-snackbar',
  tags: ['no-oficial'],
  decorators: [noOficial],
  parameters: {
    docs: {
      description: {
        component: '**No oficial.** `@material/web` no incluye snackbar. Se cierra a los 5 segundos, salvo que tenga una acción; la cuenta se detiene con el cursor o el foco encima.',
      },
      // Es un elemento fijo: cada historia necesita su propio marco en la documentación.
      story: { inline: false, iframeHeight: 200 },
    },
  },
};

const mostrar = (e) => e.currentTarget.nextElementSibling.mostrar();

export const Interactivo = {
  args: { mensaje: 'Mensaje archivado', accion: 'Deshacer', conCierre: true, duracion: 0, abierto: true, onAccion: fn(), onCerrado: fn() },
  argTypes: {
    mensaje: texto('Texto del aviso'),
    accion: texto('Texto de la acción; vacío para quitarla'),
    conCierre: booleano('Muestra el botón de cerrar'),
    duracion: numero('Milisegundos antes de cerrarse; 0 para no cerrarse solo'),
    abierto: booleano('Visible'),
    onAccion: evento('Al pulsar la acción'),
    onCerrado: evento('Al cerrarse; indica el motivo'),
  },
  render: (a) => html`<md-filled-tonal-button @click=${mostrar}>Mostrar aviso</md-filled-tonal-button>
    <propio-snackbar
      mensaje=${a.mensaje}
      accion=${a.accion}
      ?con-cierre=${a.conCierre}
      .duracion=${a.duracion}
      .abierto=${a.abierto}
      @accion=${a.onAccion}
      @cerrado=${(e) => a.onCerrado(e.detail.motivo)}
    ></propio-snackbar>`,
};

export const Temporal = {
  render: () => html`<md-filled-tonal-button @click=${mostrar}>Guardar cambios</md-filled-tonal-button>
    <propio-snackbar mensaje="Cambios guardados"></propio-snackbar>`,
};
