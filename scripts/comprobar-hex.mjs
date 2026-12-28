/**
 * Falla si hay colores hex, rgb() o hsl() fuera del tema.
 * Solo pueden contenerlos theme.config.js y los archivos generados en src/tema/.
 */
import { readFile, readdir } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('../', import.meta.url));
const OMITIR = new Set(['node_modules', 'storybook-static', '.git', '.claude', 'theme.config.js', 'src/tema', 'package-lock.json']);
const EXTENSIONES = new Set(['.js', '.mjs', '.ts', '.css', '.html', '.svg', '.json', '.md', '.mdx']);
const COLOR = /(?<![\w&/])#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})(?![\w-])|\b(?:rgb|hsl)a?\(\s*[\d.]/gi;

async function* archivos(carpeta) {
  for (const entrada of await readdir(carpeta, { withFileTypes: true })) {
    const ruta = join(carpeta, entrada.name);
    if (OMITIR.has(relative(raiz, ruta))) continue;
    if (entrada.isDirectory()) yield* archivos(ruta);
    else if (EXTENSIONES.has(extname(entrada.name))) yield ruta;
  }
}

const hallazgos = [];
let revisados = 0;
for await (const ruta of archivos(raiz)) {
  revisados++;
  const lineas = (await readFile(ruta, 'utf8')).split('\n');
  lineas.forEach((linea, i) => {
    for (const [color] of linea.matchAll(COLOR)) hallazgos.push(`  ${relative(raiz, ruta)}:${i + 1}  ${color}`);
  });
}

if (hallazgos.length) {
  console.error(`✗ Hay colores fuera del tema. Usa var(--md-sys-color-*):\n${hallazgos.join('\n')}`);
  process.exit(1);
}
console.log(`✓ Sin colores fuera del tema (${revisados} archivos).`);
