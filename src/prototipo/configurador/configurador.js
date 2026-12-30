import { LitElement, html, nothing } from 'lit';
import { keyed } from 'lit/directives/keyed.js';
import { styles as escalaTipografica } from '@material/web/typography/md-typescale-styles.js';
import '../../propio/barra-superior.js';
import '../../propio/navegacion.js';
import '../../propio/snackbar.js';
import requerimientos from './requerimientos.json';
import { GRUPOS, PANTALLAS } from './pantallas/index.js';
import { DIALOGOS } from './dialogos.js';
import { estilos } from './estilos.js';
import { estado, icono } from './ui.js';

const NO_DISPONIBLE = 'Esta acción no está disponible en el prototipo';
const ACCIONES = 'md-filled-button, md-filled-tonal-button, md-outlined-button, md-text-button, md-icon-button';

/**
 * Prototipo navegable del configurador de sistemas de rol. No es funcional:
 * los datos son de ejemplo, nada se guarda y ningún resultado se calcula.
 */
export class PrototipoConfigurador extends LitElement {
  static properties = {
    pantalla: {},
    pestana: {},
    anotaciones: { type: Boolean, reflect: true }, // muestra los RF de cada sección
    compacto: { type: Boolean, reflect: true },
    menuAbierto: { state: true },
    elegido: { state: true },
    busqueda: { state: true },
    filtros: { state: true },
    dialogo: { state: true },
  };

  static styles = [escalaTipografica, estilos];

  #ancho = matchMedia('(max-width: 900px)');

  constructor() {
    super();
    this.pantalla = 'inicio';
    this.pestana = '';
    this.anotaciones = false;
    this.menuAbierto = false;
    this.elegido = { paso: 0, valor: 'trepar' };
    this.busqueda = '';
    this.filtros = {};
    this.dialogo = '';
    this.addEventListener('click', this.#alPulsar);
  }

  connectedCallback() {
    super.connectedCallback();
    this.#ancho.addEventListener('change', this.#medir);
    this.#medir();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.#ancho.removeEventListener('change', this.#medir);
  }

  #medir = () => {
    this.compacto = this.#ancho.matches;
    this.menuAbierto = false;
  };

  ir(destino) {
    const [pantalla, pestana = ''] = destino.split('/');
    this.pantalla = pantalla;
    this.pestana = pestana;
    this.#limpiarFiltros();
    this.menuAbierto = false;
    this.dialogo = '';
    this.renderRoot.querySelector('.marco')?.scrollTo(0, 0);
  }

  #avisar(mensaje) {
    const aviso = this.renderRoot.querySelector('propio-snackbar');
    aviso.mensaje = mensaje;
    aviso.mostrar();
  }

  #alPulsar = (evento) => {
    const ruta = evento.composedPath().filter((n) => n instanceof HTMLElement);
    const nodo = ruta.find((n) => n.dataset.ir || n.dataset.rf || n.dataset.dialogo || n.dataset.elegir || n.dataset.propia !== undefined);
    if (!nodo) {
      if (ruta.some((n) => n.matches(ACCIONES))) this.#avisar(NO_DISPONIBLE);
      return;
    }
    const { ir, rf, dialogo, elegir } = nodo.dataset;
    if (ir) this.ir(ir);
    else if (rf) this.dialogo = `rf:${rf}`;
    else if (dialogo) this.dialogo = dialogo;
    else if (elegir) {
      const [grupo, valor] = elegir.split(':');
      this.elegido = { ...this.elegido, [grupo]: grupo === 'paso' ? Number(valor) : valor };
    }
  };

  #limpiarFiltros() {
    this.busqueda = '';
    this.filtros = {};
  }

  filtrar = ({ target }) => (this.filtros = { ...this.filtros, [target.label]: target.value });
  buscar = ({ target }) => (this.busqueda = target.value);

  #dialogo() {
    if (!this.dialogo) return nothing;
    const cerrar = () => (this.dialogo = '');
    const definicion = this.dialogo.startsWith('rf:') ? this.#requerimiento(this.dialogo.slice(3)) : DIALOGOS[this.dialogo];
    return keyed(
      this.dialogo,
      html`<md-dialog open @closed=${cerrar}>
        <div slot="headline">${definicion.titulo}</div>
        <form slot="content" method="dialog" id="contenido-dialogo">${definicion.cuerpo}</form>
        <div slot="actions">
          <md-text-button form="contenido-dialogo" value="cancelar" data-propia>${definicion.confirmar ? 'Cancelar' : 'Cerrar'}</md-text-button>
          ${definicion.confirmar ? html`<md-filled-button form="contenido-dialogo" value="confirmar">${definicion.confirmar}</md-filled-button>` : nothing}
        </div>
      </md-dialog>`,
    );
  }

  #requerimiento(id) {
    const { titulo, campos } = requerimientos[id];
    return {
      titulo: `RF-${id} · ${titulo}`,
      cuerpo: html`<p class="apoyo">Datos que pide el requerimiento:</p>
        <dl class="datos">
          ${campos.map(([nombre, obligatorio]) => html`<div><dt style="color: inherit">${nombre}</dt><dd>${obligatorio ? estado('Obligatorio') : 'Opcional o condicionado'}</dd></div>`)}
        </dl>`,
    };
  }

  render() {
    const actual = PANTALLAS[this.pantalla] ?? PANTALLAS.inicio;
    const pestanas = actual.pestanas ?? [];
    const indice = Math.max(0, pestanas.findIndex((p) => p.id === this.pestana));
    const contenido = pestanas.length ? pestanas[indice].contenido(this) : actual.contenido(this);

    return html`
      <propio-navegacion
        etiqueta="Configurador"
        .grupos=${GRUPOS}
        .activo=${actual.id}
        ?modal=${this.compacto}
        ?abierto=${this.menuAbierto}
        @navegar=${(e) => this.ir(e.detail.id)}
        @cerrar=${() => (this.menuAbierto = false)}
      >
        <div slot="inicio" class="sistema-activo">
          <strong>Fantasía d20</strong>
          <span>Perfil dnd-3.5 · borrador 1.4</span>
        </div>
        <p slot="final" class="nota">Prototipo no funcional. Los datos son de ejemplo y no se guardan.</p>
      </propio-navegacion>

      <div class="marco">
        <propio-barra-superior role="banner" titulo=${actual.nombre}>
          ${this.compacto
            ? html`<md-icon-button slot="navegacion" data-propia aria-label="Abrir navegación" @click=${() => (this.menuAbierto = true)}>${icono('menu')}</md-icon-button>`
            : nothing}
          <md-icon-button
            slot="acciones"
            toggle
            data-propia
            ?selected=${this.anotaciones}
            aria-label="Mostrar requerimientos"
            title="Mostrar requerimientos"
            @change=${(e) => (this.anotaciones = e.target.selected)}
          >
            ${icono('label')}<md-icon slot="selected" style="font-variation-settings: 'FILL' 1">label</md-icon>
          </md-icon-button>
          <md-icon-button slot="acciones" data-ir="simulador" aria-label="Probar en el simulador" title="Probar en el simulador">${icono('play_arrow')}</md-icon-button>
        </propio-barra-superior>

        <main>
          <p class="entradilla">${actual.descripcion}</p>
          ${pestanas.length
            ? keyed(
                actual.id,
                html`<md-tabs
                  aria-label=${actual.nombre}
                  .activeTabIndex=${indice}
                  @change=${(e) => {
                    this.pestana = pestanas[e.target.activeTabIndex].id;
                    this.#limpiarFiltros();
                  }}
                >
                  ${pestanas.map((p, i) => html`<md-primary-tab id="pestana-${p.id}" aria-controls="panel-pestana" ?active=${i === indice}>${p.nombre}</md-primary-tab>`)}
                </md-tabs>`,
              )
            : nothing}
          ${keyed(
            `${actual.id}/${indice}`,
            pestanas.length
              ? html`<div id="panel-pestana" role="tabpanel" aria-labelledby="pestana-${pestanas[indice].id}">${contenido}</div>`
              : html`<div>${contenido}</div>`,
          )}
        </main>
      </div>

      ${this.#dialogo()}
      <propio-snackbar con-cierre></propio-snackbar>
    `;
  }
}

customElements.define('prototipo-configurador', PrototipoConfigurador);
