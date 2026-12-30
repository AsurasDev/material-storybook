import { html } from 'lit';
import { campo, campos, casilla, contorno, datos, estado, mensaje, panel, paneles, plano, radios, selector, tabla, tonal } from '../ui.js';

const combinacion = () => paneles(
  panel('Los pasos altos', ['104'], html`
    ${campos(selector('Sistema', ['Fantasía d20 1.4', 'Fantasía 5.2.1', 'Rol básico']), selector('Perfil', ['dnd-3.5', 'dnd-3.5 · inicio avanzado']), selector('Ambientación', ['Cordillera, revisión 1', 'Ninguna']), campo('Contexto inicial', 'Paso Alto, año 412'))}
    ${radios('Uso del mundo', [['Con adaptación', 'El mundo influye en las opciones'], ['Solo descriptivo', 'Aporta lugares y culturas, sin reglas'], ['Sin mundo', 'Usa solo el sistema']])}
  `, { acciones: tonal('Guardar combinación') }),
  panel('Componentes activos', ['104'], html`<div>
    ${casilla('Cordillera · dnd-3.5 1.0', true)}${casilla('Dotes de viaje 1.1', true)}${casilla('Oficios de la costa 0.3')}
  </div>`),
  panel('Compatibilidad', ['106'], html`
    ${mensaje('error', 'Falta el método de ascenso', 'Impide habilitar la campaña.', plano('Elegir método', { ir: 'progresion/vias' }))}
    ${mensaje('aviso', 'Oficios de la costa es un borrador', 'Puedes continuar sin activarlo.')}
    ${mensaje('info', 'Gentes del paso no tiene equivalencia', 'Se mostrará solo como descripción.')}
  `, { ancho: true }),
);

const restricciones = () => paneles(
  panel('Restricciones de la mesa', ['105'], tabla('Restricciones', ['Destino', 'Política', 'Vigencia', 'Mensaje'], [
    ['Raza «Semiorco»', 'Excluida', 'Toda la campaña', 'No habitan la cordillera.'], ['Clases con magia arcana', 'Con autorización', 'Creación', 'Habla con la dirección.'], ['Fuentes', 'Solo SRD 3.5', 'Toda la campaña', 'Sin mensaje'],
  ]), { ancho: true, apoyo: 'Estas decisiones no afectan al sistema ni a otras campañas.', acciones: contorno('Añadir restricción', { ico: 'add' }) }),
);

const opciones = () => paneles(
  panel('¿Por qué no puedo elegir una opción?', ['103'], tabla('Estado de cada opción', ['Opción', 'Existe y está disponible', 'Habilitada', 'Elegible', 'Elegida', 'Efecto activo'], [
    ['Montañés', estado('Sí', 'bien'), estado('Sí', 'bien'), estado('Sí', 'bien'), estado('Sin confirmar', 'aviso'), estado('No')],
    ['Ataque poderoso', estado('Sí', 'bien'), estado('Sí', 'bien'), estado('Sí', 'bien'), estado('Sin confirmar', 'aviso'), estado('No')],
    ['Hendedura', estado('Sí', 'bien'), estado('Sí', 'bien'), estado('Pendiente', 'aviso'), estado('No'), estado('No')],
    ['Semiorco', estado('Sí', 'bien'), estado('No', 'error'), 'No se evalúa', estado('No'), estado('No')],
  ]), { ancho: true, apoyo: 'Cada columna se comprueba por separado.' }),
  panel('Montañés', ['103'], datos(
    ['Disponible', 'Paso Alto pertenece a Sierra Norte'], ['Habilitada', 'La campaña usa Cordillera · dnd-3.5'], ['Elegible', 'Constitución 16 y región natal correcta'], ['Efecto', 'Se activará al confirmar la ficha'],
  )),
  panel('Hendedura', ['103'], datos(['Requisito', 'Ataque poderoso'], ['Situación', 'La dote está elegida, pero sin confirmar'], ['Cupo', 'No quedan dotes por elegir'])),
);

const comparacion = () => paneles(
  panel('Sierra Norte en tres sistemas', ['108'], tabla('Comparación', ['Resultado', 'Fantasía d20', 'Fantasía 5.2.1', 'Rol básico'], [
    ['Ofrece', 'Dote «Montañés»', 'Trasfondo «Soldado»', 'Profesión «Cazador»'], ['Requisitos', 'Región natal, Constitución 12 y un cupo', 'Región actual', 'Región actual'], ['Valor', '+2 a Trepar', 'Los del trasfondo', 'Los de la profesión'], ['Se concede sola', 'No', 'No', 'No'],
  ]), { ancho: true, apoyo: 'Elemento común: region.sierra-norte, revisión 1. La comparación no convierte personajes.', acciones: contorno('Ejecutar comparación') }),
);

export default {
  id: 'campana',
  nombre: 'Campaña',
  icono: 'groups',
  descripcion: 'Combina sistema, mundo y componentes, y limita lo que puede usarse en la mesa.',
  pestanas: [
    { id: 'combinacion', nombre: 'Combinación', contenido: combinacion },
    { id: 'restricciones', nombre: 'Restricciones', contenido: restricciones },
    { id: 'opciones', nombre: 'Estado de las opciones', contenido: opciones },
    { id: 'comparacion', nombre: 'Comparar sistemas', contenido: comparacion },
  ],
};
