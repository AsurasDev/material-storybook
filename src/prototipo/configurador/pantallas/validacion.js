import { html } from 'lit';
import { campo, campos, chips, contorno, datos, estado, mensaje, panel, paneles, plano, selector, tabla, tonal } from '../ui.js';

const informe = () => paneles(
  panel('Errores bloqueantes', ['046'], html`
    ${mensaje('error', 'Falta el método de ascenso', 'Parámetro de campaña obligatorio sin valor ni origen.', plano('Corregir', { ir: 'progresion/vias' }))}
    ${mensaje('error', 'Referencia inexistente', 'La regla «Coste de pergaminos» usa la tabla «Precios de pergaminos», que no existe.', plano('Corregir', { ir: 'catalogos/reglas' }))}
  `, { ancho: true, apoyo: 'Impiden habilitar la versión.' }),
  panel('Advertencias', ['046'], html`
    ${mensaje('aviso', 'Respuesta sin destino', 'La elección «Apodo» no guarda su valor.', plano('Revisar', { ir: 'catalogos/elecciones' }))}
    ${mensaje('aviso', 'Dos características sin uso', 'Ningún registro consulta «Altura» ni «Peso».', plano('Revisar', { ir: 'catalogos/caracteristicas' }))}
    ${mensaje('aviso', 'Borrador sin activar', '«Oficios de la costa» no forma parte de la combinación.', plano('Revisar', { ir: 'campana' }))}
  `, { ancho: true }),
  panel('Ciclos y recorridos', ['047'], html`
    ${datos(['Ciclos de cálculo', 'Ninguno'], ['Eventos sin fin', 'Ninguno'], ['Pasos sin salida', 'Ninguno'], ['Límite de seguridad', '500 activaciones por simulación'])}
  `),
  panel('Combinación activa', ['120'], tabla('Validación de la combinación', ['Comprobación', 'Resultado'], [
    ['Sistema base', estado('2 errores', 'error')], ['Con Dotes de viaje', estado('Correcta', 'bien')], ['Con Cordillera · dnd-3.5', estado('Correcta', 'bien')], ['Al retirar cada componente', estado('Correcta', 'bien')],
  ]), { apoyo: 'Los errores del sistema base se cuentan una sola vez.' }),
);

const prueba = () => paneles(
  panel('Definición que se prueba', ['048'], html`
    ${campos(selector('Tipo', ['Regla', 'Fórmula', 'Tabla', 'Elección', 'Evento']), selector('Registro', ['Conceder Montañés', 'Ajuste racial']), campo('Región natal', 'Sierra Norte'), campo('Constitución', 11, { tipo: 'number' }), campo('Cupo de dotes', 1, { tipo: 'number' }), campo('Trepar', 5, { tipo: 'number' }))}
  `, { acciones: tonal('Ejecutar prueba') }),
  panel('Resultado de ejemplo', ['048'], html`
    ${mensaje('error', 'No se concede la dote', 'Constitución es 11 y la regla exige 12 o más.')}
    ${tabla('Condiciones evaluadas', ['Condición', 'Entrada', 'Resultado'], [['Región natal es Sierra Norte', 'Sierra Norte', estado('Se cumple', 'bien')], ['Constitución 12 o más', '11', estado('No se cumple', 'error')], ['Queda un cupo', '1', estado('Se cumple', 'bien')]])}
    <p>Trepar sigue en 5 y el cupo no se gasta.</p>
  `),
);

const casos = () => paneles(
  panel('Casos guardados', ['051'], html`
    ${chips('Filtrar casos', ['Se cumplen', 'Cambiaron', 'Sin ejecutar'], ['Se cumplen', 'Cambiaron'])}
    ${tabla('Casos de prueba', ['Caso', 'Esperado', 'Obtenido', 'Resultado'], [
      ['Montañés con Constitución 12', 'Trepar 7', 'Trepar 7', estado('Se cumple', 'bien')], ['Confirmar dos veces', 'Trepar 7', 'Trepar 7', estado('Se cumple', 'bien')], ['Nacer en Valle Hondo', 'No elegible', 'No elegible', estado('Se cumple', 'bien')], ['Comprar un pergamino de nivel 1', '25 po', 'Sin resultado', estado('Cambió', 'error')],
    ])}
  `, { ancho: true, acciones: html`${tonal('Ejecutar todos')}${contorno('Guardar caso nuevo', { ico: 'add' })}` }),
  panel('Comprar un pergamino de nivel 1', ['051'], html`
    ${datos(['Entradas', 'Nivel de conjuro 1, nivel de lanzador 1'], ['Esperado', '25 po'], ['Obtenido', 'Sin resultado'], ['Causa', 'La regla «Coste de pergaminos» no encuentra la tabla «Precios de pergaminos»'])}
  `, { ancho: true }),
);

export default {
  id: 'validacion',
  nombre: 'Validación y pruebas',
  icono: 'rule',
  descripcion: 'Localiza lo que falta y comprueba que cada pieza da el resultado previsto.',
  pestanas: [
    { id: 'informe', nombre: 'Informe', contenido: informe },
    { id: 'prueba', nombre: 'Prueba individual', contenido: prueba },
    { id: 'casos', nombre: 'Casos de prueba', contenido: casos },
  ],
};
