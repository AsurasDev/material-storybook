import { html } from 'lit';
import { contorno, datos, estado, panel, plano, principal, tabla, tonal, trio } from '../ui.js';

export default {
  id: 'inicio',
  nombre: 'Sistemas',
  icono: 'home',
  descripcion: 'Abre un sistema para configurar cómo se crea una ficha y cómo cambia después.',
  contenido: () => trio(
    panel('Fantasía d20', ['001', '052'], datos(
      ['ID', 'dnd-3.5'],
      ['Estado', estado('Borrador 1.4', 'aviso')],
      ['Pendiente', '2 errores y 3 advertencias'],
      ['Progresión', 'Niveles por PX o hitos'],
    ), { apoyo: 'Razas, clases y dotes del SRD 3.5.', acciones: html`${principal('Continuar borrador', { ir: 'sistema' })}${plano('Ver versiones', { ir: 'versiones' })}` }),
    panel('Fantasía 5.2.1', ['001'], datos(
      ['ID', 'srd-5.2.1'],
      ['Estado', estado('Habilitada 1.0', 'bien')],
      ['Pendiente', 'Nada'],
      ['Progresión', 'Niveles por PX o hitos'],
    ), { apoyo: 'Trasfondos, especies y clases del SRD 5.2.1.', acciones: tonal('Abrir') }),
    panel('Rol básico', ['001'], datos(
      ['ID', 'brp-1.0.2'],
      ['Estado', estado('Habilitada 1.0', 'bien')],
      ['Pendiente', 'Nada'],
      ['Progresión', 'Habilidades por uso, sin niveles'],
    ), { apoyo: 'Habilidades porcentuales del BRP SRD 1.0.2.', acciones: tonal('Abrir') }),
    panel('Borradores guardados', ['052'], tabla('Borradores', ['Nombre de trabajo', 'Sistema', 'Parte de', 'Notas pendientes', 'Guardado'], [
      ['Dotes regionales', 'Fantasía d20', '1.3', 'Revisar el requisito de región natal', 'Hoy, 10:42'],
      ['Inicio avanzado', 'Fantasía d20', '1.3', 'Falta el presupuesto de equipo', 'Ayer, 18:05'],
      ['Oficios de la costa', 'Rol básico', '1.0', 'Sin notas', '21 de diciembre'],
    ]), { ancho: true, apoyo: 'Un borrador puede guardarse incompleto. Los jugadores no lo ven.' }),
    panel('Crear un sistema', ['001'], html`<p>Empieza sin registros o duplica un sistema para adaptarlo.</p>`, {
      ancho: true, acciones: html`${principal('Crear sistema', { dialogo: 'nuevo-sistema', ico: 'add' })}${contorno('Duplicar uno existente')}`,
    }),
  ),
};
