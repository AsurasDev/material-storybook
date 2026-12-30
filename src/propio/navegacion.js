import { LitElement, css, html, nothing } from 'lit';
import '@material/web/focus/md-focus-ring.js';
import '@material/web/icon/icon.js';
import '@material/web/ripple/ripple.js';

/**
 * Panel de navegación. Componente propio: el de @material/web está en `labs`.
 * `grupos`: [{ titulo?, destinos: [{ id, nombre, icono, aviso? }] }].
 * Con `modal` se superpone al contenido y se muestra con `abierto`.
 * Slots: `inicio` y `final`. Eventos: `navegar` con `detail.id` y `cerrar`.
 */
export class PropioNavegacion extends LitElement {
  static properties = {
    grupos: { attribute: false },
    activo: {},
    etiqueta: {},
    modal: { type: Boolean, reflect: true },
    abierto: { type: Boolean, reflect: true },
  };

  static styles = css`
    :host {
      display: block;
      block-size: 100%;
      font: var(--md-sys-typescale-label-large-weight, 700) 1rem / 1.25rem var(--md-ref-typeface-plain);
    }
    nav,
    dialog {
      box-sizing: border-box;
      inline-size: 264px;
      block-size: 100%;
      padding: 12px;
      overflow-y: auto;
      background: var(--md-sys-color-surface-container-low);
      color: var(--md-sys-color-on-surface-variant);
    }
    dialog {
      position: fixed;
      inset: 0 auto 0 0;
      max-block-size: none;
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: 0 var(--md-sys-shape-corner-large, 16px) var(--md-sys-shape-corner-large, 16px) 0;
    }
    dialog::backdrop {
      background: var(--md-sys-color-scrim);
      opacity: 0.32;
    }
    h2 {
      margin: 0;
      padding: 16px 16px 8px;
      font: 700 0.875rem / 1.25rem var(--md-ref-typeface-plain);
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    button {
      position: relative;
      display: flex;
      gap: 12px;
      align-items: center;
      inline-size: 100%;
      min-block-size: 48px;
      padding: 0 16px;
      border: 0;
      border-radius: var(--md-sys-shape-corner-full, 9999px);
      outline: none;
      background: none;
      color: inherit;
      font: inherit;
      text-align: start;
      cursor: pointer;
      --md-focus-ring-shape: 24px;
      --md-ripple-hover-color: var(--md-sys-color-on-surface);
    }
    button[aria-current] {
      background: var(--md-sys-color-secondary-container);
      color: var(--md-sys-color-on-secondary-container);
    }
    button[aria-current] md-icon {
      font-variation-settings: 'FILL' 1;
    }
    .aviso {
      margin-inline-start: auto;
    }
  `;

  constructor() {
    super();
    this.grupos = [];
    this.activo = '';
    this.etiqueta = 'Principal';
    this.modal = false;
    this.abierto = false;
  }

  updated() {
    const dialogo = this.renderRoot.querySelector('dialog');
    if (!dialogo) return;
    if (this.abierto && !dialogo.open) dialogo.showModal();
    if (!this.abierto && dialogo.open) dialogo.close();
  }

  #navegar(id) {
    this.dispatchEvent(new CustomEvent('navegar', { detail: { id } }));
  }

  #cerrar = () => {
    if (this.abierto) this.dispatchEvent(new CustomEvent('cerrar'));
  };

  #contenido() {
    return html`<nav aria-label=${this.etiqueta}>
      <slot name="inicio"></slot>
      ${this.grupos.map(
        (g) => html`${g.titulo ? html`<h2>${g.titulo}</h2>` : nothing}
          <ul>
            ${g.destinos.map(
              (d) => html`<li>
                <button aria-current=${d.id === this.activo ? 'page' : nothing} @click=${() => this.#navegar(d.id)}>
                  <md-ripple></md-ripple><md-focus-ring></md-focus-ring>
                  <md-icon>${d.icono}</md-icon>${d.nombre}
                  ${d.aviso ? html`<span class="aviso">${d.aviso}</span>` : nothing}
                </button>
              </li>`,
            )}
          </ul>`,
      )}
      <slot name="final"></slot>
    </nav>`;
  }

  render() {
    if (!this.modal) return this.#contenido();
    return html`<dialog
      aria-label=${this.etiqueta}
      @close=${this.#cerrar}
      @click=${(e) => e.target.localName === 'dialog' && this.#cerrar()}
    >
      ${this.#contenido()}
    </dialog>`;
  }
}

customElements.define('propio-navegacion', PropioNavegacion);
