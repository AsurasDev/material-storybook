import { html, nothing } from 'lit';
import { html as htmlEstatico, unsafeStatic } from 'lit/static-html.js';
import { fn } from 'storybook/test';
import '@material/web/icon/icon.js';
import '@material/web/tabs/primary-tab.js';
import '@material/web/tabs/secondary-tab.js';
import '@material/web/tabs/tabs.js';
import { booleano, docs, evento, icono, opcion } from '../ayuda.js';

const VARIANTES = { 'md-primary-tab': 'Principales', 'md-secondary-tab': 'Secundarias' };
const SECCIONES = [
  ['Vuelos', 'flight'],
  ['Hoteles', 'hotel'],
  ['Actividades', 'hiking'],
];

export default {
  title: 'Oficial/Pestañas',
  component: 'md-tabs',
  parameters: docs('Organizan contenido relacionado del mismo nivel. Las secundarias subdividen el contenido de una pestaña principal.'),
};

export const Interactivas = {
  args: { variante: 'md-primary-tab', conIcono: true, inlineIcon: false, autoActivate: false, onChange: fn() },
  argTypes: {
    variante: opcion(Object.keys(VARIANTES), 'Elemento que se usa', { control: { type: 'select', labels: VARIANTES } }),
    conIcono: booleano('Muestra iconos'),
    inlineIcon: booleano('Icono en la misma línea; solo en las principales'),
    autoActivate: booleano('Activa la pestaña al recibir el foco'),
    onChange: evento('Al cambiar de pestaña'),
  },
  render: (a) => {
    const tag = unsafeStatic(a.variante);
    return html`<md-tabs aria-label="Viaje" ?auto-activate=${a.autoActivate} @change=${(e) => a.onChange(e.target.activeTabIndex)}>
      ${SECCIONES.map(
        ([nombre, simbolo]) =>
          htmlEstatico`<${tag} ?inline-icon=${a.inlineIcon}>${a.conIcono ? icono(simbolo, 'icon') : nothing}${nombre}</${tag}>`,
      )}
    </md-tabs>`;
  },
};

const cambiarPanel = (e) => {
  const paneles = e.target.parentElement.querySelectorAll('[role="tabpanel"]');
  paneles.forEach((panel, i) => (panel.hidden = i !== e.target.activeTabIndex));
};

export const ConPaneles = {
  name: 'Con paneles',
  render: () => html`<div>
    <md-tabs aria-label="Viaje" @change=${cambiarPanel}>
      ${SECCIONES.map(
        ([nombre], i) => html`<md-secondary-tab id="pestana-${i}" aria-controls="panel-${i}">${nombre}</md-secondary-tab>`,
      )}
    </md-tabs>
    ${SECCIONES.map(
      ([nombre], i) => html`<div role="tabpanel" id="panel-${i}" aria-labelledby="pestana-${i}" ?hidden=${i > 0}>
        <p>Contenido de ${nombre.toLowerCase()}.</p>
      </div>`,
    )}
  </div>`,
};
