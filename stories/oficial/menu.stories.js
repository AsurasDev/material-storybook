import { html } from 'lit';
import { fn } from 'storybook/test';
import '@material/web/button/filled-tonal-button.js';
import '@material/web/divider/divider.js';
import '@material/web/icon/icon.js';
import '@material/web/menu/menu.js';
import '@material/web/menu/menu-item.js';
import '@material/web/menu/sub-menu.js';
import { booleano, docs, evento, icono, opcion } from '../ayuda.js';

export default {
  title: 'Oficial/Menú',
  component: 'md-menu',
  parameters: {
    ...docs('Lista temporal de opciones anclada a otro elemento mediante `anchor`.'),
    layout: 'padded',
  },
  decorators: [(historia) => html`<div style="position: relative; min-height: 260px">${historia()}</div>`],
};

const alternar = (id) => () => {
  const menu = document.getElementById(id);
  menu.open = !menu.open;
};
const ESQUINAS = ['start-start', 'start-end', 'end-start', 'end-end'];

export const Interactivo = {
  args: { anchorCorner: 'end-start', menuCorner: 'start-start', quick: false, stayOpenOnOutsideClick: false, onCerrar: fn() },
  argTypes: {
    anchorCorner: opcion(ESQUINAS, 'Esquina del ancla'),
    menuCorner: opcion(ESQUINAS, 'Esquina del menú que se alinea con el ancla'),
    quick: booleano('Sin animación'),
    stayOpenOnOutsideClick: booleano('Sigue abierto al pulsar fuera'),
    onCerrar: evento('Al elegir una opción (`close-menu`)'),
  },
  render: (a) => html`
    <md-filled-tonal-button trailing-icon id="ancla-menu" aria-haspopup="menu" @click=${alternar('menu-interactivo')}>
      Archivo${icono('arrow_drop_down', 'icon')}
    </md-filled-tonal-button>
    <md-menu
      id="menu-interactivo"
      anchor="ancla-menu"
      anchor-corner=${a.anchorCorner}
      menu-corner=${a.menuCorner}
      ?quick=${a.quick}
      ?stay-open-on-outside-click=${a.stayOpenOnOutsideClick}
      @close-menu=${(e) => a.onCerrar(e.detail.initiator.typeaheadText)}
    >
      <md-menu-item>${icono('add', 'start')}<div slot="headline">Nuevo</div></md-menu-item>
      <md-menu-item>${icono('folder_open', 'start')}<div slot="headline">Abrir</div></md-menu-item>
      <md-divider role="separator" tabindex="-1"></md-divider>
      <md-menu-item disabled>${icono('print', 'start')}<div slot="headline">Imprimir</div></md-menu-item>
    </md-menu>`,
};

export const Submenu = {
  name: 'Submenú',
  render: () => html`
    <md-filled-tonal-button id="ancla-submenu" aria-haspopup="menu" @click=${alternar('menu-submenu')}>
      Compartir
    </md-filled-tonal-button>
    <md-menu id="menu-submenu" anchor="ancla-submenu" has-overflow>
      <md-menu-item><div slot="headline">Copiar enlace</div></md-menu-item>
      <md-sub-menu>
        <md-menu-item slot="item"><div slot="headline">Enviar a</div>${icono('arrow_right', 'end')}</md-menu-item>
        <md-menu slot="menu">
          <md-menu-item><div slot="headline">Correo</div></md-menu-item>
          <md-menu-item><div slot="headline">Mensaje</div></md-menu-item>
        </md-menu>
      </md-sub-menu>
    </md-menu>`,
};
