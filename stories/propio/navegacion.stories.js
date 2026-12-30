import { html } from 'lit';
import '../../src/propio/navegacion.js';
import { docs, evento, texto } from '../ayuda.js';
import { noOficial } from './aviso.js';

const grupos = [
  { destinos: [{ id: 'inicio', nombre: 'Inicio', icono: 'home' }] },
  { titulo: 'Biblioteca', destinos: [{ id: 'guardados', nombre: 'Guardados', icono: 'bookmark', aviso: '3' }, { id: 'historial', nombre: 'Historial', icono: 'history' }] },
];

export default {
  title: 'Propio/Navegación',
  component: 'propio-navegacion',
  tags: ['no-oficial'],
  decorators: [noOficial],
  parameters: docs('**No oficial.** Panel de navegación con destinos agrupados. Con `modal` se superpone al contenido, para pantallas estrechas.'),
};

export const Interactiva = {
  args: { activo: 'guardados', etiqueta: 'Principal' },
  argTypes: {
    activo: texto('ID del destino actual'),
    etiqueta: texto('Nombre accesible'),
    navegar: evento('Se emite al elegir un destino, con `detail.id`'),
  },
  render: (a) => html`<propio-navegacion
    style="block-size: 320px; inline-size: fit-content"
    .grupos=${grupos}
    activo=${a.activo}
    etiqueta=${a.etiqueta}
    @navegar=${(e) => (e.target.activo = e.detail.id)}
  ></propio-navegacion>`,
};
