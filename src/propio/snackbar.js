import { LitElement, css, html, nothing } from 'lit';
import '@material/web/button/text-button.js';
import '@material/web/elevation/elevation.js';
import '@material/web/icon/icon.js';
import '@material/web/iconbutton/icon-button.js';

/**
 * Snackbar. Componente propio: @material/web no incluye uno oficial.
 * Eventos: `accion` al pulsar la acción y `cerrado` con `detail.motivo`
 * («accion», «cerrar» o «tiempo»).
 */
export class PropioSnackbar extends LitElement {
  static properties = {
    mensaje: {},
    accion: {},
    abierto: { type: Boolean, reflect: true },
    conCierre: { type: Boolean, attribute: 'con-cierre' },
    // Milisegundos. Sin valor: 5 s, o sin límite si hay acción. 0: sin límite.
    duracion: { type: Number },
  };

  static styles = css`
    :host {
      position: fixed;
      inset: auto 16px 16px;
      z-index: 10;
      display: flex;
      justify-content: center;
      pointer-events: none;
    }
    .contenedor {
      position: relative;
      display: flex;
      align-items: center;
      box-sizing: border-box;
      min-block-size: 48px;
      inline-size: fit-content;
      min-inline-size: min(344px, 100%);
      max-inline-size: 672px;
      padding-inline: 16px 8px;
      border-radius: var(--md-sys-shape-corner-extra-small, 4px);
      background: var(--md-sys-color-inverse-surface);
      color: var(--md-sys-color-inverse-on-surface);
      font: var(--md-sys-typescale-body-medium-weight, 400) var(--md-sys-typescale-body-medium-size, 0.875rem) /
        var(--md-sys-typescale-body-medium-line-height, 1.25rem) var(--md-ref-typeface-plain);
      pointer-events: auto;
      animation: entrar 200ms cubic-bezier(0.05, 0.7, 0.1, 1);
      --md-elevation-level: 3;
      --md-text-button-label-text-color: var(--md-sys-color-inverse-primary);
      --md-text-button-hover-label-text-color: var(--md-sys-color-inverse-primary);
      --md-text-button-focus-label-text-color: var(--md-sys-color-inverse-primary);
      --md-text-button-pressed-label-text-color: var(--md-sys-color-inverse-primary);
      --md-text-button-hover-state-layer-color: var(--md-sys-color-inverse-primary);
      --md-text-button-pressed-state-layer-color: var(--md-sys-color-inverse-primary);
      --md-icon-button-icon-color: var(--md-sys-color-inverse-on-surface);
      --md-icon-button-hover-icon-color: var(--md-sys-color-inverse-on-surface);
      --md-icon-button-focus-icon-color: var(--md-sys-color-inverse-on-surface);
      --md-icon-button-pressed-icon-color: var(--md-sys-color-inverse-on-surface);
      --md-icon-button-hover-state-layer-color: var(--md-sys-color-inverse-on-surface);
      --md-icon-button-pressed-state-layer-color: var(--md-sys-color-inverse-on-surface);
    }
    .mensaje {
      flex: 1;
      padding-block: 14px;
      padding-inline-end: 8px;
    }
    @keyframes entrar {
      from {
        opacity: 0;
        transform: translateY(16px);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .contenedor {
        animation: none;
      }
    }
  `;

  #temporizador;

  constructor() {
    super();
    this.mensaje = '';
    this.accion = '';
    this.abierto = false;
    this.conCierre = false;
    this.duracion = undefined;
  }

  mostrar() {
    this.abierto = true;
    this.#programar();
  }

  cerrar(motivo = 'cerrar') {
    if (!this.abierto) return;
    this.abierto = false;
    this.dispatchEvent(new CustomEvent('cerrado', { detail: { motivo } }));
  }

  updated(cambios) {
    if (['abierto', 'duracion', 'accion', 'mensaje'].some((p) => cambios.has(p))) this.#programar();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.#pausar();
  }

  #programar = () => {
    this.#pausar();
    const espera = this.duracion ?? (this.accion ? 0 : 5000);
    if (this.abierto && espera > 0) this.#temporizador = setTimeout(() => this.cerrar('tiempo'), espera);
  };

  #pausar = () => clearTimeout(this.#temporizador);

  #alActuar = () => {
    this.dispatchEvent(new CustomEvent('accion'));
    this.cerrar('accion');
  };

  render() {
    // La región aria-live existe siempre: así se anuncia el mensaje al aparecer.
    return html`<div role="status" aria-live="polite" style="display: contents">
      ${this.abierto
        ? html`<div
            class="contenedor"
            @pointerenter=${this.#pausar}
            @pointerleave=${this.#programar}
            @focusin=${this.#pausar}
            @focusout=${this.#programar}
          >
            <md-elevation></md-elevation>
            <span class="mensaje">${this.mensaje}</span>
            ${this.accion ? html`<md-text-button @click=${this.#alActuar}>${this.accion}</md-text-button>` : nothing}
            ${this.conCierre
              ? html`<md-icon-button aria-label="Cerrar" @click=${() => this.cerrar()}><md-icon>close</md-icon></md-icon-button>`
              : nothing}
          </div>`
        : nothing}
    </div>`;
  }
}

customElements.define('propio-snackbar', PropioSnackbar);
