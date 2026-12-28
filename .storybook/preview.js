import { withThemeByDataAttribute } from '@storybook/addon-themes';
import { styles as escalaTipografica } from '@material/web/typography/md-typescale-styles.js';
import '@fontsource-variable/alumni-sans/wght.css';
import '@fontsource/agdasima/400.css';
import '@fontsource/agdasima/700.css';
import '@fontsource-variable/material-symbols-outlined/fill.css';
import '../src/tema/tema.css';
import './preview.css';

document.documentElement.lang = 'es';
document.adoptedStyleSheets = [...document.adoptedStyleSheets, escalaTipografica.styleSheet];

// Sin esto, los iconos se ven un instante como texto («favorite»).
const fuentes = ['24px "Material Symbols Outlined Variable"', '400 16px Agdasima', '700 14px Agdasima', '400 24px "Alumni Sans Variable"'];

/** @type {import('@storybook/web-components-vite').Preview} */
export default {
  tags: ['autodocs'],
  loaders: [async () => void (await Promise.allSettled(fuentes.map((f) => document.fonts.load(f))))],
  decorators: [
    withThemeByDataAttribute({
      attributeName: 'data-theme',
      defaultTheme: 'Claro',
      themes: {
        Claro: 'claro',
        'Claro contraste medio': 'claro-contraste-medio',
        'Claro contraste alto': 'claro-contraste-alto',
        Oscuro: 'oscuro',
        'Oscuro contraste medio': 'oscuro-contraste-medio',
        'Oscuro contraste alto': 'oscuro-contraste-alto',
      },
    }),
  ],
  parameters: {
    // El fondo lo pone el tema (surface), no el selector de fondos.
    backgrounds: { disable: true },
    controls: { expanded: true },
    a11y: { test: 'todo' },
  },
};
