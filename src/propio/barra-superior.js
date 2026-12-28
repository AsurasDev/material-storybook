import { LitElement, css, html } from 'lit';

/**
 * Barra superior. Componente propio: @material/web no incluye uno oficial.
 * Slots: `navegacion` (inicio) y `acciones` (final).
 */
export class PropioBarraSuperior extends LitElement {
  static properties = {
    titulo: {},
    variante: { reflect: true }, // pequena | centrada | mediana | grande
    nivel: { type: Number }, // nivel de encabezado del título
    desplazada: { type: Boolean, reflect: true }, // la activa el propio componente
  };

  static styles = css`
    :host {
      position: sticky;
      inset-block-start: 0;
      z-index: 1;
      display: grid;
      grid-template: 64px / auto 1fr auto;
      grid-template-areas: 'navegacion titulo acciones';
      align-items: center;
      padding-inline: 4px;
      background: var(--md-sys-color-surface);
      color: var(--md-sys-color-on-surface);
      transition: background-color 200ms cubic-bezier(0.2, 0, 0, 1);
    }
    :host([desplazada]) {
      background: var(--md-sys-color-surface-container);
    }
    .navegacion {
      grid-area: navegacion;
      display: flex;
    }
    .acciones {
      grid-area: acciones;
      display: flex;
      color: var(--md-sys-color-on-surface-variant);
    }
    .titulo {
      grid-area: titulo;
      margin: 0;
      padding-inline: 12px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font: var(--md-sys-typescale-title-large-weight, 400) var(--md-sys-typescale-title-large-size, 1.375rem) /
        var(--md-sys-typescale-title-large-line-height, 1.75rem) var(--md-ref-typeface-brand);
    }
    :host([variante='centrada']) {
      grid-template-columns: 1fr auto 1fr;
    }
    :host([variante='centrada']) .acciones {
      justify-content: end;
    }
    :host([variante='mediana']) {
      grid-template: 64px 48px / auto 1fr auto;
      grid-template-areas: 'navegacion . acciones' 'titulo titulo titulo';
    }
    :host([variante='grande']) {
      grid-template: 64px 88px / auto 1fr auto;
      grid-template-areas: 'navegacion . acciones' 'titulo titulo titulo';
    }
    :host([variante='mediana']) .titulo {
      align-self: end;
      padding-block-end: 20px;
      font: var(--md-sys-typescale-headline-small-weight, 400) var(--md-sys-typescale-headline-small-size, 1.5rem) /
        var(--md-sys-typescale-headline-small-line-height, 2rem) var(--md-ref-typeface-brand);
    }
    :host([variante='grande']) .titulo {
      align-self: end;
      padding-block-end: 28px;
      font: var(--md-sys-typescale-headline-medium-weight, 400) var(--md-sys-typescale-headline-medium-size, 1.75rem) /
        var(--md-sys-typescale-headline-medium-line-height, 2.25rem) var(--md-ref-typeface-brand);
    }
    @media (prefers-reduced-motion: reduce) {
      :host {
        transition: none;
      }
    }
  `;

  constructor() {
    super();
    this.titulo = '';
    this.variante = 'pequena';
    this.nivel = 1;
    this.desplazada = false;
  }

  connectedCallback() {
    super.connectedCallback();
    // En captura: también recibe el desplazamiento de un contenedor, no solo el de la página.
    document.addEventListener('scroll', this.#alDesplazar, { capture: true, passive: true });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('scroll', this.#alDesplazar, { capture: true });
  }

  #alDesplazar = ({ target }) => {
    if (!target.contains(this)) return;
    const zona = target === document ? document.scrollingElement : target;
    this.desplazada = zona.scrollTop > 0;
  };

  render() {
    return html`
      <div class="navegacion"><slot name="navegacion"></slot></div>
      <div class="titulo" role="heading" aria-level=${this.nivel}>${this.titulo}</div>
      <div class="acciones"><slot name="acciones"></slot></div>
    `;
  }
}

customElements.define('propio-barra-superior', PropioBarraSuperior);
