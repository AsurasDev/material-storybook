import { html } from 'lit';
import { campo, campos, contorno, datos, estado, panel, paneles, plano, selector, tabla, tonal } from '../ui.js';

const ambientacion = () => paneles(
  panel('Cordillera', ['091'], html`
    ${campos(campo('Nombre', 'Cordillera'), campo('ID de ambientación', 'cordillera', { bloqueado: true }), selector('Estado', ['En edición', 'Disponible', 'Archivada']), campo('Época de referencia', 'Año 412'), campo('Descripción', 'Valles aislados unidos por pasos de montaña.', { filas: 2 }))}
  `, { apoyo: 'No depende de ningún sistema.', acciones: html`${tonal('Guardar')}${plano('Duplicar')}${plano('Archivar')}` }),
  panel('Categorías', ['092'], tabla('Categorías del mundo', ['Categoría', 'Elementos', 'Relaciones admitidas'], [
    ['Regiones', '6', 'Pertenece a, venera a'], ['Culturas', '4', 'Habita en'], ['Deidades', '5', 'Se le atribuye'], ['Dominios temáticos', '9', 'Atribuido a'],
  ]), { acciones: contorno('Añadir categoría', { ico: 'add' }) }),
  panel('Campos de «Regiones»', ['093'], tabla('Campos', ['Campo', 'Tipo', 'Exigencia'], [
    ['Clima', 'Opción', 'Opcional'], ['Capital', 'Referencia a región', 'Opcional'], ['Fundación', 'Fecha del mundo', 'Condicional'],
  ]), { ancho: true, acciones: contorno('Añadir campo', { ico: 'add' }) }),
);

const elementos = () => paneles(
  panel('Elementos', ['094'], tabla('Elementos del mundo', ['Elemento', 'Categoría', 'ID', 'Fuente'], [
    ['Sierra Norte', 'Regiones', 'region.sierra-norte', 'Ensayo'], ['Valle Hondo', 'Regiones', 'region.valle-hondo', 'Ensayo'], ['Gentes del paso', 'Culturas', 'cultura.paso', 'Ensayo'], ['La Vigía', 'Deidades', 'deidad.vigia', 'Ensayo'],
  ]), { ancho: true, apoyo: 'Un elemento del mundo no concede nada por sí solo.', acciones: contorno('Añadir elemento', { ico: 'add' }) }),
  panel('Relaciones de Sierra Norte', ['095'], tabla('Relaciones', ['Relación', 'Con', 'Vigencia'], [
    ['Venera a', 'La Vigía', 'Desde el año 300'], ['Habitada por', 'Gentes del paso', 'Siempre'], ['Limita con', 'Valle Hondo', 'Siempre'],
  ]), { acciones: contorno('Añadir relación', { ico: 'add' }) }),
  panel('Editar relación', ['095'], campos(selector('Tipo', ['Venera a', 'Habitada por', 'Limita con']), selector('Sentido', ['Dirigida', 'Simétrica']), campo('Cantidad máxima', 'Sin límite'), campo('Vigencia', 'Desde el año 300'))),
);

const jerarquias = () => paneles(
  panel('Jerarquía geográfica', ['096'], html`<ul class="arbol">
    <li><span>Cordillera</span><ul>
      <li><span>Sierra Norte ${estado('Hereda disponibilidad', 'info')}</span><ul><li><span>Paso Alto</span></li><li><span>Molino Viejo</span></li></ul></li>
      <li><span>Valle Hondo</span><ul><li><span>Puerto del Lago</span></li></ul></li>
    </ul></li>
  </ul>`),
  panel('Reglas de la jerarquía', ['096'], html`
    ${campos(selector('Estructura', ['Un solo superior', 'Varios superiores']), selector('La disponibilidad', ['Se hereda', 'No se hereda']))}
    ${datos(['Otras jerarquías', 'Cultural y organizativa'], ['Al mover Paso Alto', 'Sus relaciones culturales se conservan'])}
  `),
);

const disponibilidad = () => paneles(
  panel('Disponibilidad: Culto de la Vigía', ['097'], campos(
    selector('Alcance predeterminado', ['Solo donde se indique', 'Todo el mundo']), campo('Lugares incluidos', 'Sierra Norte'), campo('Excepciones', 'Molino Viejo'), campo('Desde', 'Año 300'), campo('Hasta', 'Sin fin'), campo('Justificación', 'El molino pertenece a otra orden.'),
  ), { acciones: tonal('Guardar') }),
  panel('Consulta por lugar y época', ['097'], tabla('Consulta', ['Lugar', 'Año', 'Resultado'], [
    ['Paso Alto', '412', estado('Disponible', 'bien')], ['Molino Viejo', '412', estado('Excluido por excepción')], ['Paso Alto', '250', estado('Anterior al año 300')], ['Valle Hondo', '412', estado('Fuera de alcance')],
  ])),
);

export default {
  id: 'mundo',
  nombre: 'Ambientación',
  icono: 'public',
  descripcion: 'Describe los lugares, culturas y deidades del mundo sin atarlos a un reglamento.',
  pestanas: [
    { id: 'ambientacion', nombre: 'Ambientación', contenido: ambientacion },
    { id: 'elementos', nombre: 'Elementos', contenido: elementos },
    { id: 'jerarquias', nombre: 'Jerarquías', contenido: jerarquias },
    { id: 'disponibilidad', nombre: 'Disponibilidad', contenido: disponibilidad },
  ],
};
