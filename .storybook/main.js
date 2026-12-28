/** @type {import('@storybook/web-components-vite').StorybookConfig} */
export default {
  framework: '@storybook/web-components-vite',
  stories: ['../stories/**/*.stories.js'],
  addons: ['@storybook/addon-docs', '@storybook/addon-themes', '@storybook/addon-a11y'],
  core: { disableTelemetry: true, disableWhatsNewNotifications: true },
  storySorts: [{ method: 'alphabetical', order: ['Fundamentos', ['Color', 'Tipografía', 'Formas'], 'Oficial', 'Propio', 'Prototipo'] }],
  // Rutas relativas: el resultado funciona en la raíz y en /material-storybook/ (GitHub Pages).
  viteFinal: (config) => ({ ...config, base: './' }),
};
