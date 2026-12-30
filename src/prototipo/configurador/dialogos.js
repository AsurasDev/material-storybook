import { html } from 'lit';
import { campo, campos, datos, mensaje, radios, selector, tabla } from './ui.js';

/** Diálogos del prototipo. `confirmar` añade el botón principal. */
export const DIALOGOS = {
  'nuevo-sistema': {
    titulo: 'Crear sistema',
    confirmar: 'Crear',
    cuerpo: campos(
      campo('Nombre'),
      campo('ID del sistema', '', { ayuda: 'No podrá cambiarse después' }),
      campo('Descripción (opcional)', '', { filas: 3 }),
    ),
  },
  'nuevo-registro': {
    titulo: 'Crear registro',
    confirmar: 'Crear',
    cuerpo: campos(
      selector('Catálogo', ['Elecciones', 'Características', 'Listas', 'Tablas', 'Eventos', 'Reglas']),
      campo('Nombre'),
      campo('ID del registro', '', { ayuda: 'Único dentro del catálogo' }),
      selector('Área', ['Identidad', 'Capacidades', 'Combate', 'Equipo']),
    ),
  },
  impacto: {
    titulo: 'Eliminar «Raza»',
    confirmar: 'Eliminar y reasignar',
    cuerpo: html`<div class="cuerpo">
      ${mensaje('aviso', '4 registros usan esta elección', 'Decide qué hacer con cada vínculo antes de eliminarla.')}
      ${tabla('Vínculos afectados', ['Registro', 'Catálogo', 'Resolución'], [
        ['Ajuste racial', 'Regla', 'Reasignar'],
        ['Raza del personaje', 'Característica', 'Reasignar'],
        ['Elegir raza', 'Evento', 'Desactivar'],
        ['Identidad', 'Paso', 'Quitar del paso'],
      ])}
      ${selector('Reasignar a', ['Linaje', 'Ascendencia'])}
    </div>`,
  },
  correccion: {
    titulo: 'Cambiar la raza a elfo',
    confirmar: 'Cambiar raza',
    cuerpo: html`<div class="cuerpo">
      <p>Este cambio afecta a decisiones posteriores.</p>
      ${datos(
        ['Se recalcula', 'Destreza, Constitución, Carisma, puntos de golpe, clase de armadura y velocidad'],
        ['Se retira', 'Ajustes raciales del enano'],
        ['Requiere revisión', 'Dote Montañés: sus requisitos vuelven a comprobarse'],
        ['Se conserva', 'Clase, reparto de puntos y habilidades'],
      )}
    </div>`,
  },
  habilitar: {
    titulo: 'Habilitar la versión 1.4',
    confirmar: 'Habilitar',
    cuerpo: html`<div class="cuerpo">
      ${mensaje('error', 'Hay 2 errores bloqueantes', 'No podrás habilitar la versión hasta corregirlos.')}
      ${campos(campo('ID de versión', '1.4.0'), selector('Perfil disponible', ['dnd-3.5', 'dnd-3.5 · inicio avanzado']))}
      ${campo('Nota de versión', '', { filas: 3 })}
    </div>`,
  },
  confirmar: {
    titulo: 'Confirmar la ficha',
    confirmar: 'Confirmar ficha',
    cuerpo: html`<div class="cuerpo">
      <p>El borrador pasará a ficha confirmada. Las tiradas, la dotación y las concesiones se aplicarán una sola vez.</p>
      ${mensaje('info', 'Es una simulación', 'No se crea ningún personaje en una campaña.')}
    </div>`,
  },
  dictamen: {
    titulo: 'Resolver la revisión',
    confirmar: 'Enviar dictamen',
    cuerpo: html`<div class="cuerpo">
      ${radios('Dictamen', [['Aprobar', 'Habilita la característica en la ficha'], ['Devolver', 'El jugador corrige y vuelve a presentar'], ['Rechazar', 'Cierra la propuesta']], 1)}
      ${campo('Motivo para el jugador', 'Precisa en qué terreno se aplica.', { filas: 3 })}
    </div>`,
  },
};
