/**
 * Piezas de interfaz del prototipo. Son funciones puras: la navegación y los
 * avisos se declaran con atributos `data-*` y los resuelve `configurador.js`.
 *   data-ir="pantalla/pestaña" · data-rf="012" · data-dialogo="id" · data-elegir="grupo:valor"
 * Un botón sin ninguno de ellos muestra el aviso de función no disponible.
 */
import { html, nothing } from 'lit';
import '@material/web/all.js';
import '../../propio/card.js';

export const icono = (nombre, ranura) => html`<md-icon slot=${ranura ?? nothing}>${nombre}</md-icon>`;

export const marcas = (rf = []) =>
  rf.length
    ? html`<div class="marcas">
        ${rf.map((n) => html`<button class="marca" data-rf=${n} aria-label="Ver requerimiento RF-${n}">RF-${n}</button>`)}
      </div>`
    : nothing;

/** Sección con título. `rf` enlaza con los requerimientos que representa. */
export const panel = (titulo, rf, cuerpo, { apoyo, acciones, ancho } = {}) => html`
  <propio-card variante="contorno" class=${ancho ? 'panel ancho' : 'panel'}>
    <div class="cabecera">
      <h2 class="md-typescale-title-large">${titulo}</h2>
      ${marcas(rf)}
    </div>
    ${apoyo ? html`<p class="apoyo">${apoyo}</p>` : nothing}
    <div class="cuerpo">${cuerpo}</div>
    ${acciones ? html`<div class="acciones">${acciones}</div>` : nothing}
  </propio-card>
`;

export const paneles = (...hijos) => html`<div class="paneles">${hijos}</div>`;
/** Tres columnas en pantallas anchas. */
export const trio = (...hijos) => html`<div class="paneles trio">${hijos}</div>`;
export const campos = (...hijos) => html`<div class="campos">${hijos}</div>`;

export const campo = (etiqueta, valor = '', { ayuda, tipo = 'text', sufijo, filas, bloqueado } = {}) => html`
  <md-outlined-text-field
    label=${etiqueta}
    .value=${String(valor)}
    type=${filas ? 'textarea' : tipo}
    rows=${filas ?? nothing}
    suffix-text=${sufijo ?? nothing}
    supporting-text=${ayuda ?? nothing}
    ?readonly=${bloqueado}
  >
    ${bloqueado ? icono('lock', 'trailing-icon') : nothing}
  </md-outlined-text-field>
`;

export const selector = (etiqueta, opciones, elegida = 0, { ayuda } = {}) => html`
  <md-outlined-select label=${etiqueta} supporting-text=${ayuda ?? nothing} menu-positioning="popover">
    ${opciones.map(
      (o, i) => html`<md-select-option value=${o} ?selected=${i === elegida}><div slot="headline">${o}</div></md-select-option>`,
    )}
  </md-outlined-select>
`;

export const interruptor = (texto, activo = false, detalle) => html`
  <label class="ajuste">
    <span>${texto}${detalle ? html`<small>${detalle}</small>` : nothing}</span>
    <md-switch ?selected=${activo} aria-label=${texto}></md-switch>
  </label>
`;

export const casilla = (texto, activa = false) => html`
  <label class="casilla"><md-checkbox ?checked=${activa} touch-target="wrapper" aria-label=${texto}></md-checkbox>${texto}</label>
`;

export const radios = (nombre, opciones, elegida = 0) => html`
  <div role="radiogroup" aria-label=${nombre} class="radios">
    ${opciones.map(
      ([texto, detalle], i) => html`<label class="casilla">
        <md-radio name=${nombre} value=${texto} ?checked=${i === elegida} aria-label=${texto}></md-radio>
        <span>${texto}${detalle ? html`<small>${detalle}</small>` : nothing}</span>
      </label>`,
    )}
  </div>
`;

export const chips = (etiqueta, opciones, activas = []) => html`
  <md-chip-set aria-label=${etiqueta}>
    ${opciones.map((o) => html`<md-filter-chip label=${o} ?selected=${activas.includes(o)}></md-filter-chip>`)}
  </md-chip-set>
`;

const ICONOS_ESTADO = { bien: 'check_circle', aviso: 'warning', error: 'error', info: 'info' };
/** Estado con icono: el color nunca es la única señal. */
export const estado = (texto, tono = 'neutro') => html`
  <span class="estado ${tono}">${ICONOS_ESTADO[tono] ? icono(ICONOS_ESTADO[tono]) : nothing}${texto}</span>
`;

export const tabla = (nombre, columnas, filas) => html`
  <div class="tabla" role="region" aria-label=${nombre} tabindex="0">
    <table>
      <thead>
        <tr>${columnas.map((c) => html`<th scope="col">${c}</th>`)}</tr>
      </thead>
      <tbody>
        ${filas.map((f) => html`<tr>${f.map((v, i) => (i ? html`<td>${v}</td>` : html`<th scope="row">${v}</th>`))}</tr>`)}
      </tbody>
    </table>
  </div>
`;

/** Pares dato–valor. */
export const datos = (...pares) => html`
  <dl class="datos">${pares.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
`;

/** Secuencia numerada: pasos, órdenes de aplicación y desgloses. */
export const secuencia = (...pasos) => html`
  <ol class="secuencia">
    ${pasos.map(([texto, detalle, extra]) => html`<li><div><strong>${texto}</strong>${detalle ? html`<small>${detalle}</small>` : nothing}</div>${extra ?? nothing}</li>`)}
  </ol>
`;

export const mensaje = (tono, titulo, texto, accion) => html`
  <div class="mensaje ${tono}">
    ${icono(ICONOS_ESTADO[tono] ?? 'info')}
    <div><strong>${titulo}</strong><span>${texto}</span></div>
    ${accion ?? nothing}
  </div>
`;

export const formula = (texto) => html`<code class="formula">${texto}</code>`;

const boton = (dibujar) => (texto, { ir, dialogo, elegir, ico } = {}) =>
  dibujar(texto, ir ?? nothing, dialogo ?? nothing, elegir ?? nothing, ico ? icono(ico, 'icon') : nothing);
export const principal = boton((t, i, d, e, ic) => html`<md-filled-button data-ir=${i} data-dialogo=${d} data-elegir=${e}>${ic}${t}</md-filled-button>`);
export const tonal = boton((t, i, d, e, ic) => html`<md-filled-tonal-button data-ir=${i} data-dialogo=${d} data-elegir=${e}>${ic}${t}</md-filled-tonal-button>`);
export const contorno = boton((t, i, d, e, ic) => html`<md-outlined-button data-ir=${i} data-dialogo=${d} data-elegir=${e}>${ic}${t}</md-outlined-button>`);
export const plano = boton((t, i, d, e, ic) => html`<md-text-button data-ir=${i} data-dialogo=${d} data-elegir=${e}>${ic}${t}</md-text-button>`);
