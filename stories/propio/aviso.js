import { html } from 'lit';

/** Decorador que marca la historia como componente no oficial. */
export const noOficial = (historia) => html`
  <p
    class="md-typescale-label-medium"
    style="width: fit-content; margin: 0 0 16px; padding: 4px 12px; border-radius: var(--md-sys-shape-corner-small, 8px); background: var(--md-sys-color-tertiary-container); color: var(--md-sys-color-on-tertiary-container)"
  >
    No oficial: componente propio, no forma parte de @material/web
  </p>
  ${historia()}
`;
