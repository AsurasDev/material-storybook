import { css } from 'lit';

export const estilos = css`
  :host {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    block-size: 100dvh;
    background: var(--md-sys-color-surface);
    color: var(--md-sys-color-on-surface);
    font: 400 1rem / 1.5rem var(--md-ref-typeface-plain);
  }
  :host([compacto]) {
    grid-template-columns: minmax(0, 1fr);
  }
  h1, h2, h3, p, dl, dd, ol, ul { margin: 0; padding: 0; }
  small { display: block; font-size: 0.875rem; line-height: 1.25rem; font-weight: 400; color: var(--md-sys-color-on-surface-variant); }
  strong { font-weight: 700; }
  a { color: var(--md-sys-color-primary); }

  .marco { display: flex; flex-direction: column; min-block-size: 0; overflow-y: auto; }
  main { box-sizing: border-box; inline-size: 100%; max-inline-size: 1440px; padding: 8px 24px 48px; }
  propio-barra-superior { padding-inline: 12px; }
  .entradilla, .apoyo { text-wrap: pretty; }
  .entradilla { max-inline-size: 70ch; margin-block-end: 16px; color: var(--md-sys-color-on-surface-variant); }
  md-tabs { margin-block-end: 24px; --md-primary-tab-label-text-size: 1rem; }
  [role='tabpanel'] { outline-offset: 4px; }

  .sistema-activo { display: grid; gap: 4px; padding: 12px 16px; }
  .sistema-activo strong { font: 600 1.5rem / 1.75rem var(--md-ref-typeface-brand); color: var(--md-sys-color-on-surface); }
  .nota { padding: 16px; font-weight: 400; font-size: 0.875rem; }

  .paneles { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr)); gap: 16px; }
  .paneles.trio { grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); }
  .ancho { grid-column: 1 / -1; }
  .panel { min-inline-size: 0; font-size: 1rem; line-height: 1.5rem; }
  .cabecera { display: flex; flex-wrap: wrap; gap: 4px 12px; align-items: center; justify-content: space-between; }
  .apoyo { max-inline-size: 70ch; color: var(--md-sys-color-on-surface-variant); }
  .cuerpo { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; margin-block-start: 16px; }
  .acciones { display: flex; flex-wrap: wrap; gap: 8px; margin-block-start: 16px; }
  .campos { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); gap: 16px; align-items: start; }
  md-outlined-text-field, md-outlined-select { inline-size: 100%; min-inline-size: 0; }
  md-outlined-text-field[type='textarea'] { resize: vertical; grid-column: 1 / -1; }

  .marcas { display: none; flex-wrap: wrap; gap: 4px; }
  :host([anotaciones]) .marcas { display: flex; }
  .marca {
    min-block-size: 24px; padding: 0 8px; border: 1px solid var(--md-sys-color-outline); border-radius: var(--md-sys-shape-corner-small, 8px);
    background: none; color: var(--md-sys-color-on-surface-variant); font: 700 0.8125rem / 1rem var(--md-ref-typeface-plain); cursor: pointer;
  }
  .marca:hover { background: var(--md-sys-color-surface-container-high); }
  .marca:focus-visible, .tabla:focus-visible, .fila-ficha:focus-visible { outline: 3px solid var(--md-sys-color-secondary); outline-offset: 2px; }

  .ajuste { display: flex; gap: 16px; align-items: center; justify-content: space-between; min-block-size: 48px; }
  .casilla { display: flex; align-items: center; gap: 4px; min-block-size: 48px; margin-inline-start: -8px; }
  .casilla md-radio { flex: none; margin: 14px; }
  .radios { display: grid; }

  .estado {
    display: inline-flex; gap: 4px; align-items: center; inline-size: fit-content; padding: 2px 8px; white-space: nowrap;
    border-radius: var(--md-sys-shape-corner-small, 8px); font: 700 0.875rem / 1.25rem var(--md-ref-typeface-plain);
    background: var(--md-sys-color-surface-container-highest); color: var(--md-sys-color-on-surface);
    --md-icon-size: 16px;
  }
  .bien { background: var(--md-sys-color-tertiary-container); color: var(--md-sys-color-on-tertiary-container); }
  .aviso { background: var(--md-sys-color-primary-container); color: var(--md-sys-color-on-primary-container); }
  .error { background: var(--md-sys-color-error-container); color: var(--md-sys-color-on-error-container); }
  .info { background: var(--md-sys-color-extra-container); color: var(--md-sys-color-on-extra-container); }

  .mensaje { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; padding: 12px 16px; border-radius: var(--md-sys-shape-corner-medium, 12px); }
  .mensaje > div { flex: 1 1 200px; display: grid; }
  .mensaje md-text-button { --md-text-button-label-text-color: currentColor; --md-text-button-hover-label-text-color: currentColor; --md-text-button-focus-label-text-color: currentColor; --md-text-button-pressed-label-text-color: currentColor; }

  .tabla { overflow-x: auto; border-radius: var(--md-sys-shape-corner-small, 8px); }
  table { inline-size: 100%; border-collapse: collapse; }
  th, td { padding: 10px 12px; text-align: start; vertical-align: top; border-block-end: 1px solid var(--md-sys-color-outline-variant); }
  thead th { font-weight: 700; color: var(--md-sys-color-on-surface-variant); white-space: nowrap; }
  tr > :first-child { padding-inline-start: 0; }
  tr > :last-child { padding-inline-end: 0; }
  tbody th { font-weight: 700; }
  tbody tr:last-child > * { border-block-end: 0; }

  .datos { display: grid; }
  .datos > div { display: grid; grid-template-columns: minmax(110px, 2fr) 3fr; gap: 12px; padding-block: 8px; border-block-end: 1px solid var(--md-sys-color-outline-variant); }
  .datos > div:last-child { border: 0; }
  dt { color: var(--md-sys-color-on-surface-variant); }

  .secuencia { display: grid; gap: 12px; list-style: none; counter-reset: paso; }
  .secuencia > li { display: grid; grid-template-columns: 28px 1fr auto; gap: 12px; align-items: start; counter-increment: paso; }
  .secuencia > li::before {
    content: counter(paso); display: grid; place-items: center; block-size: 28px; border-radius: 50%;
    background: var(--md-sys-color-secondary-container); color: var(--md-sys-color-on-secondary-container); font-weight: 700;
  }
  .formula { display: block; padding: 12px 16px; overflow-x: auto; border-radius: var(--md-sys-shape-corner-small, 8px); background: var(--md-sys-color-surface-container); font: 0.875rem / 1.5rem ui-monospace, monospace; }

  .arbol, .arbol ul { list-style: none; }
  .arbol ul { margin-inline-start: 11px; padding-inline-start: 20px; border-inline-start: 1px solid var(--md-sys-color-outline-variant); }
  .arbol li > span { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; min-block-size: 40px; }

  .maestro { display: grid; grid-template-columns: minmax(240px, 300px) minmax(0, 1fr); gap: 24px; align-items: start; }
  .maestro > aside { display: grid; gap: 12px; }
  md-list { padding: 0; background: none; --md-list-item-label-text-size: 1rem; }
  md-list-item { border-radius: var(--md-sys-shape-corner-medium, 12px); --md-list-item-container-shape: 12px; --md-focus-ring-shape: 12px; }
  md-list-item.elegido { background: var(--md-sys-color-secondary-container); --md-list-item-label-text-color: var(--md-sys-color-on-secondary-container); --md-list-item-supporting-text-color: var(--md-sys-color-on-secondary-container); }
  .filtros { grid-template-columns: 1fr 1fr; gap: 8px; }
  .detalle { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .titular { display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center; justify-content: space-between; }

  .simulador { display: grid; grid-template-columns: minmax(0, 3fr) minmax(300px, 2fr); gap: 24px; align-items: start; }
  .progreso { display: grid; gap: 8px; margin-block-end: 24px; }
  .hoja { padding: 20px; border-radius: var(--md-sys-shape-corner-extra-large, 28px); background: var(--md-sys-color-primary-container); color: var(--md-sys-color-on-primary-container); }
  .hoja small { color: inherit; }
  .hoja h2 { font: 600 2rem / 2.25rem var(--md-ref-typeface-brand); }
  .atributos { display: grid; grid-template-columns: repeat(6, 1fr); gap: 4px; margin-block: 16px; text-align: center; }
  .atributos strong { display: block; font: 600 1.75rem / 2rem var(--md-ref-typeface-brand); }
  .fila-ficha {
    display: flex; justify-content: space-between; gap: 12px; inline-size: 100%; min-block-size: 40px; align-items: center; padding: 4px 12px; border: 0;
    border-radius: var(--md-sys-shape-corner-small, 8px); background: none; color: inherit; font: inherit; text-align: start; cursor: pointer;
  }
  .fila-ficha:hover { text-decoration: underline; }
  .fila-ficha[aria-pressed='true'] { background: var(--md-sys-color-surface); color: var(--md-sys-color-on-surface); }

  @media (max-width: 1100px) {
    .maestro, .simulador { grid-template-columns: minmax(0, 1fr); }
  }
  @media (max-width: 600px) {
    main { padding-inline: 16px; }
    propio-barra-superior { padding-inline: 4px; }
    .atributos { grid-template-columns: repeat(3, 1fr); }
  }
`;
