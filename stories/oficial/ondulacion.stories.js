import { html } from 'lit';
import '@material/web/ripple/ripple.js';
import { booleano, docs } from '../ayuda.js';

export default {
  title: 'Oficial/Ondulación',
  component: 'md-ripple',
  parameters: docs('Capa que muestra los estados de cursor encima y pulsado. Se coloca dentro del control, que debe tener `position: relative`.'),
};

export const Interactiva = {
  args: { disabled: false },
  argTypes: { disabled: booleano('Desactiva la ondulación') },
  render: (a) => html`<button
    class="superficie"
    style="position: relative; overflow: hidden; border: 0; width: 240px; height: 120px; font: inherit; color: inherit"
  >
    <md-ripple ?disabled=${a.disabled}></md-ripple>
    Pasa el cursor o pulsa
  </button>`,
};
