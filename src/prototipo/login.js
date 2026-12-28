import { LitElement, css, html, nothing } from 'lit';
import { styles as escalaTipografica } from '@material/web/typography/md-typescale-styles.js';
import '@material/web/button/filled-button.js';
import '@material/web/button/filled-tonal-button.js';
import '@material/web/button/text-button.js';
import '@material/web/checkbox/checkbox.js';
import '@material/web/icon/icon.js';
import '@material/web/iconbutton/icon-button.js';
import '@material/web/progress/linear-progress.js';
import '@material/web/textfield/outlined-text-field.js';
import '../propio/card.js';
import '../propio/snackbar.js';
import { CUENTA_DEMO, autenticar } from './autenticacion.js';
import { validar } from './validacion.js';

export class PrototipoLogin extends LitElement {
  static properties = {
    errores: { state: true },
    claveVisible: { state: true },
    enviando: { state: true },
    usuario: { state: true },
    fallo: { state: true },
  };

  static styles = [
    escalaTipografica,
    css`
      :host {
        display: grid;
        place-items: center;
        min-block-size: 100dvh;
        box-sizing: border-box;
        padding: 24px 16px;
        background: var(--md-sys-color-surface);
        color: var(--md-sys-color-on-surface);
      }
      propio-card {
        inline-size: min(100%, 400px);
        overflow: hidden;
      }
      md-linear-progress {
        position: absolute;
        inset: 0 0 auto;
      }
      form,
      .sesion {
        display: grid;
        gap: 16px;
        padding: 16px 8px 8px;
      }
      h1,
      p {
        margin: 0;
      }
      .marca {
        display: grid;
        place-items: center;
        inline-size: 56px;
        block-size: 56px;
        border-radius: var(--md-sys-shape-corner-large, 16px);
        background: var(--md-sys-color-primary-container);
        color: var(--md-sys-color-on-primary-container);
      }
      .apoyo {
        color: var(--md-sys-color-on-surface-variant);
      }
      .fallo {
        display: flex;
        gap: 12px;
        align-items: center;
        padding: 12px 16px;
        border-radius: var(--md-sys-shape-corner-small, 8px);
        background: var(--md-sys-color-error-container);
        color: var(--md-sys-color-on-error-container);
      }
      .opciones {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
      }
      label {
        display: flex;
        align-items: center;
        margin-inline-start: -12px;
      }
    `,
  ];

  constructor() {
    super();
    this.#reiniciar();
  }

  #reiniciar() {
    this.errores = { correo: '', clave: '' };
    this.claveVisible = false;
    this.enviando = false;
    this.usuario = '';
    this.fallo = false;
  }

  #campo = (nombre) => this.renderRoot.querySelector(`[name="${nombre}"]`);
  #valores = () => ({ correo: this.#campo('correo').value, clave: this.#campo('clave').value });

  // Valida al salir de un campo con contenido; mientras se corrige, retira el error en cuanto es válido.
  #alSalir = ({ target }) => {
    if (target.value) this.errores = { ...this.errores, [target.name]: validar(this.#valores())[target.name] };
  };

  #alEscribir = ({ target }) => {
    this.fallo = false;
    if (this.errores[target.name]) {
      this.errores = { ...this.errores, [target.name]: validar(this.#valores())[target.name] };
    }
  };

  #alEnviar = async (evento) => {
    evento.preventDefault();
    if (this.enviando) return;

    const valores = this.#valores();
    this.errores = validar(valores);
    this.fallo = false;
    const primerError = ['correo', 'clave'].find((nombre) => this.errores[nombre]);
    if (primerError) {
      await this.updateComplete;
      this.#campo(primerError).focus();
      return;
    }

    this.enviando = true;
    const correcto = await autenticar(valores);
    this.enviando = false;
    this.fallo = !correcto;
    if (correcto) this.usuario = valores.correo.trim();

    await this.updateComplete;
    if (correcto) this.renderRoot.querySelector('h1').focus();
    else this.#campo('clave').focus();
  };

  // Envía con Intro desde los campos de texto, como un formulario nativo.
  #alPulsarTecla = (evento) => {
    if (evento.key === 'Enter' && evento.target.localName === 'md-outlined-text-field') {
      evento.preventDefault();
      evento.currentTarget.requestSubmit();
    }
  };

  #avisar(mensaje) {
    const aviso = this.renderRoot.querySelector('propio-snackbar');
    aviso.mensaje = mensaje;
    aviso.mostrar();
  }

  #salir = async () => {
    this.#reiniciar();
    await this.updateComplete;
    this.#avisar('Sesión cerrada');
  };

  #sesion() {
    return html`<div class="sesion">
      <div class="marca"><md-icon>check</md-icon></div>
      <h1 class="md-typescale-headline-medium" tabindex="-1" style="outline: none">Hola de nuevo</h1>
      <p class="apoyo md-typescale-body-large">Has iniciado sesión como ${this.usuario}.</p>
      <md-filled-tonal-button @click=${this.#salir}>Cerrar sesión</md-filled-tonal-button>
    </div>`;
  }

  #formulario() {
    return html`<form novalidate aria-label="Iniciar sesión" @submit=${this.#alEnviar} @keydown=${this.#alPulsarTecla}>
      <div class="marca"><md-icon>lock</md-icon></div>
      <h1 class="md-typescale-headline-medium">Inicia sesión</h1>
      <p class="apoyo md-typescale-body-medium">Prueba con ${CUENTA_DEMO.correo} y la contraseña ${CUENTA_DEMO.clave}.</p>

      ${this.fallo
        ? html`<div class="fallo md-typescale-body-medium" role="alert">
            <md-icon>error</md-icon>El correo o la contraseña no son correctos.
          </div>`
        : nothing}

      <md-outlined-text-field
        label="Correo electrónico"
        name="correo"
        type="email"
        autocomplete="username"
        required
        no-asterisk
        ?disabled=${this.enviando}
        ?error=${Boolean(this.errores.correo)}
        error-text=${this.errores.correo}
        @blur=${this.#alSalir}
        @input=${this.#alEscribir}
      >
        <md-icon slot="leading-icon">mail</md-icon>
      </md-outlined-text-field>

      <md-outlined-text-field
        label="Contraseña"
        name="clave"
        type=${this.claveVisible ? 'text' : 'password'}
        autocomplete="current-password"
        required
        no-asterisk
        ?disabled=${this.enviando}
        ?error=${Boolean(this.errores.clave)}
        error-text=${this.errores.clave}
        @blur=${this.#alSalir}
        @input=${this.#alEscribir}
      >
        <md-icon slot="leading-icon">key</md-icon>
        <md-icon-button
          slot="trailing-icon"
          type="button"
          aria-label=${this.claveVisible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          ?disabled=${this.enviando}
          @click=${() => (this.claveVisible = !this.claveVisible)}
        >
          <md-icon>${this.claveVisible ? 'visibility_off' : 'visibility'}</md-icon>
        </md-icon-button>
      </md-outlined-text-field>

      <div class="opciones">
        <label class="md-typescale-body-medium">
          <md-checkbox name="recordar" touch-target="wrapper" ?disabled=${this.enviando}></md-checkbox>
          Recordarme
        </label>
        <md-text-button type="button" @click=${() => this.#avisar('La recuperación no está disponible en el prototipo')}>
          ¿Olvidaste la contraseña?
        </md-text-button>
      </div>

      <md-filled-button type="submit" ?disabled=${this.enviando}>${this.enviando ? 'Entrando…' : 'Entrar'}</md-filled-button>
    </form>`;
  }

  render() {
    return html`
      <propio-card variante="elevada">
        ${this.enviando ? html`<md-linear-progress indeterminate aria-label="Iniciando sesión"></md-linear-progress>` : nothing}
        ${this.usuario ? this.#sesion() : this.#formulario()}
      </propio-card>
      <propio-snackbar con-cierre></propio-snackbar>
    `;
  }
}

customElements.define('prototipo-login', PrototipoLogin);
