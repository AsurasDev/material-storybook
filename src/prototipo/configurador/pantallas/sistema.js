import { html } from 'lit';
import { campo, campos, casilla, contorno, estado, interruptor, panel, paneles, plano, principal, secuencia, selector, tabla, tonal } from '../ui.js';

const perfiles = () => paneles(
  panel('Identidad del sistema', ['001'], campos(
    campo('Nombre', 'Fantasía d20'),
    campo('ID del sistema', 'dnd-3.5', { bloqueado: true, ayuda: 'Los enlaces dependen de este ID' }),
    campo('Descripción', 'Creación y avance de personajes con el SRD 3.5.', { filas: 2 }),
  ), { acciones: tonal('Guardar') }),
  panel('Perfiles', ['003'], tabla('Perfiles del sistema', ['Perfil', 'Entrada', 'Vías'], [
    ['dnd-3.5', 'Nivel 1', 'PX o hitos'],
    ['dnd-3.5 · inicio avanzado', 'Nivel 2 a 20', 'PX o hitos'],
    ['dnd-3.5 · solo creación', 'Nivel 1', 'Ninguna'],
  ]), { apoyo: 'Los perfiles comparten catálogos y difieren en fases y vías.', acciones: contorno('Añadir perfil', { ico: 'add' }) }),
  panel('Contenido del perfil dnd-3.5', ['003'], html`
    ${campos(selector('Recorrido inicial', ['Creación ordinaria', 'Preparación de campaña']), selector('Etapa de entrada', ['Nivel 1', 'La decide la campaña']))}
    ${interruptor('Preparación compartida', false, 'La mesa decide antes de crear las fichas')}
    ${interruptor('Inicio avanzado', false, 'Permite empezar por encima del nivel 1')}
    ${interruptor('Progresión por niveles', true)}
    ${interruptor('Actualizaciones sin cambio de nivel', true)}
  `, { ancho: true }),
);

const areas = () => paneles(
  panel('Áreas', ['002'], secuencia(
    ['Identidad', '14 registros · raza, clase, alineamiento', plano('Editar')],
    ['Capacidades', '31 registros · características, habilidades, dotes', plano('Editar')],
    ['Combate', '18 registros · ataque, defensa, salvaciones', plano('Editar')],
    ['Equipo', '9 registros · dotación y dinero', plano('Editar')],
    ['Magia', '22 registros · conjuros y espacios', plano('Editar')],
  ), { apoyo: 'El orden se usa en los catálogos y en los filtros.', acciones: contorno('Añadir área', { ico: 'add' }) }),
  panel('Editar área', ['002'], campos(
    campo('Nombre del área', 'Capacidades'),
    campo('ID de área', 'capacidades', { bloqueado: true }),
    campo('Posición', 2, { tipo: 'number' }),
    campo('Descripción', 'Lo que el personaje sabe y puede hacer.', { filas: 2 }),
  ), { acciones: html`${tonal('Guardar')}${plano('Retirar área')}` }),
);

const parametros = () => paneles(
  panel('Parámetros de campaña', ['004'], tabla('Parámetros', ['Parámetro', 'Tipo', 'Se necesita', 'Predeterminado', 'Situación'], [
    ['Método de ascenso', 'Opción', 'Al preparar la campaña', 'Sin valor', estado('Falta el dato', 'error')],
    ['Presupuesto de puntos', 'Entero', 'Al crear', '25', estado('Resuelto', 'bien')],
    ['Dinero inicial adicional', 'Entero', 'Al crear', '0', estado('Vale cero', 'info')],
    ['Tabla de PX', 'Referencia', 'Si asciende por PX', 'Sin valor', estado('No aplica todavía')],
  ]), { ancho: true, apoyo: 'Un dato ausente, un cero y un parámetro que no aplica son situaciones distintas.' }),
  panel('Editar parámetro', ['004'], campos(
    campo('Nombre', 'Presupuesto de puntos'),
    selector('Tipo', ['Entero', 'Texto', 'Opción', 'Referencia'], 0),
    selector('Exigencia', ['Obligatorio', 'Condicional', 'Opcional'], 0),
    selector('Momento de uso', ['Preparar campaña', 'Crear ficha', 'Avanzar'], 1),
    campo('Valor predeterminado', 25, { tipo: 'number' }),
    campo('Restricciones', 'De 15 a 32'),
  ), { ancho: true, acciones: tonal('Guardar') }),
);

const responsabilidades = () => paneles(
  panel('Quién decide cada dato', ['005'], tabla('Responsables por fase', ['Dato', 'Lo aporta', 'Al crear', 'Al avanzar', 'Tipo'], [
    ['Raza', 'Jugador', 'Puede cambiarla', 'No puede', estado('Respuesta')],
    ['Presupuesto de puntos', 'Campaña', 'Dirección', 'No aplica', estado('Fijado', 'aviso')],
    ['Puntos de golpe máximos', 'Automático', 'Nadie', 'Nadie', estado('Calculado', 'info')],
    ['Clase del nuevo nivel', 'Jugador', 'No aplica', 'Puede elegirla', estado('Respuesta')],
  ]), { ancho: true }),
  panel('Editar permisos: Raza', ['005'], html`
    ${campos(selector('Responsable inicial', ['Jugador', 'Dirección', 'Automático']), selector('Ámbito del permiso', ['Su propia ficha', 'Cualquier ficha']))}
    <div>${casilla('El jugador puede modificarla al crear', true)}${casilla('La dirección puede corregirla después', true)}${casilla('El jugador puede modificarla al avanzar')}</div>
    ${campo('Instrucción', 'Elige la raza antes de repartir los puntos.')}
  `, { ancho: true, acciones: tonal('Guardar') }),
);

const procedencia = () => paneles(
  panel('Origen de las definiciones', ['006'], tabla('Procedencia', ['Definición', 'Procedencia', 'Fuente', 'Cambio en este perfil'], [
    ['Enano', estado('Referencia'), 'SRD 3.5, Razas', 'Sin cambios'],
    ['Coste por puntos', estado('Referencia'), 'SRD 3.5, Características', 'Sin cambios'],
    ['Tabla de PX DND35-003', estado('Adición', 'info'), 'Adiciones del proyecto', 'Requiere adopción explícita'],
    ['Montañés', estado('Adaptación', 'aviso'), 'Cordillera · dnd-3.5', 'Dote nueva con requisito regional'],
  ]), { ancho: true }),
  panel('Documentar una adaptación', ['006'], campos(
    selector('Tipo de procedencia', ['Referencia', 'Adición', 'Adaptación'], 2),
    campo('Fuente', 'Cordillera · dnd-3.5'),
    selector('Perfil afectado', ['dnd-3.5', 'Todos']),
    campo('Justificación', 'La mesa quiere dotes ligadas a la región natal.', { filas: 2 }),
  ), { ancho: true, acciones: tonal('Guardar') }),
);

export default {
  id: 'sistema',
  nombre: 'Sistema y perfiles',
  icono: 'tune',
  descripcion: 'Define qué ofrece el sistema, qué datos aporta la campaña y quién decide cada uno.',
  pestanas: [
    { id: 'perfiles', nombre: 'Perfiles', contenido: perfiles },
    { id: 'areas', nombre: 'Áreas', contenido: areas },
    { id: 'parametros', nombre: 'Parámetros', contenido: parametros },
    { id: 'responsables', nombre: 'Responsables', contenido: responsabilidades },
    { id: 'procedencia', nombre: 'Procedencia', contenido: procedencia },
  ],
};
