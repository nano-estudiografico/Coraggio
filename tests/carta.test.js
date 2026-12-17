import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { formatoPrecio, cartaAHtml } from '../js/carta-html.js';

const leer = (ruta) => fs.readFileSync(new URL(`../${ruta}`, import.meta.url), 'utf8');
const carta = JSON.parse(leer('data/carta.json'));
const grupo = (id) => carta.secciones.flatMap((s) => s.grupos).find((g) => g.id === id);

test('conteo de items por grupo igual a la hoja', () => {
  const esperado = { calientes: 7, frias: 7, combos: 4, dulce: 5, salado: 5, spritz: 8, birras: 6, 'sin-alcohol': 5, picar: 7, 'sodas-botanicas': 6, 'spritz-de-autor': 3, 'cocteles-con-vino': 3 };
  for (const [id, n] of Object.entries(esperado)) assert.equal(grupo(id).items.length, n, id);
});

test('precios de control', () => {
  const p = (g, n) => grupo(g).items.find((i) => i.nombre === n).precio;
  assert.equal(p('calientes', 'Tinto'), 2);
  assert.equal(p('frias', 'Granizado de café'), 12.9);
  assert.equal(p('combos', 'Combo Dolce'), 18.9);
  assert.equal(p('salado', 'Pastel Il Rustico'), 10.9);
  assert.equal(p('spritz', 'Aperol Spritz'), 28);
  assert.equal(p('birras', 'Peroni Nastro Azzurro'), 15);
  assert.equal(p('sin-alcohol', 'Sanpellegrino Zero'), 13.9);
  assert.equal(p('picar', 'Tabla madurados-quesos'), 75);
  assert.equal(p('sodas-botanicas', 'Costa dorada'), 16);
  assert.equal(p('spritz-de-autor', 'Hugo spritz'), 28);
  assert.equal(p('cocteles-con-vino', 'Tinto de verano'), 22);
});

test('formatoPrecio', () => {
  assert.equal(formatoPrecio(2), '$2k');
  assert.equal(formatoPrecio(4.9), '$4.9k');
  assert.equal(formatoPrecio(28), '$28k');
});

test('cartaAHtml escapa y estructura', () => {
  const html = cartaAHtml({ secciones: [{ id: 'x', titulo: 'X', grupos: [{ id: 'g', titulo: 'G', items: [{ nombre: 'A & B', precio: 4.9 }] }] }], promos: [] });
  assert.match(html, /<section id="x"/);
  assert.match(html, /A &amp; B/);
  assert.match(html, /<span class="carta__precio">\$4\.9k<\/span>/);
});

test('las promos van al final de la sección Aperitivos', () => {
  const sec = (id) => ({ id, titulo: id, grupos: [{ id: `${id}-g`, titulo: 'G', items: [{ nombre: 'A', precio: 1 }] }] });
  const promos = [{ texto: '2 spritz × $50k' }];
  const html = cartaAHtml({ secciones: [sec('aperitivos'), sec('otra')], promos });
  assert.match(html, /<section id="aperitivos"[^]*<\/div><ul class="carta__promos"><li>2 spritz × \$50k<\/li><\/ul><\/section>\n<section id="otra"/);
  assert.match(cartaAHtml({ secciones: [sec('otra')], promos }), /<\/section>\n<ul class="carta__promos">/);
});

test('carta.html y carta-en.html están generadas con los datos actuales', async () => {
  const { traducirEn } = await import('../js/carta-en.js');
  assert.ok(leer('carta.html').includes(cartaAHtml(carta)));
  assert.ok(leer('carta-en.html').includes(cartaAHtml(carta, traducirEn)));
});

test('cada botón del índice lleva a una sección o grupo de la carta', () => {
  for (const pagina of ['carta.html', 'carta-en.html']) {
    const html = leer(pagina);
    const indice = html.match(/<nav class="carta__indice"[^]*?<\/nav>/)[0];
    for (const [, id] of indice.matchAll(/href="#([^"]+)"/g)) assert.match(html, new RegExp(`id="${id}"`), `${pagina} #${id}`);
  }
});

test('la carta en inglés tiene traducidos todos los títulos y detalles actuales', async () => {
  const { traducirEn } = await import('../js/carta-en.js');
  const textos = carta.secciones.flatMap((s) => [s.titulo, ...s.grupos.flatMap((g) => [g.titulo, ...g.items.map((i) => i.detalle).filter(Boolean)])]);
  for (const t of textos) if (!['Combos', 'Botanici', 'x10', 'Sauvignon Blanc'].includes(t)) assert.notEqual(traducirEn(t), t, t);
});

test('hojaACarta arma secciones, grupos, ids conocidos y promos', async () => {
  const { hojaACarta } = await import('../js/carta-hoja.js');
  const csv = 'Sección,Grupo,Nombre,Precio,Detalle\n' +
    'Café,Combos,Combo Due,"12,9","Latte, o café"\n' +
    'Café,Postres nuevos,Brownie,$7.5k,\n' +
    'Café,Combos,Sin precio,,\n' +
    'Promos,,2 spritz × $50k,,\n';
  const c = hojaACarta(csv);
  assert.equal(c.secciones[0].id, 'cafe');
  assert.deepEqual(c.secciones[0].grupos.map((g) => g.id), ['combos', 'postres-nuevos']);
  assert.deepEqual(c.secciones[0].grupos[0].items, [{ nombre: 'Combo Due', precio: 12.9, detalle: 'Latte, o café' }]);
  assert.equal(c.secciones[0].grupos[1].items[0].precio, 7.5);
  assert.deepEqual(c.promos, [{ texto: '2 spritz × $50k' }]);
});

test('leerPrecio acepta pesos completos', async () => {
  const { leerPrecio } = await import('../js/carta-hoja.js');
  assert.equal(leerPrecio('28000'), 28);
  assert.equal(leerPrecio('4,9'), 4.9);
  assert.equal(leerPrecio(''), null);
});
