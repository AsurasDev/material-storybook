import { html } from 'lit';
import '@material/web/divider/divider.js';
import '@material/web/icon/icon.js';
import '@material/web/list/list.js';
import '@material/web/list/list-item.js';
import { booleano, docs, icono, opcion, texto } from '../ayuda.js';

export default {
  title: 'Oficial/Lista',
  component: 'md-list-item',
  parameters: docs('Índice vertical de textos e imágenes. Cada elemento puede ser texto, botón o enlace.'),
};

export const Interactiva = {
  args: { headline: 'Reunión de equipo', supporting: 'Sala Norte, planta 2', trailing: '10:30', type: 'button', disabled: false },
  argTypes: {
    headline: texto('Texto principal'),
    supporting: texto('Texto de apoyo'),
    trailing: texto('Texto final'),
    type: opcion(['text', 'button'], 'Comportamiento del elemento'),
    disabled: booleano('Deshabilita el elemento'),
  },
  render: (a) => html`<md-list class="superficie" style="max-width: 400px">
    <md-list-item type=${a.type} ?disabled=${a.disabled}>
      ${icono('event', 'start')}
      <div slot="headline">${a.headline}</div>
      <div slot="supporting-text">${a.supporting}</div>
      <div slot="trailing-supporting-text">${a.trailing}</div>
    </md-list-item>
  </md-list>`,
};

export const Completa = {
  render: () => html`<md-list class="superficie" style="max-width: 400px">
    <md-list-item>
      <div slot="overline">Texto</div>
      <div slot="headline">Elemento informativo</div>
    </md-list-item>
    <md-divider></md-divider>
    <md-list-item type="button">
      ${icono('wifi', 'start')}
      <div slot="headline">Red</div>
      <div slot="supporting-text">Conectado</div>
      ${icono('chevron_right', 'end')}
    </md-list-item>
    <md-list-item type="link" href="https://m3.material.io/components/lists" target="_blank">
      ${icono('link', 'start')}
      <div slot="headline">Guía de listas</div>
      ${icono('open_in_new', 'end')}
    </md-list-item>
    <md-list-item type="button" disabled>
      ${icono('lock', 'start')}
      <div slot="headline">No disponible</div>
    </md-list-item>
  </md-list>`,
};
