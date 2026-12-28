import { LitElement, css, html, nothing } from 'lit';
import '@material/web/elevation/elevation.js';
import '@material/web/focus/md-focus-ring.js';
import '@material/web/ripple/ripple.js';

/**
 * Card. Componente propio: la de @material/web está en `labs` y no es estable.
 * Slots: `media`, contenido por defecto y `acciones`.
 * Con `href` toda la card es un enlace; en ese caso no pongas controles dentro.
 */
export class PropioCard extends LitElement {
  static properties = {
    variante: { reflect: true }, // elevada | rellena | contorno
    href: {},
    etiqueta: {}, // nombre accesible del enlace
  };

  static styles = css`
    :host {
      position: relative;
      display: flex;
      flex-direction: column;
      border-radius: var(--md-sys-shape-corner-medium, 12px);
      background: var(--md-sys-color-surface-container-low);
      color: var(--md-sys-color-on-surface);
      font: var(--md-sys-typescale-body-medium-weight, 400) var(--md-sys-typescale-body-medium-size, 0.875rem) /
        var(--md-sys-typescale-body-medium-line-height, 1.25rem) var(--md-ref-typeface-plain);
      --md-elevation-level: 1;
    }
    :host([variante='rellena']) {
      background: var(--md-sys-color-surface-container-highest);
      --md-elevation-level: 0;
    }
    :host([variante='contorno']) {
      background: var(--md-sys-color-surface);
      --md-elevation-level: 0;
    }
    :host([variante='contorno'])::after {
      content: '';
      position: absolute;
      inset: 0;
      border: 1px solid var(--md-sys-color-outline-variant);
      border-radius: inherit;
      pointer-events: none;
    }
    a {
      position: absolute;
      inset: 0;
      z-index: 1;
      border-radius: inherit;
      outline: none;
    }
    md-focus-ring {
      --md-focus-ring-shape: var(--md-sys-shape-corner-medium, 12px);
    }
    ::slotted([slot='media']) {
      display: block;
      inline-size: 100%;
      border-radius: var(--md-sys-shape-corner-medium, 12px);
    }
    .contenido {
      flex: 1;
      padding: 16px;
    }
    .acciones {
      display: flex;
      justify-content: end;
      gap: 8px;
    }
    ::slotted([slot='acciones']) {
      margin-block-end: 16px;
    }
    ::slotted([slot='acciones']:last-of-type) {
      margin-inline-end: 16px;
    }
  `;

  constructor() {
    super();
    this.variante = 'elevada';
    this.href = '';
    this.etiqueta = '';
  }

  render() {
    return html`
      <md-elevation></md-elevation>
      ${this.href
        ? html`<a href=${this.href} aria-label=${this.etiqueta || nothing}><md-ripple></md-ripple><md-focus-ring></md-focus-ring></a>`
        : nothing}
      <slot name="media"></slot>
      <div class="contenido"><slot></slot></div>
      <div class="acciones"><slot name="acciones"></slot></div>
    `;
  }
}

customElements.define('propio-card', PropioCard);
