import { html } from 'lit';
import { campo, campos, casilla, chips, contorno, datos, estado, interruptor, mensaje, panel, paneles, radios, secuencia, selector, tabla, tonal } from '../ui.js';

const propias = () => paneles(
  panel('Plantilla: Experiencia', ['121'], html`
    ${campos(campo('Nombre de la plantilla', 'Experiencia'), selector('Titular', ['Personaje', 'Entidad vinculada']), campo('Al crear', 2, { tipo: 'number' }), campo('Por avance', 1, { tipo: 'number' }))}
    ${casilla('El jugador escribe el nombre', true)}
    ${casilla('El jugador elige el valor')}
    ${campo('Orientación', 'Describe un oficio, una vivencia o un talento concreto.', { filas: 2 })}
  `),
  panel('Características creadas', ['122'], tabla('Registros', ['Nombre', 'ID', 'Titular', 'Valor'], [
    ['Guía de montaña', 'exp-0141', 'Borgar', '+2'], ['Hijo de herreros', 'exp-0142', 'Borgar', '+2'], ['Guía de montaña', 'exp-0187', 'Ilsa', '+2'],
  ]), { apoyo: 'Dos fichas pueden usar el mismo nombre. El ID las distingue.' }),
  panel('Valor y uso', ['123'], html`
    ${campos(campo('Valor de partida', 2, { tipo: 'number' }), campo('Coste de uso', '1 Esperanza'), selector('Pertinencia', ['La valora la dirección', 'Siempre es pertinente']), selector('Frecuencia', ['Una por tirada', 'Sin límite']))}
    <p class="apoyo">El nombre no concede facultades adicionales.</p>
  `),
  panel('Evolución y retirada', ['124'], tabla('Operaciones', ['Operación', 'Quién', 'Qué se conserva'], [
    ['Corregir el nombre', 'Jugador', 'ID, valor y mejoras'], ['Mejorar +1', 'Al avanzar', 'ID y nombre'], ['Reemplazar', 'Con autorización', 'Historial anterior'], ['Retirar', 'Con autorización', 'Registro inactivo'],
  ])),
);

const revision = () => paneles(
  panel('Criterios', ['125'], html`
    ${tabla('Criterios de revisión', ['Criterio', 'Se valora', 'Detiene'], [['Precisión', 'Al crear la característica', 'La confirmación'], ['Pertinencia', 'En cada uso', 'Ese uso']])}
    ${selector('Puede decidir', ['Dirección', 'Persona designada'])}
  `, { acciones: contorno('Añadir criterio', { ico: 'add' }) }),
  panel('Solicitudes', ['126'], tabla('Solicitudes de revisión', ['Contenido', 'Versión', 'Responsable', 'Estado'], [
    ['Guía de montaña', '2', 'Dirección', estado('En revisión', 'info')], ['Lo sé todo', '1', 'Dirección', estado('Devuelta', 'aviso')], ['Oficio: cartógrafo', '1', 'Sin asignar', estado('Pendiente')],
  ])),
  panel('Resolver: Lo sé todo', ['127'], html`
    ${datos(['Propuesta', '«Lo sé todo», +2'], ['Criterio', 'Precisión'], ['Si se devuelve', 'El jugador corrige solo el nombre'])}
  `, { acciones: tonal('Resolver revisión', { dialogo: 'dictamen' }) }),
  panel('Vigencia e historial', ['128'], html`
    ${selector('El dictamen vale', ['Mientras no cambie el nombre', 'Para un solo uso', 'Siempre'])}
    ${secuencia(['Versión 1 devuelta', 'Demasiado general'], ['Versión 2 presentada', 'Nueva solicitud vinculada a la anterior'])}
  `),
);

const compartidas = () => paneles(
  panel('Alcance', ['129'], html`
    ${campos(campo('Elección compartida', 'Vínculos del grupo'), selector('Se abre', ['Durante la creación', 'Antes de crear fichas', 'En un avance']), selector('Participan', ['Todos los jugadores', 'Por parejas']), selector('Obligación', ['Proponer', 'Proponer y aceptar', 'Ninguna']))}
  `),
  panel('Propuestas y consentimiento', ['130'], html`
    ${tabla('Propuestas', ['De', 'Para', 'Vínculo', 'Respuesta'], [['Borgar', 'Ilsa', 'Compartimos una deuda', estado('Aceptada', 'bien')], ['Teo', 'Borgar', 'Rivales de infancia', estado('Rechazada')], ['Ilsa', 'Teo', 'Aprendimos juntos', estado('Pendiente', 'aviso')]])}
    <p class="apoyo">Rechazar no exige dar un motivo. Es posible terminar sin vínculos.</p>
  `),
  panel('Rondas y preguntas', ['131'], html`
    ${campos(selector('Orden', ['Por turnos', 'Libre']), campo('Preguntas por jugador', 1, { tipo: 'number' }), selector('Reparto', ['Sin repetir', 'Con reposición']), campo('Pases permitidos', 1, { tipo: 'number' }))}
    ${chips('Acciones permitidas', ['Responder', 'Pasar', 'Remitir', 'Descartar'], ['Responder', 'Pasar', 'Descartar'])}
  `),
  panel('Cierre del acuerdo', ['132'], html`
    ${datos(['Se cierra cuando', 'Todos han propuesto'], ['Se guarda en', 'Las fichas implicadas y la campaña'], ['Visible para', 'Quienes participan y la dirección'])}
    ${mensaje('aviso', 'Falta una respuesta', 'Teo aún no ha respondido a Ilsa. La propuesta puede vencer sin bloquear el cierre.')}
  `),
);

const entidades = () => paneles(
  panel('Plantilla: compañero animal', ['133'], html`
    ${campos(campo('Nombre de la plantilla', 'Compañero animal'), selector('Recorrido', ['Propio, 2 pasos', 'Automático']), campo('Datos propios', 'Especie, puntos de golpe, trucos'))}
  `),
  panel('Vínculos', ['134'], html`
    ${tabla('Entidades vinculadas', ['Entidad', 'Relación', 'La controla'], [['Bruma, loba', 'Compañera de Ilsa', 'Jugador de Ilsa'], ['Sera', 'Allegada de Mara', 'Jugador de Mara']])}
    ${campos(campo('Vínculos por personaje', 1, { tipo: 'number' }), selector('Vincular una entidad existente', ['Con aceptación', 'No permitido']))}
  `),
  panel('Datos entre fichas', ['135'], tabla('Dependencias', ['Dato', 'Forma', 'Origen'], [
    ['Nivel efectivo de druida', 'Calculado', 'Ficha de Ilsa'], ['Nombre del druida', 'Copia inicial', 'Ficha de Ilsa'], ['Provisiones', 'Reserva compartida', 'Grupo'],
  ])),
  panel('Evolución y separación', ['136'], html`
    ${campos(selector('Avanza', ['Con el personaje', 'Por méritos propios']), selector('Al separarse', ['Conservar su historial', 'Archivarla']), selector('Al reemplazarla', ['Trasladar derechos autorizados', 'Empezar de cero']))}
  `),
);

const estados = () => paneles(
  panel('Pertenencia y estados', ['137'], html`
    ${tabla('Cartas de Ilsa', ['Carta', 'Adquirida', 'Estado'], [['Escudo de runas', 'Sí', estado('Activa', 'bien')], ['Paso del viento', 'Sí', estado('Activa', 'bien')], ['Luz guía', 'Sí', estado('En reserva')]])}
    ${selector('Estados simultáneos', ['Uno por elemento', 'Permitidos en aspectos distintos'])}
  `, { apoyo: 'Un elemento en reserva sigue siendo del personaje.' }),
  panel('Cupos', ['138'], html`
    ${tabla('Cupos por conjunto', ['Conjunto', 'Ocupado', 'Capacidad'], [['Cartas activas', '5', '5'], ['Objetos sintonizados', '2', '3'], ['Carta de comunidad', '1', 'Exenta del cupo']])}
    ${selector('Si se supera el cupo', ['Pedir qué retirar', 'Bloquear el cambio'])}
  `),
  panel('Intercambios', ['139'], tabla('Coste por momento', ['Momento', 'Coste'], [
    ['Al inicio de un descanso', 'Sin coste'], ['Al recibir la carta por subir de nivel', 'Sin coste'], ['En otro momento', 'El de la carta, en Estrés'],
  ]), { apoyo: 'La salida y la entrada se confirman juntas o no se aplican.' }),
  panel('Efectos según el estado', ['140'], tabla('Vigencia de efectos', ['Aporte', 'Requiere', 'Ahora'], [
    ['Defensa +1 de Escudo de runas', 'Carta activa', estado('Vigente', 'bien')], ['Visión de Luz guía', 'Carta activa', estado('Inactivo')], ['Afinidad con la luz', 'Poseer la carta', estado('Vigente', 'bien')],
  ])),
);

const grupo = () => paneles(
  panel('Grupo y destinatarios', ['141'], html`
    ${tabla('Integrantes', ['Personaje', 'Situación', 'Recibe el avance'], [['Borgar', 'Presente', 'Sí'], ['Ilsa', 'Presente', 'Sí'], ['Teo', 'Se unió después del hecho', 'No']])}
    ${selector('Los destinatarios se fijan', ['Al ocurrir el hecho', 'Al confirmar'])}
  `),
  panel('Hecho compartido', ['142'], html`
    ${datos(['Hecho', 'Hito «Paso de Sierra Norte»'], ['Autorizado por', 'Dirección'], ['Abre', 'Un ascenso por destinatario'], ['Oportunidades', '2 abiertas'])}
  `),
  panel('Preparación', ['143'], tabla('Estado de las propuestas', ['Personaje', 'Pendiente', 'Bloquea al grupo'], [
    ['Borgar', 'Nada', 'No'], ['Ilsa', 'Elegir dote', 'Sí'],
  ]), { apoyo: 'Cada integrante puede guardar su propuesta y volver después.' }),
  panel('Cierre colectivo', ['144'], html`
    ${radios('Forma de cierre', [['Todas las fichas a la vez', 'Si una falla, ninguna cambia'], ['Cada ficha por separado', 'Al reanudar, solo se procesan las pendientes']])}
    ${mensaje('aviso', 'Aún no se puede confirmar', 'Ilsa debe elegir una dote.')}
  `),
);

const objetos = () => paneles(
  panel('Objeto: Hacha de los pasos', ['145'], html`
    ${campos(campo('Nombre del ejemplar', 'Hacha de los pasos'), selector('Definición', ['Hacha de guerra enana']), campo('Titular', 'Borgar'), campo('Rasgo elegido', 'Mango tallado'))}
    <p class="apoyo">Personalizar este ejemplar no cambia los demás.</p>
  `, { acciones: tonal('Guardar') }),
  panel('Espacios de mejora', ['146'], tabla('Espacios', ['Espacio', 'Componente', 'Compatibilidad'], [
    ['Hoja', 'Filo templado', estado('Compatible', 'bien')], ['Empuñadura', 'Vacío', 'Admite empuñaduras'], ['Runa', 'Runa de escarcha', estado('Falta el requisito', 'error')],
  ])),
  panel('Fabricación', ['147'], html`
    ${datos(['Proyecto', 'Armadura de placas, 1500 po'], ['Materiales', '750 po, cobrados una vez'], ['Trabajo', '30 de 75 días'], ['Participan', 'Dos personas competentes'])}
    <md-linear-progress value="0.4" aria-label="Trabajo completado: 40 %"></md-linear-progress>
  `, { apoyo: 'Ejemplo del SRD 5.2.1.', acciones: html`${tonal('Registrar jornada')}${contorno('Pausar proyecto')}` }),
  panel('Evolución y transferencia', ['148'], html`
    ${campos(selector('Al cambiar de manos', ['Conservar mejoras', 'Retirar mejoras']), selector('Valores ligados al portador', ['Recalcular', 'Conservar']), selector('Si se pierde', ['Mantener su historial', 'Archivar']))}
  `),
);

export default {
  id: 'capacidades',
  nombre: 'Capacidades opcionales',
  icono: 'extension',
  descripcion: 'Activa solo lo que necesite el sistema. Los ejemplos proceden de varios reglamentos.',
  pestanas: [
    { id: 'propias', nombre: 'Creadas por el jugador', contenido: propias },
    { id: 'revision', nombre: 'Revisión humana', contenido: revision },
    { id: 'compartidas', nombre: 'Elecciones compartidas', contenido: compartidas },
    { id: 'entidades', nombre: 'Entidades', contenido: entidades },
    { id: 'estados', nombre: 'Estados y cupos', contenido: estados },
    { id: 'grupo', nombre: 'Avance de grupo', contenido: grupo },
    { id: 'objetos', nombre: 'Objetos', contenido: objetos },
  ],
};
