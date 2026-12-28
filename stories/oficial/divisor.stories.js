import { html } from 'lit';
import '@material/web/divider/divider.js';
import { booleano, docs } from '../ayuda.js';

export default {
  title: 'Oficial/Divisor',
  component: 'md-divider',
  parameters: docs('Línea fina que agrupa contenido en listas y contenedores.'),
};

export const Interactivo = {
  args: { inset: false, insetStart: false, insetEnd: false },
  argTypes: {
    inset: booleano('Margen a ambos lados'),
    insetStart: booleano('Margen al inicio'),
    insetEnd: booleano('Margen al final'),
  },
  render: (a) => html`<div style="max-width: 360px">
    <p>Primera sección</p>
    <md-divider ?inset=${a.inset} ?inset-start=${a.insetStart} ?inset-end=${a.insetEnd}></md-divider>
    <p>Segunda sección</p>
  </div>`,
};
