import { html, nothing } from 'lit';
import { campo, campos, casilla, chips, contorno, datos, estado, formula, icono, interruptor, marcas, mensaje, panel, paneles, plano, principal, radios, secuencia, selector, tabla, tonal } from '../ui.js';

/** Paneles del registro que cada catálogo muestra completo. */
const ELECCION = () => [
  panel('Pregunta y respuesta', ['012'], html`
    ${campo('Pregunta', '¿A qué raza pertenece tu personaje?')}
    ${campos(selector('Tipo de respuesta', ['Selección única', 'Selección múltiple', 'Texto', 'Número', 'Reparto de recursos']), selector('Origen de opciones', ['Lista', 'Tabla', 'Colección de la ficha']))}
    ${campo('Instrucciones', 'La raza ajusta tus características y tu velocidad.', { filas: 2 })}
  `),
  panel('Disponibilidad', ['013'], html`
    ${campos(selector('Aparece', ['Al empezar la creación', 'Tras elegir clase', 'Al avanzar']), selector('Obligatoriedad', ['Siempre', 'Condicional', 'Opcional']))}
    ${chips('Fases de la elección', ['Creación', 'Progresión', 'Actualización'], ['Creación'])}
    ${campo('Condición de aparición', '', { ayuda: 'Vacía: se muestra siempre' })}
  `),
  panel('Opciones', ['014'], html`
    ${campos(selector('Fuente', ['Lista «Razas»', 'Tabla «Linajes»']), campo('Filtro local', 'disponible en la campaña'))}
    ${tabla('Opciones filtradas', ['Opción', 'ID', 'Situación'], [
      ['Enano', 'raza.enano', estado('Disponible', 'bien')],
      ['Elfo', 'raza.elfo', estado('Disponible', 'bien')],
      ['Semiorco', 'raza.semiorco', estado('Descartada por la campaña')],
    ])}
  `),
  panel('Cantidad de respuestas', ['015'], html`
    ${campos(campo('Mínimo', 1, { tipo: 'number' }), campo('Máximo', 1, { tipo: 'number' }))}
    ${interruptor('Permitir repetir una opción')}
    ${selector('Dos opciones son iguales si coincide', ['El ID', 'El ID y sus parámetros'])}
  `),
  panel('Reparto de recursos', ['016'], html`
    ${mensaje('info', 'No se usa en «Raza»', 'Ejemplo tomado de «Reparto de características».')}
    ${campos(selector('Modalidad', ['Distribuir una reserva', 'Transferir entre características']), campo('Presupuesto', 25, { sufijo: 'puntos' }), selector('Saldo sobrante', ['Debe quedar en cero', 'Se pierde', 'Se conserva']))}
    ${tabla('Coste por puntuación', ['Puntuación', '8', '10', '12', '14', '16', '18'], [['Coste', '0', '2', '4', '6', '10', '16']])}
  `),
  panel('Destinos de la respuesta', ['017'], secuencia(
    ['Característica «Raza del personaje»', 'Guarda el ID elegido'],
    ['Regla «Ajuste racial»', 'Usa los ajustes de la entrada'],
    ['Elección «Idiomas adicionales»', 'Filtra las opciones'],
  ), { acciones: contorno('Añadir destino', { ico: 'add' }) }),
];

const CARACTERISTICA = () => [
  panel('Definición', ['018'], campos(
    selector('Titular', ['Personaje', 'Entidad vinculada', 'Grupo', 'Campaña']),
    selector('Forma del dato', ['Valor único', 'Colección', 'Referencia']),
    selector('Tipo de valor', ['Entero', 'Decimal', 'Texto', 'Lógico']),
    selector('En la ficha', ['Obligatoria', 'Condicional', 'Opcional']),
  )),
  panel('Valor inicial', ['019'], html`
    ${selector('Se obtiene mediante', ['Cálculo', 'Entrada del jugador', 'Valor predeterminado', 'Tirada', 'Consulta de tabla'])}
    ${selector('Si falta una entrada', ['Queda pendiente', 'Bloquea el paso', 'Usa un valor alternativo'])}
  `),
  panel('Cálculo', ['020'], html`
    ${formula('dado de golpe máximo + modificador(constitución)')}
    ${datos(['Fórmula', 'pg-nivel-1 · versión 2'], ['Entradas', 'Dado de golpe 10, Constitución +3'], ['Redondeo', 'Hacia abajo'], ['Resultado de prueba', '13'])}
  `, { acciones: plano('Probar la fórmula', { ir: 'validacion/prueba' }) }),
  panel('Modificadores', ['021'], tabla('Ajustes', ['Origen', 'Ajuste', 'Grupo', 'Resultado'], [
    ['Raza enano', '+2', 'Racial', estado('Se suma', 'bien')],
    ['Amuleto menor', '+2', 'Mejora', estado('Descartado')],
    ['Amuleto mayor', '+4', 'Mejora', estado('Prevalece', 'bien')],
  ]), { apoyo: 'Ejemplo tomado de «Constitución». En un mismo grupo prevalece el ajuste mayor.' }),
  panel('Edición', ['022'], html`
    ${campos(selector('Modo', ['Solo calculada', 'Editable', 'Editable con autorización']), selector('Fase', ['Creación', 'Avance', 'Actualización']), campo('Frecuencia', 'No aplica'), campo('Coste', 'No aplica'))}
    ${mensaje('info', 'Valor protegido', 'Nadie puede escribirlo directamente. Se recalcula cuando cambian sus entradas.')}
  `),
  panel('Conjunto numérico', ['055'], datos(['Características numéricas', '27 en este perfil'], ['Máximo del configurador', 'Sin límite'], ['Sin dependencias', '2 pueden retirarse']), { acciones: contorno('Añadir característica', { dialogo: 'nuevo-registro', ico: 'add' }) }),
  panel('Valores admitidos', ['056'], html`
    ${campos(selector('Signos', ['Positivos', 'Positivos y negativos']), campo('Incremento', 1, { tipo: 'number' }), campo('Decimales', 0, { tipo: 'number' }))}
    ${interruptor('Admitir el cero', true, 'Cero es un valor. Un dato ausente queda pendiente.')}
  `),
  panel('Límites', ['057', '059'], tabla('Límites numéricos', ['Extremo', 'Origen', 'Valor', 'Si se incumple'], [
    ['Mínimo incluido', 'Constante', '1', 'Ajustar a 1'],
    ['Máximo', 'Sin definir', 'Ninguno', 'No aplica'],
  ]), { apoyo: 'La acción puede ser rechazar, pedir una corrección o ajustar el valor.' }),
  panel('Valores vinculados', ['058'], tabla('Vínculos', ['Relación', 'Característica', 'Vigencia'], [
    ['Valor actual', 'Puntos de golpe actuales', 'Permanente'],
    ['Aporte temporal', 'Puntos de golpe temporales', 'Hasta gastarse'],
  ])),
  panel('Formato en la ficha', ['060'], html`
    ${campos(selector('Formato', ['Número', 'Porcentaje', 'Escala']), campo('Unidad', 'PG'), selector('Signo', ['Solo negativo', 'Siempre']))}
    ${datos(['Valor guardado', '13'], ['Se muestra', '13 PG'])}
  `),
];

const LISTA = () => [
  panel('Estructura', ['023'], tabla('Campos de la lista', ['Campo', 'Tipo', 'Cantidad', 'Exigencia'], [
    ['Ajustes', 'Par característica y valor', '0 a 6', 'Opcional'],
    ['Velocidad', 'Entero · pies', '1', 'Obligatorio'],
    ['Tamaño', 'Referencia', '1', 'Obligatorio'],
    ['Idiomas', 'Referencia', '1 o más', 'Obligatorio'],
  ]), { ancho: true, acciones: contorno('Añadir campo', { ico: 'add' }) }),
  panel('Entradas', ['024'], tabla('Entradas de la lista', ['Entrada', 'Ajustes', 'Velocidad', 'Tamaño'], [
    ['Enano', '+2 Con, −2 Car', '20 pies', 'Mediano'],
    ['Elfo', '+2 Des, −2 Con', '30 pies', 'Mediano'],
    ['Gnomo', '+2 Con, −2 Fue', '20 pies', 'Pequeño'],
    ['Humano', 'Ninguno', '30 pies', 'Mediano'],
  ]), { ancho: true, acciones: contorno('Añadir entrada', { ico: 'add' }) }),
  panel('Requisitos y efectos: Enano', ['025'], datos(
    ['Requisitos', 'Ninguno'], ['Coste', 'Ninguno'], ['Beneficios', '+2 a Constitución, visión en la oscuridad'], ['Restricciones', '−2 a Carisma'], ['Elecciones que abre', 'Idiomas adicionales'],
  )),
  panel('Consultas que la usan', ['026'], tabla('Consultas', ['Consulta', 'Filtro', 'Orden'], [
    ['Elección «Raza»', 'Disponible en la campaña', 'Alfabético'],
    ['Regla «Ajuste racial»', 'Por ID', 'Sin orden'],
  ]), { apoyo: 'Cambiar un filtro no altera la lista.' }),
];

const TABLA = () => [
  panel('Claves y resultados', ['027'], html`
    ${tabla('Estructura de la tabla', ['Dato', 'Uso', 'Tipo'], [['Clase', 'Clave', 'Referencia'], ['Nivel de clase', 'Clave', 'Entero'], ['Ataque base', 'Resultado', 'Entero'], ['Fortaleza', 'Resultado', 'Entero'], ['Dotes adicionales', 'Resultado', 'Entero']])}
    ${selector('Coincidencias admitidas', ['Una sola fila', 'Varias filas'])}
  `),
  panel('Coincidencia de filas', ['029'], html`
    ${campos(selector('Clase', ['Exacta', 'Tramo']), selector('Nivel de clase', ['Exacta', 'Tramo']))}
    ${selector('Si varias filas coinciden', ['Prevalece la de mayor prioridad', 'Bloquear la consulta'])}
    ${casilla('Incluir los dos extremos de un tramo', true)}
  `),
  panel('Filas: guerrero', ['028'], tabla('Filas de la tabla', ['Nivel de clase', 'Ataque base', 'Fortaleza', 'Reflejos', 'Voluntad', 'Dotes adicionales'], [
    ['1', '+1', '+2', '+0', '+0', '1'], ['2', '+2', '+3', '+0', '+0', '1'], ['3', '+3', '+3', '+1', '+1', '0'], ['4', '+4', '+4', '+1', '+1', '1'],
  ]), { ancho: true, acciones: contorno('Añadir fila', { ico: 'add' }) }),
  panel('Consultas sin resultado', ['030'], tabla('Excepciones', ['Situación', 'Acción'], [
    ['Ninguna fila coincide', 'Bloquear y explicar la causa'], ['Falta el nivel de clase', 'Solicitar el dato'], ['Coincidencia ambigua', 'Bloquear hasta fijar prioridad'],
  ]), { ancho: true, apoyo: 'Una consulta vacía nunca devuelve cero por sí sola.' }),
];

const EVENTO = () => [
  panel('Activación', ['031'], html`
    ${campos(selector('Disparador', ['Respuesta a una elección', 'Inicio de un paso', 'Cambio de una respuesta', 'Solicitud de confirmación']), selector('Puede provocarlo', ['Jugador', 'Dirección', 'Sistema']), selector('Ámbito', ['Ficha', 'Grupo', 'Campaña']), selector('Elemento observado', ['Elección «Raza»']))}
    ${campo('Condición de activación', 'La respuesta es distinta de la anterior')}
  `),
  panel('Parámetros', ['032'], tabla('Entradas del evento', ['Parámetro', 'Tipo', 'Exigencia', 'Origen'], [
    ['personaje', 'Referencia', 'Obligatorio', 'Ficha activa'], ['raza', 'Referencia', 'Obligatorio', 'Respuesta'], ['raza anterior', 'Referencia', 'Si es un cambio', 'Revisión previa'],
  ]), { acciones: contorno('Añadir parámetro', { ico: 'add' }) }),
  panel('Reglas que ejecuta', ['033'], secuencia(
    ['Retirar ajustes de la raza anterior', 'Preparación · solo si había una raza'],
    ['Ajuste racial', 'Aplicación'],
    ['Conceder idiomas', 'Aplicación'],
    ['Revisar requisitos de dotes', 'Comprobación final'],
  ), { ancho: true, acciones: html`${contorno('Añadir regla', { ico: 'add' })}${plano('Probar el evento', { ir: 'validacion/prueba' })}` }),
];

const REGLA = () => [
  panel('Condiciones', ['034'], html`
    ${selector('Deben cumplirse', ['Todas', 'Alguna', 'Ninguna'])}
    ${tabla('Condiciones de la regla', ['Dato', 'Operador', 'Valor', 'Prueba'], [
      ['Región natal', 'es', 'Sierra Norte', estado('Se cumple', 'bien')], ['Constitución', 'mayor o igual', '12', estado('Se cumple', 'bien')], ['Cupo de dotes', 'mayor o igual', '1', estado('Dato pendiente', 'aviso')],
    ])}
  `, { ancho: true, acciones: contorno('Añadir condición', { ico: 'add' }) }),
  panel('Efectos', ['035'], tabla('Efectos de la regla', ['Operación', 'Destino', 'Valor'], [
    ['Añadir modificador', 'Trepar', '+2'], ['Consumir recurso', 'Cupo de dotes', '1'],
  ]), { acciones: contorno('Añadir efecto', { ico: 'add' }) }),
  panel('Frecuencia', ['036'], html`
    ${campos(selector('Ámbito del límite', ['Por personaje', 'Por fase', 'Por periodo']), campo('Máximo de aplicaciones', 1, { tipo: 'number' }))}
    ${mensaje('info', 'Sin duplicados', 'Repetir el evento con la misma selección devuelve el resultado anterior.')}
  `),
  panel('Origen de la concesión', ['037'], html`
    ${campos(selector('Fuente', ['Dote «Montañés»']), selector('Modalidad', ['Concesión', 'Exención']), selector('Vigencia', ['Mientras conserve la dote', 'Permanente']))}
    <p class="apoyo">Si otra fuente concede el mismo beneficio, se mantiene al retirar esta.</p>
  `),
  panel('Conflictos', ['038'], html`
    ${campos(selector('Si dos efectos compiten', ['Aplicar prioridad', 'Conservar el mayor', 'Bloquear']), campo('Prioridad', 10, { tipo: 'number' }))}
    ${datos(['En conflicto ahora', 'Ninguno'])}
  `),
  panel('Avisos y bloqueos', ['039'], html`
    ${campos(selector('Gravedad', ['Impide continuar', 'Impide confirmar', 'Advertencia'], 1), selector('Destino de corrección', ['Paso «Dotes»', 'Paso «Procedencia»'], 1))}
    ${campo('Mensaje', 'Montañés requiere haber nacido en Sierra Norte.')}
  `, { ancho: true }),
];

const CATALOGOS = {
  elecciones: { nombre: 'Elecciones', detalle: ELECCION, usa: 'Lista «Razas»', loUsan: 'Evento «Elegir raza», regla «Ajuste racial», paso «Identidad»', registros: [
    ['raza', 'Raza', 'Identidad'], ['clase', 'Clase inicial', 'Identidad'], ['reparto', 'Reparto de características', 'Capacidades'], ['habilidades', 'Rangos de habilidad', 'Capacidades'], ['dotes', 'Dotes iniciales', 'Capacidades'], ['equipo', 'Compra de equipo', 'Equipo'],
  ] },
  caracteristicas: { nombre: 'Características', detalle: CARACTERISTICA, usa: 'Fórmula pg-nivel-1, característica «Constitución»', loUsan: 'Regla «Puntos de golpe por nivel», ficha inicial', registros: [
    ['pg', 'Puntos de golpe máximos', 'Combate'], ['constitucion', 'Constitución', 'Capacidades'], ['trepar', 'Trepar', 'Capacidades'], ['ca', 'Clase de armadura', 'Combate'], ['px', 'Puntos de experiencia', 'Capacidades'], ['velocidad', 'Velocidad', 'Combate'],
  ] },
  listas: { nombre: 'Listas', detalle: LISTA, usa: 'Lista «Tamaños», lista «Idiomas»', loUsan: 'Elección «Raza», regla «Ajuste racial»', registros: [
    ['razas', 'Razas', 'Identidad'], ['clases', 'Clases', 'Identidad'], ['dotes', 'Dotes', 'Capacidades'], ['idiomas', 'Idiomas', 'Identidad'], ['armaduras', 'Armaduras', 'Equipo'],
  ] },
  tablas: { nombre: 'Tablas', detalle: TABLA, usa: 'Lista «Clases»', loUsan: 'Ataque base, salvaciones, regla «Beneficios de nivel»', registros: [
    ['progresion', 'Progresión de clase', 'Combate'], ['coste', 'Coste de puntuaciones', 'Capacidades'], ['experiencia', 'Experiencia por nivel', 'Capacidades'], ['dinero', 'Dinero inicial', 'Equipo'],
  ] },
  eventos: { nombre: 'Eventos', detalle: EVENTO, usa: 'Elección «Raza», regla «Ajuste racial»', loUsan: 'Paso «Identidad»', registros: [
    ['elegir-raza', 'Elegir raza', 'Identidad'], ['elegir-clase', 'Elegir clase', 'Identidad'], ['conceder-px', 'Conceder experiencia', 'Capacidades'], ['adquirir-nivel', 'Adquirir nivel', 'Capacidades'], ['confirmar', 'Confirmar ficha', 'Identidad'],
  ] },
  reglas: { nombre: 'Reglas', detalle: REGLA, usa: 'Características «Región natal», «Constitución» y «Trepar»', loUsan: 'Evento «Seleccionar dote», lista «Dotes»', registros: [
    ['montanes', 'Conceder Montañés', 'Capacidades'], ['ajuste-racial', 'Ajuste racial', 'Identidad'], ['beneficios', 'Beneficios de nivel', 'Combate'], ['cupo', 'Cupo de dotes', 'Capacidades'], ['dinero', 'Gasto de equipo', 'Equipo'], ['pergaminos', 'Coste de pergaminos', 'Equipo'],
  ] },
};

const sinAcentos = (t) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

const catalogo = (clave) => (app) => {
  const { registros, detalle, usa, loUsan } = CATALOGOS[clave];
  const [idCompleto, nombreCompleto] = registros[0];
  const elegido = registros.find(([id]) => id === app.elegido[clave]) ?? registros[0];
  const [id, nombre, area] = elegido;
  const { Área: filtroArea = 'Todas', Estado: filtroEstado = 'Todos' } = app.filtros;
  // Todos los registros de ejemplo están activos.
  const visibles = filtroEstado === 'Desactivados' ? [] : registros.filter(([i, n, a]) => (filtroArea === 'Todas' || a === filtroArea) && sinAcentos(`${i} ${n}`).includes(sinAcentos(app.busqueda.trim())));

  return html`<div class="maestro">
    <aside aria-label="Registros">
      ${marcas(['007', '009'])}
      <md-outlined-text-field type="search" label="Buscar por nombre o ID" .value=${app.busqueda} @input=${app.buscar}>${icono('search', 'leading-icon')}</md-outlined-text-field>
      <div class="campos filtros" @change=${app.filtrar}>
        ${selector('Área', ['Todas', 'Identidad', 'Capacidades', 'Combate', 'Equipo'])}
        ${selector('Estado', ['Todos', 'Activos', 'Desactivados'])}
      </div>
      <md-list aria-label="Registros del catálogo">
        ${visibles.map(([i, n, a]) => html`<md-list-item type="button" class=${i === id ? 'elegido' : ''} data-elegir="${clave}:${i}">
          <div slot="headline">${n}</div><div slot="supporting-text">${a} · ${i}</div>
        </md-list-item>`)}
      </md-list>
      ${visibles.length ? nothing : html`<p>Ningún registro coincide. Cambia la búsqueda o los filtros.</p>`}
      ${tonal('Crear registro', { dialogo: 'nuevo-registro', ico: 'add' })}
    </aside>
    <div class="detalle">
      <div class="titular">
        <h2 class="md-typescale-headline-medium">${nombre}</h2>
        <div class="acciones" style="margin: 0">${plano('Duplicar')}${plano('Desactivar')}${id === 'raza' ? plano('Eliminar', { dialogo: 'impacto' }) : plano('Eliminar')}${principal('Guardar')}</div>
      </div>
      ${panel('Identidad', ['007', '008'], campos(campo('Nombre', nombre), campo('ID de registro', id, { bloqueado: true }), selector('Área', [area, 'Otra área']), selector('Estado', ['Activo', 'Desactivado'])))}
      ${id === idCompleto
        ? html`${paneles(...detalle())}
            ${panel('Relaciones', ['010', '011'], datos(['Utiliza', usa], ['Lo utilizan', loUsan]), { acciones: contorno('Revisar el impacto de un cambio', { dialogo: 'impacto' }) })}`
        : mensaje('info', 'Este registro solo muestra su identidad', `En el prototipo, el ejemplo completo de este catálogo es «${nombreCompleto}».`, plano('Abrir ejemplo', { elegir: `${clave}:${idCompleto}` }))}
    </div>
  </div>`;
};

export default {
  id: 'catalogos',
  nombre: 'Catálogos',
  icono: 'category',
  descripcion: 'Los seis catálogos reúnen las piezas del sistema. Se reutilizan al crear, avanzar y actualizar una ficha.',
  pestanas: Object.entries(CATALOGOS).map(([id, { nombre }]) => ({ id, nombre, contenido: catalogo(id) })),
};
