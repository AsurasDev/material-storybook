import { html } from 'lit';
import { campo, campos, casilla, chips, contorno, datos, estado, formula, interruptor, mensaje, panel, paneles, plano, radios, secuencia, selector, tabla, tonal } from '../ui.js';

const vias = () => paneles(
  panel('Vías de progresión', ['061'], html`
    ${interruptor('Niveles por experiencia', true, 'Compara el total de PX con un umbral')}
    ${interruptor('Niveles por hitos', true, 'La dirección autoriza el ascenso')}
    ${interruptor('Mejora por uso de habilidades', false, 'No requiere niveles')}
    ${interruptor('Solo creación', false, 'La ficha no progresa')}
    ${mensaje('info', 'PX e hitos son alternativos', 'La campaña elige uno. Un ascenso nunca se cobra dos veces.')}
  `),
  panel('Decisiones de la campaña', ['062'], tabla('Decisiones exigidas', ['Decisión', 'Cuándo', 'Situación'], [
    ['Método de ascenso', 'Al preparar', estado('Falta', 'error')], ['Fuente de umbrales', 'Si asciende por PX', estado('Diferida', 'aviso')], ['Puntos de golpe por nivel', 'Primer ascenso', estado('Diferida', 'aviso')], ['Clases disponibles', 'Al preparar', estado('Resuelta', 'bien')],
  ]), { apoyo: 'Las reglas opcionales solo se aplican si la mesa las adopta.' }),
  panel('Ficha de partida', ['063'], html`
    ${radios('Entrada', [['Nivel 1', 'Creación ordinaria'], ['Etapa superior', 'Conserva las decisiones de cada nivel anterior']])}
    ${chips('Datos que se conservan', ['Niveles por clase', 'Tiradas de golpe', 'Rangos y compras', 'Fuentes de dotes', 'PX'], ['Niveles por clase', 'Tiradas de golpe', 'Rangos y compras', 'Fuentes de dotes'])}
  `),
  panel('Oportunidades de avance', ['064'], datos(
    ['Se abre por', 'Hito aprobado o umbral alcanzado'], ['Se distingue por', 'Hecho, destinatario, vía y tramo'], ['Cupo', 'Una por nivel cruzado'], ['Caducidad', 'No caduca'],
  ), { apoyo: 'Reenviar el mismo hecho recupera sus oportunidades, sin duplicarlas.' }),
  panel('Pruebas de las modalidades', ['078'], tabla('Pruebas por modalidad', ['Modalidad', 'Creación', 'Avance', 'Reanudación'], [
    ['Niveles por PX', estado('Correcta', 'bien'), estado('Falta la tabla', 'error'), estado('Sin probar')], ['Niveles por hitos', estado('Correcta', 'bien'), estado('Correcta', 'bien'), estado('Correcta', 'bien')], ['Solo creación', estado('Correcta', 'bien'), 'No aplica', 'No aplica'],
  ]), { ancho: true }),
);

const niveles = () => paneles(
  panel('Acceso al nivel', ['065'], html`
    ${campos(selector('Criterio', ['Total de PX', 'Hito aprobado', 'Autorización']), selector('Fuente de umbrales', ['Sin elegir', 'DND35-003', 'Otra fuente aprobada']), selector('Varios ascensos a la vez', ['Resolver uno por uno', 'Solo uno por hecho']), campo('Nivel máximo', 20, { tipo: 'number' }))}
  `),
  panel('Nivel total y de clase', ['066'], html`
    ${tabla('Contadores', ['Contador', 'Antes', 'Después'], [['Nivel total', '4', '5'], ['Guerrero', '4', '4'], ['Pícaro', '0', '1']])}
    ${interruptor('Permitir multiclase', true)}
  `, { apoyo: 'Ejemplo: un guerrero de nivel 4 toma su primer nivel de pícaro.' }),
  panel('Concesiones por avance', ['067'], tabla('Concesiones', ['Concesión', 'Depende de', 'Cuándo'], [
    ['Dote general', 'Nivel total', '1, 3 y cada 3 niveles'], ['Aumento de característica', 'Nivel total', 'Cada 4 niveles'], ['Dote de guerrero', 'Nivel de guerrero', '1, 2 y cada 2 niveles'],
  ]), { ancho: true, acciones: contorno('Añadir concesión', { ico: 'add' }) }),
  panel('Dependencias al avanzar', ['068'], tabla('Dependencias', ['Característica', 'Depende de', 'Método'], [
    ['Ataque base', 'Nivel en cada clase', 'Sumar la fila vigente de cada clase'], ['Salvaciones', 'Nivel en cada clase', 'Sumar la fila vigente de cada clase'], ['Tope de rangos', 'Nivel total', 'Recalcular'],
  ]), { ancho: true }),
  panel('Retroactividad y pérdidas', ['069'], html`
    ${campos(selector('Si cambia Constitución', ['Revisar todos los dados de golpe', 'Solo niveles futuros']), selector('Si cambia Inteligencia', ['Solo niveles futuros', 'Revisar todos los niveles']), selector('Al perder un nivel', ['Retirar sus derechos', 'Suspenderlos']), selector('Al recuperarlo', ['Reactivar los autorizados', 'Volver a elegir']))}
  `),
  panel('Elecciones posteriores', ['070'], tabla('Tratamiento de elecciones', ['Elección', 'Al avanzar'], [
    ['Raza', 'Se conserva'], ['Clase', 'Se abre para el nuevo nivel'], ['Dotes', 'Se amplían según el cupo'], ['Conjuros conocidos', 'Pueden sustituirse si la clase lo permite'],
  ])),
  panel('Recursos por etapa', ['071'], tabla('Recursos', ['Recurso', 'Cantidad nueva', 'Tope', 'Saldo anterior'], [
    ['Puntos de habilidad', '2 + Int (guerrero)', 'Nivel + 3 en habilidades de clase', 'Se conserva lo comprado'], ['Dotes', 'Según concesiones', 'Sin tope', 'No aplica'],
  ]), { ancho: true }),
);

const uso = () => paneles(
  html`<div class="ancho">${mensaje('info', 'Ejemplo del sistema Rol básico', 'Esta vía está desactivada en Fantasía d20. Se muestra para revisar su configuración.')}</div>`,
  panel('Marcas por uso', ['072'], html`
    ${campos(selector('Pertenece a', ['Habilidad o especialidad', 'Personaje']), selector('Hecho elegible', ['Éxito acreditado', 'Cualquier uso']), selector('Periodo', ['Hasta la próxima revisión', 'Sesión']), campo('Marcas por periodo', 1, { tipo: 'number' }))}
    ${chips('Exclusiones', ['Tiradas sin riesgo', 'Ayuda de otra ficha'], ['Tiradas sin riesgo'])}
  `),
  panel('Prueba de mejora', ['073'], html`
    ${campos(campo('Tirada', '1d100'), selector('Mejora si', ['Supera el porcentaje', 'Iguala o supera']), campo('Incremento', '1d6'), selector('La marca se consume', ['Siempre', 'Solo si mejora']))}
    ${tabla('Ejemplo de prueba', ['Especialidad', 'Valor', 'Tirada', 'Resultado'], [['Pistola · Ana', '35 %', '36', '39 % con un 4 en 1d6'], ['Pistola · Bruno', '35 %', '35', 'Sigue en 35 %'], ['Escopeta · Ana', '35 %', 'Sin marca', 'Sigue en 35 %']])}
  `, { ancho: true }),
  panel('Instrucción y tiempo libre', ['074'], html`
    ${interruptor('Permitir instrucción', true, 'Requiere un instructor autorizado')}
    ${interruptor('Permitir comprobaciones por inactividad', false)}
    ${campos(campo('Duración', '', { ayuda: 'La decide la campaña' }), campo('Coste', '', { ayuda: 'La decide la campaña' }), campo('Comprobaciones que concede', 1, { tipo: 'number' }))}
  `, { ancho: true, apoyo: 'Concede una comprobación. No garantiza la mejora.' }),
);

const experiencia = () => paneles(
  panel('Modelo', ['079'], html`
    ${radios('Qué representa la experiencia', [['Total acumulado', 'Se compara con umbrales y no se gasta al subir'], ['Reserva para gastar', 'Compra mejoras directamente'], ['Marcas', 'Una por habilidad o especialidad'], ['Sin puntos', 'Hitos o autorizaciones']])}
    ${selector('Pertenece a', ['Personaje', 'Grupo', 'Entidad vinculada'])}
  `),
  panel('Fuentes', ['080'], tabla('Fuentes de experiencia', ['Hecho', 'Lo acredita', 'Situación'], [
    ['Encuentro superado', 'Dirección', estado('Válido', 'bien')], ['Objetivo personal', 'Dirección', estado('Por aprobar', 'aviso')], ['Reenvío del mismo encuentro', 'Sistema', estado('Sin efecto')],
  ]), { acciones: contorno('Añadir fuente', { ico: 'add' }) }),
  panel('Cálculo del importe', ['081'], html`
    ${campos(selector('Método', ['Valor autorizado', 'Constante', 'Fórmula', 'Tirada', 'Tabla']), selector('Redondeo', ['Hacia abajo', 'Al más cercano']))}
    ${datos(['Cantidad bruta', '1000 PX'], ['Ajuste por multiclase', '−20 %'], ['Resultado neto', '800 PX'])}
  `),
  panel('Reparto', ['082'], html`
    ${selector('Método de asignación', ['A partes iguales', 'Individual', 'Derivado de otra concesión'])}
    ${tabla('Reparto de 2400 PX', ['Destinatario', 'Recibe', 'Motivo'], [['Borgar', '800', 'Participó'], ['Ilsa', '800', 'Participó'], ['Teo', '800', 'Participó'], ['Mara', '0', 'Ausente en el encuentro']])}
  `, { apoyo: 'Ejemplo con 2400 PX.' }),
  panel('Acumulación', ['083'], html`
    ${campos(selector('Al ascender', ['Conservar el total', 'Descontar el umbral']), selector('Excedente', ['Se conserva', 'Pasa a la etapa siguiente', 'Se pierde']))}
  `),
  panel('Gasto', ['084'], html`
    ${interruptor('Permitir gastar experiencia', false)}
    ${campos(selector('Saldo protegido', ['No bajar del nivel actual', 'Sin protección']), selector('Si falla la operación', ['Devolver el coste', 'Cobrar el coste']))}
  `, { apoyo: 'Se aplica a costes expresos del sistema, como fabricar objetos.' }),
  panel('Tarifas', ['085'], tabla('Tarifas reutilizables', ['Tarifa', 'Tipo', 'Precio'], [
    ['Rango de clase', 'Fija', '1 punto'], ['Rango de otra clase', 'Fija', '2 puntos'], ['Puntuación de 8 a 18', 'Por tramos', 'Tabla «Coste de puntuaciones»'],
  ]), { acciones: contorno('Añadir tarifa', { ico: 'add' }) }),
  panel('Pérdidas y penalizaciones', ['086'], tabla('Ajustes negativos', ['Ajuste', 'Qué modifica'], [
    ['Penalización de ingreso', 'Solo la próxima ganancia'], ['Pérdida de saldo', 'Los PX ya obtenidos'], ['Cambio de etapa', 'Lo que autorice la regla'],
  ])),
  panel('Reservas independientes', ['087'], tabla('Reservas', ['Reserva', 'Titular', 'Uso', 'Transferir'], [
    ['PX generales', 'Personaje', 'Subir de nivel', 'No'], ['Fondo del grupo', 'Grupo', 'Mejoras comunes', 'Con autorización'],
  ])),
  panel('Acceso a la progresión', ['088'], secuencia(
    ['Se registra el hecho', 'Encuentro, hito o autorización'], ['Se evalúa cada tramo', 'Un mismo hecho puede cruzar varios'], ['Se abre una oportunidad por tramo', 'Queda pendiente hasta resolverse'],
  )),
  panel('Movimientos', ['089'], tabla('Movimientos de experiencia', ['Movimiento', 'Origen', 'Importe', 'Saldo'], [
    ['Concesión', 'Paso de Sierra Norte', '+600', '600'], ['Concesión', 'Asalto al molino', '+800', '1400'], ['Corrección', 'Asalto al molino', '−200', '1200'],
  ]), { ancho: true, apoyo: 'Una corrección añade un movimiento. El original sigue visible.' }),
  panel('Compatibilidad de vías', ['090'], tabla('Compatibilidad', ['Combinación', 'Resultado'], [
    ['PX y hitos', estado('Alternativas: elegir una', 'aviso')], ['Hitos y mejora por uso', estado('Requiere una prueba propia', 'aviso')], ['Marcas, instrucción y tiempo libre', estado('Compatibles', 'bien')],
  ]), { ancho: true }),
);

const actualizaciones = () => paneles(
  panel('Cambios sin subir de nivel', ['075'], tabla('Actualizaciones autorizadas', ['Cambio', 'Quién', 'Frecuencia'], [
    ['Equipo y dinero', 'Jugador', 'Sin límite'], ['Conjuros preparados', 'Jugador', 'Tras descansar'], ['Corregir un dato', 'Dirección', 'Con motivo'],
  ]), { acciones: contorno('Añadir actualización', { ico: 'add' }) }),
  panel('Propuesta de cambio', ['076'], html`
    ${tabla('Antes y después', ['Dato', 'Antes', 'Después'], [['Nivel de guerrero', '1', '2'], ['Ataque base', '+1', '+2'], ['Fortaleza', '+5', '+6'], ['Dotes de guerrero', '1', '2']])}
    ${mensaje('info', 'Una sola confirmación', 'Si la ficha cambió entretanto, la propuesta se vuelve a evaluar.')}
  `, { acciones: html`${tonal('Aplicar cambio')}${plano('Descartar')}` }),
  panel('Historial de la ficha', ['077'], tabla('Revisiones', ['Revisión', 'Cambio', 'Motivo', 'Responsable'], [
    ['3', 'Dote sustituida', 'Corrección de la revisión 2', 'Dirección'], ['2', 'Nivel 2', 'Hito «Paso de Sierra Norte»', 'Borgar'], ['1', 'Creación', 'Ficha confirmada', 'Borgar'],
  ]), { ancho: true }),
);

export default {
  id: 'progresion',
  nombre: 'Progresión',
  icono: 'trending_up',
  descripcion: 'Decide qué hecho permite cambiar una ficha, qué cambia y qué debe conservarse.',
  pestanas: [
    { id: 'vias', nombre: 'Vías', contenido: vias },
    { id: 'niveles', nombre: 'Niveles', contenido: niveles },
    { id: 'uso', nombre: 'Uso y aprendizaje', contenido: uso },
    { id: 'experiencia', nombre: 'Experiencia', contenido: experiencia },
    { id: 'actualizaciones', nombre: 'Actualizaciones', contenido: actualizaciones },
  ],
};
