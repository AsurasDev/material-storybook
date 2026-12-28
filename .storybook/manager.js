import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';
import tema from '../src/tema/tema.json';

const c = tema.temas.claro;

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Material 3 para web',
    colorPrimary: c['primary-container'],
    colorSecondary: c.primary,
    appBg: c['surface-container-low'],
    appContentBg: c.surface,
    appPreviewBg: c.surface,
    appBorderColor: c['outline-variant'],
    appBorderRadius: 8,
    textColor: c['on-surface'],
    textMutedColor: c['on-surface-variant'],
    barBg: c['surface-container'],
    barTextColor: c['on-surface-variant'],
    barHoverColor: c.primary,
    barSelectedColor: c.primary,
    inputBg: c['surface-container-lowest'],
    inputBorder: c.outline,
    inputTextColor: c['on-surface'],
  }),
  sidebar: {
    // Marca en la barra lateral los componentes que no vienen de @material/web.
    renderLabel: ({ name, type, id }) =>
      type === 'component' && id.startsWith('propio-') ? `${name} · no oficial` : name,
  },
});
