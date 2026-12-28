import { html } from 'lit';
import '@material/web/focus/md-focus-ring.js';
import { booleano, docs } from '../ayuda.js';

export default {
  title: 'Oficial/Anillo de foco',
  component: 'md-focus-ring',
  parameters: docs('Indica qué elemento tiene el foco del teclado. Se coloca dentro del control, que debe tener `position: relative`, y aparece al llegar con Tab.'),
};

const boton = (contenido) => html`<button
  class="superficie"
  style="position: relative; border: 0; padding: 16px 24px; font: inherit; color: inherit; outline: none"
>
  ${contenido}
</button>`;

export const Interactivo = {
  args: { visible: true, inward: false },
  argTypes: { visible: booleano('Fuerza que se muestre'), inward: booleano('Dibuja el anillo hacia dentro') },
  render: (a) => boton(html`<md-focus-ring .visible=${a.visible} ?inward=${a.inward}></md-focus-ring>Control`),
};

export const ConTeclado = {
  name: 'Con teclado',
  render: () => html`<div class="fila">
    ${boton(html`<md-focus-ring></md-focus-ring>Pulsa Tab`)} ${boton(html`<md-focus-ring inward></md-focus-ring>Hacia dentro`)}
  </div>`,
};
