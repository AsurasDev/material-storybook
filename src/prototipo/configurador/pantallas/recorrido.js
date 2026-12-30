import { html } from 'lit';
import { campo, campos, casilla, contorno, datos, estado, interruptor, mensaje, panel, paneles, plano, secuencia, selector, tabla, tonal } from '../ui.js';

const pasos = () => paneles(
  panel('Pasos de la creación', ['040'], secuencia(
    ['Procedencia', 'Región natal · solo con una ambientación', estado('Condicional', 'info')],
    ['Identidad', 'Raza y clase', estado('Obligatorio')],
    ['Características', 'Reparto de 25 puntos', estado('Obligatorio')],
    ['Habilidades', 'Rangos según la clase y la Inteligencia', estado('Obligatorio')],
    ['Dotes', 'Cupo según el nivel y la clase', estado('Obligatorio')],
    ['Conjuros', 'Solo clases con magia', estado('Condicional', 'info')],
    ['Equipo', 'Compra con el dinero inicial', estado('Obligatorio')],
    ['Revisión', 'Comprobar y confirmar', estado('Obligatorio')],
  ), { acciones: contorno('Añadir paso', { ico: 'add' }) }),
  panel('Editar paso: Dotes', ['040'], html`
    ${campos(campo('Nombre del paso', 'Dotes'), campo('Posición', 5, { tipo: 'number' }), selector('Fase', ['Creación', 'Preparación de campaña', 'Progresión', 'Actualización']), selector('Participa', ['Jugador', 'Grupo', 'Dirección']))}
    ${datos(['Elecciones', 'Dotes iniciales'], ['Eventos', 'Seleccionar dote'], ['Datos visibles', 'Cupo, requisitos y características'])}
  `, { acciones: tonal('Guardar') }),
  panel('Ruta del paso: Conjuros', ['041'], html`
    ${campo('Se habilita si', 'La clase lanza conjuros')}
    ${campos(selector('Al omitirlo, ir a', ['Equipo', 'Revisión']), selector('Está completo cuando', ['Se usan todos los cupos', 'El jugador lo confirma']), selector('Al completarlo, ir a', ['Equipo', 'Revisión']), campo('Máximo de repeticiones', 1, { tipo: 'number' }))}
    ${campo('Condición de salida de la repetición', 'No quedan cupos por asignar')}
  `, { ancho: true }),
);

const tiradas = () => paneles(
  panel('Tirada: característica', ['043'], html`
    ${campos(campo('Cantidad de dados', 4, { tipo: 'number' }), selector('Tipo de dado', ['d6', 'd4', 'd8', 'd10', 'd20', 'd100']), selector('Selección', ['Conservar los 3 mayores', 'Conservar todos']), campo('Repeticiones permitidas', 0, { tipo: 'number' }))}
    ${interruptor('Identificar cada dado', true, 'Distingue 6, 4, 2 de 5, 4, 3')}
  `),
  panel('Intentos guardados', ['043'], tabla('Intentos', ['Intento', 'Dados', 'Resultado', 'Destino'], [
    ['tirada-01', '6, 4, 2 y 1', '12', 'Sin asignar'], ['tirada-02', '5, 4, 3 y 3', '12', 'Sin asignar'], ['tirada-03', '6, 5, 5 y 2', '16', 'Sin asignar'],
  ]), { apoyo: 'Al retomar la ficha se recuperan los resultados. No se vuelve a tirar.' }),
);

const correcciones = () => paneles(
  panel('Al cambiar una decisión anterior', ['042'], tabla('Tratamiento de respuestas', ['Si cambia', 'Se recalcula', 'Se retira', 'Requiere revisión'], [
    ['Raza', 'Características, velocidad', 'Ajustes raciales', 'Dotes e idiomas'],
    ['Clase', 'Ataque, salvaciones, PG', 'Competencias de clase', 'Habilidades y dotes'],
    ['Inteligencia', 'Puntos de habilidad', 'Nada', 'Habilidades, si sobran rangos'],
  ]), { ancho: true, apoyo: 'Las respuestas independientes siempre se conservan.' }),
  panel('Aviso al jugador', ['042'], html`
    ${campos(selector('Alcance de la revisión', ['Solo dependencias directas', 'Toda la cadena'], 1), selector('Respuestas inválidas', ['Marcar para revisar', 'Borrar']))}
  `, { ancho: true, acciones: contorno('Ver cómo se muestra', { dialogo: 'correccion' }) }),
);

const ficha = () => paneles(
  panel('Datos de la ficha', ['044'], tabla('Datos de la ficha inicial', ['Dato', 'Conservación', 'Sección', 'Visible para'], [
    ['Raza', 'Se guarda', 'Identidad', 'Jugador y dirección'], ['Constitución base', 'Se guarda', 'Características', 'Jugador y dirección'], ['Constitución efectiva', 'Se reconstruye', 'Características', 'Jugador y dirección'], ['Puntos de golpe máximos', 'Se reconstruye', 'Combate', 'Jugador y dirección'], ['Tiradas', 'Se guardan', 'Historial', 'Dirección'],
  ]), { ancho: true, acciones: contorno('Añadir dato', { ico: 'add' }) }),
  panel('Presentación: Puntos de golpe', ['044'], campos(campo('Etiqueta', 'Puntos de golpe'), selector('Sección', ['Combate', 'Identidad', 'Características']), campo('Unidad', 'PG'), selector('Visible', ['Siempre', 'Solo si hay valor'])), { ancho: true }),
);

const cierre = () => paneles(
  panel('Comprobaciones finales', ['045'], secuencia(
    ['Pasos obligatorios completos', 'Impide confirmar'], ['Reparto con saldo cero', 'Impide confirmar'], ['Requisitos de dotes', 'Impide confirmar'], ['Dinero sin gastar', 'Solo advierte'],
  )),
  panel('Ficha confirmada', ['045'], html`
    ${campos(selector('Evento de confirmación', ['Confirmar ficha']), selector('Resultado', ['Ficha confirmada', 'Pendiente de la dirección']))}
    ${campo('Mensaje de confirmación', 'La ficha está lista para jugar.')}
    ${mensaje('info', 'Se aplica una sola vez', 'Confirmar de nuevo devuelve la misma ficha sin repetir la dotación.')}
  `, { acciones: plano('Probar el recorrido', { ir: 'simulador' }) }),
);

export default {
  id: 'recorrido',
  nombre: 'Recorrido de creación',
  icono: 'route',
  descripcion: 'Ordena los pasos que seguirá el jugador y decide qué guarda su ficha.',
  pestanas: [
    { id: 'pasos', nombre: 'Pasos', contenido: pasos },
    { id: 'tiradas', nombre: 'Tiradas', contenido: tiradas },
    { id: 'correcciones', nombre: 'Correcciones', contenido: correcciones },
    { id: 'ficha', nombre: 'Ficha inicial', contenido: ficha },
    { id: 'cierre', nombre: 'Cierre', contenido: cierre },
  ],
};
