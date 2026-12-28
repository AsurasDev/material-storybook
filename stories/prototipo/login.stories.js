import { html } from 'lit';
import '../../src/prototipo/login.js';

export default {
  title: 'Prototipo/Inicio de sesión',
  component: 'prototipo-login',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Formulario funcional con validación. La autenticación es simulada: no hay servidor ni se guarda ningún dato. Con otra cuenta válida se muestra el error de credenciales.',
      },
      story: { inline: false, iframeHeight: 680 },
    },
  },
};

export const Login = { name: 'Inicio de sesión', render: () => html`<prototipo-login></prototipo-login>` };
