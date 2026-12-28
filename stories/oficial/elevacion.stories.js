import { html } from 'lit';
import '@material/web/elevation/elevation.js';
import { docs, numero } from '../ayuda.js';

export default {
  title: 'Oficial/Elevación',
  component: 'md-elevation',
  parameters: docs('Añade la sombra de los niveles 0 a 5 al contenedor, que debe tener `position: relative`. El nivel se fija con `--md-elevation-level`.'),
};

const caja = (nivel) => html`<div
  class="superficie"
  style="position: relative; display: grid; place-items: center; width: 112px; height: 112px; --md-elevation-level: ${nivel}"
>
  <md-elevation></md-elevation>
  Nivel ${nivel}
</div>`;

export const Interactiva = {
  args: { nivel: 3 },
  argTypes: { nivel: numero('Nivel de elevación', { control: { type: 'range', min: 0, max: 5, step: 1 } }) },
  render: (a) => caja(a.nivel),
};

export const Niveles = {
  render: () => html`<div class="fila" style="gap: 32px">${[0, 1, 2, 3, 4, 5].map(caja)}</div>`,
};
