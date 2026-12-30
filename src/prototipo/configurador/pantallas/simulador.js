import { html, nothing } from 'lit';
import { campo, campos, contorno, datos, estado, marcas, mensaje, plano, principal, radios, tabla, tonal } from '../ui.js';

/** Ficha de ejemplo ya calculada: el prototipo solo la va mostrando paso a paso. */
const PASOS = [
  { nombre: 'Procedencia', cuerpo: () => html`
    ${radios('Región natal', [['Sierra Norte', 'Abre la dote Montañés'], ['Valle Hondo', 'Sin opciones propias']])}` },
  { nombre: 'Identidad', cuerpo: () => html`
    ${campo('Nombre', 'Borgar Piedrafirme')}
    ${radios('Raza', [['Enano', '+2 Constitución, −2 Carisma, 20 pies'], ['Elfo', '+2 Destreza, −2 Constitución, 30 pies'], ['Humano', 'Sin ajustes, 30 pies']])}
    ${radios('Clase', [['Guerrero', 'Dado de golpe d10, una dote adicional'], ['Clérigo', 'Dado de golpe d8, conjuros divinos'], ['Pícaro', 'Dado de golpe d6, más habilidades']])}
    <div>${contorno('Ver el efecto de cambiar la raza', { dialogo: 'correccion' })}</div>` },
  { nombre: 'Características', cuerpo: () => html`
    ${mensaje('bien', 'Has repartido los 25 puntos', 'Saldo: 0')}
    ${tabla('Reparto de puntos', ['Característica', 'Base', 'Coste', 'Raza', 'Total', 'Modificador'], [
      ['Fuerza', '16', '10', '', '16', '+3'], ['Destreza', '12', '4', '', '12', '+1'], ['Constitución', '14', '6', '+2', '16', '+3'], ['Inteligencia', '10', '2', '', '10', '+0'], ['Sabiduría', '11', '3', '', '11', '+0'], ['Carisma', '8', '0', '−2', '6', '−2'],
    ])}` },
  { nombre: 'Habilidades', cuerpo: () => html`
    ${mensaje('bien', 'Has asignado los 8 puntos', '(2 + Inteligencia 0) × 4 en el primer nivel')}
    ${tabla('Rangos', ['Habilidad', 'Rangos', 'Modificador', 'Total'], [['Trepar', '2', '+3', '5'], ['Saltar', '2', '+3', '5'], ['Intimidar', '4', '−2', '2']])}
    <p class="apoyo">Totales antes de aplicar dotes, velocidad y equipo.</p>` },
  { nombre: 'Dotes', cuerpo: () => html`
    ${tabla('Dotes elegidas', ['Dote', 'Cupo', 'Requisitos', 'Estado'], [['Montañés', 'Nivel 1', 'Sierra Norte, Constitución 12', estado('Elegible', 'bien')], ['Ataque poderoso', 'Guerrero', 'Fuerza 13', estado('Elegible', 'bien')]])}
    ${mensaje('info', 'Montañés suma 2 a Trepar', 'La simulación lo muestra en la ficha. Se aplicará al confirmar.')}` },
  { nombre: 'Equipo', cuerpo: () => html`
    ${datos(['Dinero inicial', '150 po'], ['Gastado', '40 po'], ['Disponible', '110 po'])}
    ${tabla('Compra', ['Objeto', 'Precio', 'Efecto'], [['Armadura de cuero', '10 po', '+2 a la clase de armadura'], ['Hacha de guerra enana', '30 po', '1d10 de daño']])}` },
  { nombre: 'Revisión', cuerpo: () => html`
    ${mensaje('bien', 'Ningún error impide confirmar', 'Se han completado los siete pasos.')}
    ${mensaje('aviso', 'Quedan 110 po sin gastar', 'Es una advertencia: puedes confirmar.')}
    ${campos(campo('Notas', '', { filas: 2 }))}` },
];

/** [id, etiqueta, valor, paso desde el que se conoce, desglose] */
const FICHA = {
  trepar: ['Trepar', '7', 4, [['Rangos', '2'], ['Modificador de Fuerza', '+3'], ['Dote Montañés', '+2']], 'Regla «Conceder Montañés», al seleccionar la dote'],
  pg: ['Puntos de golpe', '13', 2, [['Dado de golpe del guerrero', '10'], ['Modificador de Constitución', '+3']], 'Fórmula pg-nivel-1, versión 2'],
  ca: ['Clase de armadura', '13', 5, [['Base', '10'], ['Armadura de cuero', '+2'], ['Modificador de Destreza', '+1']], 'Fórmula clase-de-armadura, versión 1'],
  ataque: ['Ataque cuerpo a cuerpo', '+4', 2, [['Ataque base, fila «Guerrero 1»', '+1'], ['Modificador de Fuerza', '+3']], 'Tabla «Progresión de clase»'],
  fortaleza: ['Fortaleza', '+5', 2, [['Base, fila «Guerrero 1»', '+2'], ['Modificador de Constitución', '+3']], 'Tabla «Progresión de clase»'],
  velocidad: ['Velocidad', '20 pies', 1, [['Raza enano', '20 pies']], 'Lista «Razas», entrada raza.enano'],
};
const ATRIBUTOS = [['Fue', 16], ['Des', 12], ['Con', 16], ['Int', 10], ['Sab', 11], ['Car', 6]];

const ficha = (paso, valor) => {
  const [etiqueta, total, desde, desglose, origen] = FICHA[valor];
  return html`<aside class="hoja" aria-label="Ficha en construcción">
    ${marcas(['044', '050'])}
    <small>Borrador de ficha</small>
    <h2>${paso >= 1 ? 'Borgar Piedrafirme' : 'Sin nombre'}</h2>
    <p>${paso >= 1 ? 'Enano, guerrero de nivel 1' : 'Raza y clase pendientes'}</p>
    <div class="atributos">${ATRIBUTOS.map(([n, v]) => html`<div><strong>${paso >= 2 ? v : '·'}</strong>${n}</div>`)}</div>
    ${Object.entries(FICHA).map(([id, [n, v, d]]) => html`<button class="fila-ficha" aria-pressed=${id === valor} data-elegir="valor:${id}"><span>${n}</span><strong>${paso >= d ? v : 'Pendiente'}</strong></button>`)}
    <div aria-live="polite" style="margin-block-start: 16px">
      <strong>De dónde sale: ${etiqueta}</strong>
      ${paso >= desde
        ? html`<dl class="datos">${desglose.map(([k, v]) => html`<div><dt style="color: inherit">${k}</dt><dd>${v}</dd></div>`)}<div><dt style="color: inherit"><strong>Total</strong></dt><dd><strong>${total}</strong></dd></div></dl><small>${origen}</small>`
        : html`<p>Se conocerá en el paso «${PASOS[desde].nombre}».</p>`}
    </div>
  </aside>`;
};

export default {
  id: 'simulador',
  nombre: 'Simulador',
  icono: 'play_circle',
  descripcion: 'Recorre la creación como jugador con el perfil dnd-3.5 y la campaña «Los pasos altos». La ficha muestra siempre el mismo ejemplo, aunque cambies las respuestas.',
  contenido: (app) => {
    const { paso, valor } = app.elegido;
    const actual = PASOS[paso];
    return html`<div class="simulador">
      <section aria-label="Paso actual">
        <div class="progreso">
          ${marcas(['049', '041'])}
          <span>Paso ${paso + 1} de ${PASOS.length}</span>
          <md-linear-progress value=${(paso + 1) / PASOS.length} aria-label="Avance del recorrido"></md-linear-progress>
          <small>El paso «Conjuros» se omite porque el guerrero no lanza conjuros.</small>
        </div>
        <h2 class="md-typescale-headline-medium">${actual.nombre}</h2>
        <div class="cuerpo">${actual.cuerpo()}</div>
        <div class="acciones">
          ${paso ? contorno('Atrás', { elegir: `paso:${paso - 1}` }) : nothing}
          ${paso < PASOS.length - 1
            ? principal(`Continuar a ${PASOS[paso + 1].nombre.toLowerCase()}`, { elegir: `paso:${paso + 1}` })
            : principal('Confirmar ficha', { dialogo: 'confirmar' })}
          ${paso ? plano('Empezar de nuevo', { elegir: 'paso:0' }) : nothing}
        </div>
      </section>
      ${ficha(paso, valor)}
    </div>`;
  },
};
