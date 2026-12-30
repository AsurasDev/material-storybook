import { html } from 'lit';
import '../../src/prototipo/configurador/configurador.js';
import { PANTALLAS } from '../../src/prototipo/configurador/pantallas/index.js';
import requerimientos from '../../src/prototipo/configurador/requerimientos.json';
import { booleano, opcion } from '../ayuda.js';

export default {
  title: 'Prototipo/Configurador de rol',
  component: 'prototipo-configurador',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Maqueta navegable y **no funcional** del configurador de sistemas de rol. Los datos son de ejemplo: nada se guarda ni se calcula. Activa «Mostrar requerimientos» para ver qué RF representa cada sección.',
      },
      story: { inline: false, iframeHeight: 760 },
    },
  },
  argTypes: {
    pantalla: opcion(Object.keys(PANTALLAS), 'Pantalla inicial'),
    pestana: { table: { disable: true } },
    anotaciones: booleano('Muestra los requerimientos de cada sección'),
  },
  args: { pantalla: 'inicio', pestana: '', anotaciones: false },
  render: (a) => html`<prototipo-configurador .pantalla=${a.pantalla} .pestana=${a.pestana ?? ''} ?anotaciones=${a.anotaciones}></prototipo-configurador>`,
};

// Storybook lee los nombres de forma estática: deben ser literales.
export const Inicio = { name: 'Sistemas', args: { pantalla: 'inicio' } };
export const Sistema = { name: 'Sistema y perfiles', args: { pantalla: 'sistema' } };
export const Catalogos = { name: 'Catálogos', args: { pantalla: 'catalogos' } };
export const Recorrido = { name: 'Recorrido de creación', args: { pantalla: 'recorrido' } };
export const Progresion = { name: 'Progresión', args: { pantalla: 'progresion' } };
export const Capacidades = { name: 'Capacidades opcionales', args: { pantalla: 'capacidades' } };
export const Mundo = { name: 'Ambientación', args: { pantalla: 'mundo' } };
export const Extensiones = { name: 'Extensiones y adaptaciones', args: { pantalla: 'extensiones' } };
export const Campana = { name: 'Campaña', args: { pantalla: 'campana' } };
export const Simulador = { name: 'Simulador', args: { pantalla: 'simulador' } };
export const Validacion = { name: 'Validación y pruebas', args: { pantalla: 'validacion' } };
export const Versiones = { name: 'Versiones', args: { pantalla: 'versiones' } };

/** Recorre una plantilla de Lit y reúne los RF de sus marcas. */
const rfDe = (valor, encontrados = new Set()) => {
  if (Array.isArray(valor)) valor.forEach((v) => rfDe(v, encontrados));
  else if (valor?.strings) {
    if (valor.strings[0].includes('data-rf=')) encontrados.add(valor.values[0]);
    valor.values.forEach((v) => rfDe(v, encontrados));
  }
  return encontrados;
};

const mapa = () => {
  const app = { elegido: { paso: 0, valor: 'trepar' }, busqueda: '', filtros: {} };
  const lugares = {};
  for (const p of Object.values(PANTALLAS)) {
    for (const t of p.pestanas ?? [p]) {
      for (const rf of rfDe(t.contenido(app))) (lugares[rf] ??= []).push(t === p ? p.nombre : `${p.nombre} › ${t.nombre}`);
    }
  }
  return lugares;
};

export const Cobertura = {
  parameters: { layout: 'padded', controls: { disable: true } },
  render: () => {
    const lugares = mapa();
    const ids = Object.keys(requerimientos).sort();
    const cubiertos = ids.filter((id) => lugares[id]).length;
    const celda = 'padding: 8px 12px; text-align: start; vertical-align: top; border-block-end: 1px solid var(--md-sys-color-outline-variant)';
    return html`
      <h1 class="md-typescale-headline-medium">${cubiertos} de ${ids.length} requerimientos representados</h1>
      <p class="md-typescale-body-large" style="max-width: 70ch">
        «Representado» significa que hay una sección que muestra la función. El prototipo no ejecuta sus validaciones ni comprueba sus criterios de aceptación.
      </p>
      <table class="md-typescale-body-large" style="border-collapse: collapse">
        <thead><tr><th style=${celda}>RF</th><th style=${celda}>Requerimiento</th><th style=${celda}>Dónde se ve</th></tr></thead>
        <tbody>
          ${ids.map((id) => html`<tr><th scope="row" style=${celda}>${id}</th><td style=${celda}>${requerimientos[id].titulo}</td><td style=${celda}>${lugares[id]?.join(', ') ?? 'Sin representar'}</td></tr>`)}
        </tbody>
      </table>`;
  },
};
