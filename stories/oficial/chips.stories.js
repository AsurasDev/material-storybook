import { html } from 'lit';
import { fn } from 'storybook/test';
import '@material/web/chips/assist-chip.js';
import '@material/web/chips/chip-set.js';
import '@material/web/chips/filter-chip.js';
import '@material/web/chips/input-chip.js';
import '@material/web/chips/suggestion-chip.js';
import '@material/web/icon/icon.js';
import { booleano, docs, evento, icono, texto } from '../ayuda.js';

export default {
  title: 'Oficial/Chips',
  component: 'md-filter-chip',
  subcomponents: { 'md-chip-set': 'md-chip-set' },
  parameters: docs('Opciones compactas para filtrar, sugerir, asistir o representar datos introducidos. Agrúpalos con `md-chip-set`.'),
};

export const Interactivo = {
  args: { label: 'Vegetariano', selected: true, elevated: false, removable: false, disabled: false, onClick: fn(), onRemove: fn() },
  argTypes: {
    label: texto('Texto del chip'),
    selected: booleano('Seleccionado'),
    elevated: booleano('Añade elevación'),
    removable: booleano('Muestra el botón para quitarlo'),
    disabled: booleano('Deshabilita el chip'),
    onClick: evento('Al pulsar el chip'),
    onRemove: evento('Al quitar el chip'),
  },
  render: (a) => html`<md-chip-set aria-label="Filtros">
    <md-filter-chip
      label=${a.label}
      .selected=${a.selected}
      ?elevated=${a.elevated}
      ?removable=${a.removable}
      ?disabled=${a.disabled}
      @click=${a.onClick}
      @remove=${a.onRemove}
    ></md-filter-chip>
  </md-chip-set>`,
};

export const Asistencia = {
  render: () => html`<md-chip-set aria-label="Acciones">
    <md-assist-chip label="Añadir al calendario">${icono('event', 'icon')}</md-assist-chip>
    <md-assist-chip label="Cómo llegar" elevated>${icono('directions', 'icon')}</md-assist-chip>
    <md-assist-chip label="No disponible" disabled></md-assist-chip>
  </md-chip-set>`,
};

export const Filtro = {
  render: () => html`<md-chip-set aria-label="Dieta">
    <md-filter-chip label="Vegano" selected></md-filter-chip>
    <md-filter-chip label="Sin gluten"></md-filter-chip>
    <md-filter-chip label="Sin lactosa" elevated></md-filter-chip>
    <md-filter-chip label="Picante" removable selected></md-filter-chip>
  </md-chip-set>`,
};

export const Entrada = {
  render: () => html`<md-chip-set aria-label="Destinatarios">
    <md-input-chip label="Ana">${icono('person', 'icon')}</md-input-chip>
    <md-input-chip label="Luis" selected></md-input-chip>
    <md-input-chip label="Marta" remove-only></md-input-chip>
  </md-chip-set>`,
};

export const Sugerencia = {
  render: () => html`<md-chip-set aria-label="Respuestas sugeridas">
    <md-suggestion-chip label="De acuerdo"></md-suggestion-chip>
    <md-suggestion-chip label="Voy de camino"></md-suggestion-chip>
    <md-suggestion-chip label="Luego te llamo" elevated></md-suggestion-chip>
  </md-chip-set>`,
};
