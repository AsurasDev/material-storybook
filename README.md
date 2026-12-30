# Material 3 para web · Storybook

Storybook con los componentes estables de [`@material/web`](https://github.com/material-components/material-web), un tema propio y un prototipo de inicio de sesión.

## Uso

Requiere Node 22.12 o posterior.

```bash
npm ci
npm run dev
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Genera el tema y abre Storybook en el puerto 6006 |
| `npm run build` | Genera el tema, busca colores fuera de él y compila en `storybook-static/` |
| `npm run theme` | Genera `src/tema/tema.css` y `src/tema/tema.json` |
| `npm run check` | Comprueba que el tema está al día y que no hay colores fuera de él |

## Tema

Todo se configura en [`theme.config.js`](theme.config.js): semilla, colores extra y tipografías. Después de cambiarlo, ejecuta `npm run theme`. No edites los archivos de `src/tema/`.

- El color se calcula con `SchemeContent`, equivalente a «Color match» en Material Theme Builder.
- Hay seis esquemas: claro y oscuro, cada uno con contraste normal, medio y alto. Se eligen con el atributo `data-theme` (`claro`, `claro-contraste-medio`, `claro-contraste-alto`, `oscuro`…).
- `control` guarda valores exportados de Theme Builder. Si el resultado no coincide, el comando falla. Actualízalos al cambiar la semilla.
- `@material/material-color-utilities` 0.4.0 no se puede importar en Node porque omite extensiones en sus imports. El generador la empaqueta en memoria con esbuild.

Los colores se usan siempre con `var(--md-sys-color-*)`. `npm run check:hex` falla si encuentra un color hex, `rgb()` o `hsl()` fuera del tema.

## Contenido

- **Fundamentos**: color, tipografía y formas.
- **Oficial**: todos los componentes que exporta `@material/web/all.js`.
- **Propio**: barra superior, navegación, snackbar y card. **No son oficiales.**
- **Prototipo**: inicio de sesión con validación. La autenticación es simulada y no se guarda ningún dato. La cuenta de prueba aparece en pantalla.
- **Prototipo · Configurador de rol**: maqueta navegable y no funcional del configurador de creación de personajes. Tiene 12 pantallas con datos de ejemplo. No guarda, no calcula y no valida.

### Configurador de rol

El código está en `src/prototipo/configurador/`: una pantalla por archivo en `pantallas/` y piezas comunes en `ui.js`. El botón de la etiqueta, en la barra superior, muestra qué requerimientos (RF) representa cada sección. La historia **Cobertura** relaciona los 148 requerimientos con sus pantallas. `requerimientos.json` contiene los títulos y campos extraídos del documento de requerimientos.

## Excepciones a Material 3

| Excepción | Motivo |
| --- | --- |
| Color `extra` y sus tres variantes | M3 no define ese rol. Se calcula con `SchemeContent` desde su propio color, sin armonizar con la semilla |
| `title-medium` y `title-small` usan Alumni Sans | En M3 usan la tipografía de texto. Aquí todos los títulos comparten familia |
| `label-*` usa peso 700 en lugar de 500 | Agdasima solo tiene los pesos 400 y 700 |
| Barra superior, navegación, snackbar y card propios | `@material/web` no incluye barra superior ni snackbar. Su navegación y su card están en `labs`, sin garantía de estabilidad |
| Tablas, etiquetas de estado y mensajes del configurador | `@material/web` no los incluye. Usan los colores y formas del tema |
| Las etiquetas de estado usan `tertiary`, `primary`, `error` y `extra` | M3 solo define un rol semántico, `error`. Cada estado lleva también icono y texto |
| La barra superior mediana y grande no se contrae al desplazar | Simplificación: solo cambia el color de fondo |
| Un snackbar con acción no se cierra solo | Da tiempo a usar la acción con teclado o lector de pantalla |

### Avisos conocidos de accesibilidad

El panel de accesibilidad señala estos casos, que vienen de `@material/web`:

- `md-list-item` de tipo botón o enlace lleva `role="listitem"`.
- `md-slider` con `range` usa `aria-label-start` y `aria-label-end`, y un `tabindex` mayor que 0.
- Las etiquetas de los campos deshabilitados tienen poco contraste. WCAG exime a los controles deshabilitados.

La interfaz de Storybook (menús y paneles) está en inglés porque no se puede traducir.

## Publicación

Cada cambio en `main` se publica en GitHub Pages con [`.github/workflows/pages.yml`](.github/workflows/pages.yml).

## Licencias

`@material/web`, `@material/material-color-utilities` y Material Symbols: Apache 2.0. Alumni Sans y Agdasima: SIL Open Font License 1.1.
