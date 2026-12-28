import { LitElement, css, html } from 'lit';
import tema from '../../src/tema/tema.json';
import { docs } from '../ayuda.js';

const acento = (r) => [[r, `on-${r}`], [`on-${r}`, r], [`${r}-container`, `on-${r}-container`], [`on-${r}-container`, `${r}-container`]];
const fijo = (r) => [[`${r}-fixed`, `on-${r}-fixed`], [`${r}-fixed-dim`, `on-${r}-fixed`], [`on-${r}-fixed`, `${r}-fixed`], [`on-${r}-fixed-variant`, `${r}-fixed`]];

// Cada par es [rol de fondo, rol de texto].
const GRUPOS = {
  Principal: acento('primary'),
  Secundario: acento('secondary'),
  Terciario: acento('tertiary'),
  Error: acento('error'),
  ...Object.fromEntries(tema.extras.map((nombre) => [`Extra (${nombre}, no es un rol de M3)`, acento(nombre)])),
  Superficies: [
    ...['surface-dim', 'surface', 'surface-bright', 'surface-container-lowest', 'surface-container-low', 'surface-container', 'surface-container-high', 'surface-container-highest'].map((r) => [r, 'on-surface']),
    ['surface-variant', 'on-surface-variant'],
    ['on-surface', 'surface'],
    ['on-surface-variant', 'surface'],
  ],
  Inversos: [
    ['inverse-surface', 'inverse-on-surface'],
    ['inverse-on-surface', 'inverse-surface'],
    ['inverse-primary', 'inverse-surface'],
  ],
  Fijos: ['primary', 'secondary', 'tertiary'].flatMap(fijo),
};

// Los contornos no llevan texto encima: se muestran como borde.
const CONTORNOS = ['outline', 'outline-variant'];

/** Muestra el valor real de cada rol en el tema activo y se actualiza al cambiarlo. */
class FundamentosColor extends LitElement {
  static styles = css`
    h2 {
      margin: 24px 0 8px;
      font: 400 1.5rem/2rem var(--md-ref-typeface-brand);
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 8px;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      align-content: space-between;
      min-block-size: 72px;
      padding: 12px;
      border: 1px solid var(--md-sys-color-outline-variant);
      border-radius: var(--md-sys-shape-corner-small, 8px);
      font: 400 1rem/1.25rem var(--md-ref-typeface-plain);
    }
  `;

  #observador = new MutationObserver(() => this.requestUpdate());

  connectedCallback() {
    super.connectedCallback();
    this.#observador.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.#observador.disconnect();
  }

  render() {
    const estilo = getComputedStyle(document.documentElement);
    const valor = (rol) => estilo.getPropertyValue(`--md-sys-color-${rol}`);
    return html`${Object.entries(GRUPOS).map(
      ([nombre, roles]) => html`<h2>${nombre}</h2>
        <ul>
          ${roles.map(
            ([fondo, texto]) => html`<li style="background: var(--md-sys-color-${fondo}); color: var(--md-sys-color-${texto})">
              <span>${fondo}</span><span>${valor(fondo)}</span>
            </li>`,
          )}
        </ul>`,
    )}
    <h2>Contornos</h2>
    <ul>
      ${CONTORNOS.map(
        (rol) => html`<li style="border: 4px solid var(--md-sys-color-${rol})"><span>${rol}</span><span>${valor(rol)}</span></li>`,
      )}
    </ul>`;
  }
}
customElements.define('fundamentos-color', FundamentosColor);

export default {
  title: 'Fundamentos/Color',
  parameters: docs('Roles de color generados desde `theme.config.js` con `npm run theme`. Usa siempre las variables `--md-sys-color-*`. Cambia de tema y de contraste desde la barra de herramientas.'),
};

export const Roles = { render: () => html`<fundamentos-color></fundamentos-color>` };
