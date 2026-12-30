import { html } from 'lit';
import { campos, contorno, estado, panel, paneles, plano, principal, selector, tabla, tonal, campo } from '../ui.js';

export default {
  id: 'versiones',
  nombre: 'Versiones',
  icono: 'history',
  descripcion: 'Guarda borradores, compara revisiones y habilita una versión cuando esté lista.',
  contenido: () => paneles(
    panel('Borrador 1.4', ['052'], html`
      ${campos(campo('Nombre de trabajo', 'Dotes regionales'), campo('Parte de', '1.3', { bloqueado: true }), campo('Notas pendientes', 'Revisar el requisito de región natal.', { filas: 2 }))}
    `, { acciones: tonal('Guardar borrador') }),
    panel('Habilitar', ['053'], html`
      ${tabla('Requisitos para habilitar', ['Requisito', 'Situación'], [['Errores bloqueantes', estado('2 por corregir', 'error')], ['Advertencias', estado('3 visibles', 'aviso')], ['Datos que aporta la campaña', estado('Identificados', 'bien')]])}
    `, { acciones: html`${principal('Habilitar versión', { dialogo: 'habilitar' })}${plano('Ver el informe', { ir: 'validacion' })}` }),
    panel('Historial', ['053', '054'], tabla('Versiones', ['Versión', 'Estado', 'Fecha', 'Nota'], [
      ['1.4', estado('Borrador', 'aviso'), 'Hoy', 'Dotes regionales'], ['1.3', estado('Habilitada', 'bien'), '12 de diciembre', 'Coste por puntos'], ['1.2', estado('Anterior'), '30 de noviembre', 'Tabla de salvaciones corregida'],
    ]), { ancho: true, acciones: contorno('Crear revisión desde 1.3') }),
    panel('Comparar 1.3 con 1.4', ['054'], html`
      ${campos(selector('Versión de origen', ['1.3', '1.2']), selector('Comparar con', ['1.4', '1.3']), selector('Mostrar', ['Todos los cambios', 'Solo altas', 'Solo bajas']))}
      ${tabla('Diferencias', ['Registro', 'Catálogo', 'Cambio', 'Detalle'], [
        ['Cupo de dotes', 'Reglas', estado('Modificado', 'aviso'), 'Distingue la fuente del cupo'], ['Precios de pergaminos', 'Tablas', estado('Eliminado', 'error'), 'Todavía la usa «Coste de pergaminos»'], ['Apodo', 'Elecciones', estado('Añadido', 'bien'), 'Texto opcional'],
      ])}
    `, { ancho: true }),
  ),
};
