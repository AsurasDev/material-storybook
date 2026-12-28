/**
 * Genera src/tema/tema.css y src/tema/tema.json a partir de theme.config.js.
 * Con --check no escribe: falla si los archivos no están al día.
 */
import { build } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import config from '../theme.config.js';

const raiz = new URL('../', import.meta.url);
const soloComprobar = process.argv.includes('--check');

/**
 * @material/material-color-utilities 0.4.0 importa módulos sin extensión y Node
 * no los resuelve. esbuild sí, así que se empaqueta en memoria y se importa.
 */
async function cargarUtilidades() {
  const { outputFiles } = await build({
    stdin: {
      contents: "export * from '@material/material-color-utilities';",
      resolveDir: fileURLToPath(raiz),
    },
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
    logLevel: 'error',
  });
  const codigo = Buffer.from(outputFiles[0].contents).toString('base64');
  return import(`data:text/javascript;base64,${codigo}`);
}

const { Blend, Hct, SchemeContent, argbFromHex, hexFromArgb } = await cargarUtilidades();

const MODOS = [
  { id: 'claro', oscuro: false },
  { id: 'oscuro', oscuro: true },
];
const CONTRASTES = [
  { sufijo: '', nivel: 0 },
  { sufijo: '-contraste-medio', nivel: 0.5 },
  { sufijo: '-contraste-alto', nivel: 1 },
];

const ACENTOS = ['primary', 'secondary', 'tertiary'];
const ROLES = [
  ...ACENTOS.flatMap((a) => [a, `on-${a}`, `${a}-container`, `on-${a}-container`]),
  'error', 'on-error', 'error-container', 'on-error-container',
  ...ACENTOS.flatMap((a) => [`${a}-fixed`, `${a}-fixed-dim`, `on-${a}-fixed`, `on-${a}-fixed-variant`]),
  'background', 'on-background', 'surface', 'on-surface', 'surface-variant', 'on-surface-variant',
  'surface-dim', 'surface-bright', 'surface-container-lowest', 'surface-container-low',
  'surface-container', 'surface-container-high', 'surface-container-highest', 'surface-tint',
  'outline', 'outline-variant', 'inverse-surface', 'inverse-on-surface', 'inverse-primary',
  'shadow', 'scrim',
];

const camel = (rol) => rol.replace(/-(\w)/g, (_, letra) => letra.toUpperCase());

function leerRol(esquema, rol) {
  const argb = esquema[camel(rol)];
  if (typeof argb !== 'number') throw new Error(`El esquema no tiene el rol «${rol}»`);
  return hexFromArgb(argb);
}

const { semilla, extras } = config.color;
const argbSemilla = argbFromHex(semilla);

function coloresDe(oscuro, nivel) {
  const esquema = new SchemeContent(Hct.fromInt(argbSemilla), oscuro, nivel);
  const colores = Object.fromEntries(ROLES.map((rol) => [rol, leerRol(esquema, rol)]));

  for (const { nombre, valor, armonizar } of extras) {
    const original = argbFromHex(valor);
    const origen = armonizar ? Blend.harmonize(original, argbSemilla) : original;
    const propio = new SchemeContent(Hct.fromInt(origen), oscuro, nivel);
    colores[nombre] = leerRol(propio, 'primary');
    colores[`on-${nombre}`] = leerRol(propio, 'on-primary');
    colores[`${nombre}-container`] = leerRol(propio, 'primary-container');
    colores[`on-${nombre}-container`] = leerRol(propio, 'on-primary-container');
  }
  return colores;
}

const temas = Object.fromEntries(
  MODOS.flatMap(({ id, oscuro }) =>
    CONTRASTES.map(({ sufijo, nivel }) => [id + sufijo, { oscuro, colores: coloresDe(oscuro, nivel) }]),
  ),
);

const errores = Object.entries(config.control)
  .filter(([rol, hex]) => temas.claro.colores[rol] !== hex.toLowerCase())
  .map(([rol, hex]) => `  ${rol}: esperado ${hex}, obtenido ${temas.claro.colores[rol]}`);
if (errores.length) {
  console.error(`✗ El tema no coincide con los valores de control:\n${errores.join('\n')}`);
  process.exit(1);
}

const { titulos, textos } = config.tipografia;
const pila = ({ familia, respaldo }) => `'${familia}', ${respaldo}`;
const TAMANOS = ['large', 'medium', 'small'];

const css = `/* Archivo generado por \`npm run theme\`. No lo edites: cambia theme.config.js. */

:root {
  --md-ref-typeface-brand: ${pila(titulos)};
  --md-ref-typeface-plain: ${pila(textos)};
${TAMANOS.map((t) => `  --md-sys-typescale-title-${t}-font: var(--md-ref-typeface-brand);`).join('\n')}
${TAMANOS.map((t) => `  --md-sys-typescale-label-${t}-weight: ${textos.pesoLabel};`).join('\n')}
}

${Object.entries(temas)
  .map(([id, { oscuro, colores }]) => {
    const selector = id === 'claro' ? `:root,\n[data-theme='${id}']` : `[data-theme='${id}']`;
    const lineas = Object.entries(colores).map(([rol, hex]) => `  --md-sys-color-${rol}: ${hex};`);
    return `${selector} {\n  color-scheme: ${oscuro ? 'dark' : 'light'};\n${lineas.join('\n')}\n}`;
  })
  .join('\n\n')}
`;

const json = `${JSON.stringify(
  { extras: extras.map((e) => e.nombre), temas: Object.fromEntries(Object.entries(temas).map(([id, t]) => [id, t.colores])) },
  null,
  2,
)}\n`;

const salidas = [
  [new URL('src/tema/tema.css', raiz), css],
  [new URL('src/tema/tema.json', raiz), json],
];

if (soloComprobar) {
  for (const [ruta, contenido] of salidas) {
    const actual = await readFile(ruta, 'utf8').catch(() => '');
    if (actual !== contenido) {
      console.error('✗ El tema generado no está al día. Ejecuta `npm run theme`.');
      process.exit(1);
    }
  }
  console.log('✓ Tema al día y valores de control correctos.');
} else {
  await mkdir(new URL('src/tema/', raiz), { recursive: true });
  await Promise.all(salidas.map(([ruta, contenido]) => writeFile(ruta, contenido)));
  console.log(`✓ Tema generado: ${Object.keys(temas).length} esquemas, valores de control correctos.`);
}
