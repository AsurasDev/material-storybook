import { html } from 'lit';
import { campo, campos, casilla, chips, contorno, datos, estado, interruptor, mensaje, panel, paneles, plano, radios, secuencia, selector, tabla, tonal } from '../ui.js';

const componentes = () => paneles(
  panel('Componentes', ['099'], tabla('Extensiones y adaptaciones', ['Componente', 'Tipo', 'Versión', 'Estado'], [
    ['Dotes de viaje', 'Extensión autónoma', '1.1', estado('Disponible', 'bien')], ['Cordillera · dnd-3.5', 'Adaptación', '1.0', estado('Disponible', 'bien')], ['Oficios de la costa', 'Extensión autónoma', '0.3', estado('Borrador', 'aviso')],
  ]), { ancho: true, apoyo: 'Una extensión funciona sin mundo. Una adaptación une un mundo y un sistema.', acciones: contorno('Crear componente', { ico: 'add' }) }),
  panel('Versiones vinculadas', ['107'], html`
    ${tabla('Versiones fijadas', ['Componente', 'En uso', 'Disponible'], [['Cordillera', '1', '2'], ['Cordillera · dnd-3.5', '1.0', '1.0'], ['Dotes de viaje', '1.1', '1.2']])}
    <p class="apoyo">Las fichas confirmadas siguen en su versión.</p>
  `, { acciones: plano('Comparar versiones') }),
  panel('Dependencias', ['116'], tabla('Dependencias', ['Necesita', 'Versión', 'Clase', 'Situación'], [
    ['Cordillera', '1', 'Obligatoria', estado('Resuelta', 'bien')], ['Dotes de viaje', '1.1 o posterior', 'Opcional', estado('Resuelta', 'bien')],
  ]), { apoyo: 'De «Cordillera · dnd-3.5».' }),
  panel('Modificaciones activas', ['117'], html`
    ${interruptor('Dote Montañés', true, 'Alta en la lista «Dotes»')}
    ${interruptor('Semiorco excluido', true, 'Baja en la lista «Razas»')}
    ${interruptor('Deidad obligatoria para clérigos', false, 'Requisito adicional')}
  `, { ancho: true }),
);

const puntos = () => paneles(
  panel('Puntos de extensión', ['098'], tabla('Puntos de extensión', ['Punto', 'Destino', 'Operaciones', 'Fase'], [
    ['dotes', 'Lista «Dotes»', 'Añadir, excluir', 'Creación y avance'], ['razas', 'Lista «Razas»', 'Añadir, excluir', 'Creación'], ['procedencia', 'Recorrido de creación', 'Añadir paso', 'Creación'],
  ]), { ancho: true, apoyo: 'Lo que no figura aquí no puede modificarse desde fuera.', acciones: contorno('Añadir punto', { ico: 'add' }) }),
  panel('Permisos: Puntos de golpe máximos', ['110'], html`
    <div>${casilla('Añadir modificadores', true)}${casilla('Añadir requisitos', true)}${casilla('Cambiar la fórmula')}${casilla('Sustituir la definición')}</div>
    ${campos(selector('Origen permitido', ['Adaptaciones', 'Cualquier componente']), campo('Límite del valor', 'De −5 a +5'))}
    ${campo('Motivo de protección', 'Otras reglas dependen de esta fórmula.')}
  `, { ancho: true }),
);

const correspondencias = () => paneles(
  panel('Del mundo al sistema', ['100'], tabla('Correspondencias', ['Elemento del mundo', 'Destino', 'Uso', 'Activación'], [
    ['Sierra Norte', 'Dote «Montañés»', 'Requisito de origen', 'Al elegir dotes'], ['La Vigía', 'Dominios Protección y Viaje', 'Opciones', 'Al elegir deidad'], ['Gentes del paso', 'Sin destino', 'Solo descripción', 'No aplica'],
  ]), { ancho: true, acciones: contorno('Añadir correspondencia', { ico: 'add' }) }),
  panel('Valores de la adaptación', ['101'], html`
    ${tabla('Parámetros', ['Parámetro', 'Valor', 'Lo usa'], [['Bonificador de Montañés', '+2', 'Regla «Conceder Montañés»'], ['Constitución mínima', '12', 'Requisito de la dote']])}
    <p class="apoyo">Cambiar el valor conserva las condiciones de activación y retirada.</p>
  `, { ancho: true }),
);

const cambios = () => paneles(
  panel('Altas y exclusiones', ['102'], tabla('Altas y exclusiones', ['Elemento', 'Operación', 'Ámbito'], [
    ['Dote «Montañés»', estado('Alta', 'bien'), 'Perfil dnd-3.5'], ['Raza «Semiorco»', estado('Exclusión', 'aviso'), 'Campaña «Los pasos altos»'],
  ]), { apoyo: 'El catálogo original no cambia.' }),
  panel('Registros nuevos', ['109'], tabla('Registros nuevos', ['Registro', 'Catálogo'], [
    ['Región natal', 'Elección'], ['Región de nacimiento', 'Característica'], ['Conceder Montañés', 'Regla'],
  ]), { apoyo: 'Se retiran juntos con la adaptación.', acciones: contorno('Añadir registro', { dialogo: 'nuevo-registro', ico: 'add' }) }),
  panel('Requisitos adicionales', ['111'], tabla('Requisitos de Montañés', ['Requisito', 'Procede de'], [
    ['Tener un cupo de dote', 'Sistema'], ['Constitución 12 o más', 'Cordillera · dnd-3.5'], ['Haber nacido en Sierra Norte', 'Cordillera · dnd-3.5'],
  ]), { apoyo: 'El origen se comprueba al adquirir la dote. Mudarse después no la retira.' }),
  panel('Efectos adicionales', ['112'], datos(
    ['Elemento', 'Dote «Montañés»'], ['Se activa', 'Al confirmar la selección'], ['Efecto', '+2 a Trepar'], ['Al retirarla', 'Permanecen los aportes de otras fuentes'],
  )),
  panel('Sustituciones', ['113'], html`
    ${campos(selector('Definición original', ['Tabla «Dinero inicial»']), selector('La sustituye', ['Tabla «Dinero de los valles»']), selector('Referencias', ['Apuntar a la sustituta', 'Resolver una por una']), selector('Fichas existentes', ['Conservar la original', 'Proponer actualización']))}
  `, { ancho: true, acciones: tonal('Guardar') }),
);

const orden = () => paneles(
  panel('Orden de aplicación', ['114'], html`
    ${secuencia(['Sistema base', 'dnd-3.5, versión 1.4'], ['Dotes de viaje', 'Extensión · prioridad 10'], ['Cordillera · dnd-3.5', 'Adaptación · prioridad 20'], ['Ajustes de campaña', 'Los pasos altos'])}
    <p class="apoyo">El resultado no depende del orden en que se cargan los archivos.</p>
  `, { acciones: contorno('Cambiar prioridades') }),
  panel('Conflicto: bonificador a Trepar', ['115'], html`
    ${tabla('Cambios en conflicto', ['Origen', 'Asigna'], [['Dotes de viaje 1.1', '+3'], ['Cordillera · dnd-3.5', '+2']])}
    ${radios('Resolución', [['Usar Cordillera · dnd-3.5', '+2 · tiene mayor prioridad'], ['Usar Dotes de viaje', '+3'], ['Excluir ambos', 'Ningún ajuste']])}
    ${campo('Motivo de la decisión', 'La dote es propia de la adaptación.')}
  `, { acciones: tonal('Guardar resolución') }),
);

const resultado = () => paneles(
  panel('Definición efectiva: Dotes', ['118'], html`
    ${chips('Filtrar por origen', ['Sistema', 'Extensiones', 'Adaptación', 'Campaña'], ['Sistema', 'Adaptación'])}
    ${tabla('Procedencia de cada valor', ['Campo', 'Original', 'Efectivo', 'Lo cambió'], [['Entradas', '109', '110', 'Cordillera · dnd-3.5'], ['Montañés: ajuste', 'No existía', '+2', 'Cordillera · dnd-3.5'], ['Cupo inicial', '1', '1', 'Sin cambios']])}
  `, { ancho: true, apoyo: 'Las cantidades son de ejemplo.' }),
  panel('Si se retira Cordillera · dnd-3.5', ['119'], html`
    ${datos(['Desaparece', 'Dote «Montañés» y paso «Procedencia»'], ['Se conserva', 'Sistema base y extensión «Dotes de viaje»'], ['Requiere revisión', '1 borrador de ficha'], ['Fichas confirmadas', 'Sin cambios'])}
    ${mensaje('info', 'Vista previa', 'Los cambios se guardarían en una revisión nueva.')}
  `, { ancho: true, acciones: tonal('Preparar revisión') }),
);

export default {
  id: 'extensiones',
  nombre: 'Extensiones y adaptaciones',
  icono: 'layers',
  descripcion: 'Añade o cambia piezas del sistema sin tocar las originales.',
  pestanas: [
    { id: 'componentes', nombre: 'Componentes', contenido: componentes },
    { id: 'puntos', nombre: 'Puntos y permisos', contenido: puntos },
    { id: 'correspondencias', nombre: 'Correspondencias', contenido: correspondencias },
    { id: 'cambios', nombre: 'Cambios', contenido: cambios },
    { id: 'orden', nombre: 'Orden y conflictos', contenido: orden },
    { id: 'resultado', nombre: 'Resultado', contenido: resultado },
  ],
};
