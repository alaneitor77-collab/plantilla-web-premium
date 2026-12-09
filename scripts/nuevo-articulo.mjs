#!/usr/bin/env node
// Crea un artículo nuevo listo para escribir:  npm run nuevo-articulo -- "Título del artículo"
import { writeFileSync, existsSync } from 'node:fs';

const title = process.argv.slice(2).join(' ').trim();
if (!title) {
  console.error('Uso: npm run nuevo-articulo -- "Título del artículo"');
  process.exit(1);
}
const slug = title
  .toLowerCase()
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/ñ/g, 'n')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')
  .split('-').slice(0, 8).join('-');
const file = `src/content/blog/${slug}.md`;
if (existsSync(file)) { console.error(`Ya existe ${file}`); process.exit(1); }
const today = new Date().toISOString().slice(0, 10);

writeFileSync(file, `---
title: "${title.replace(/"/g, '\\"')}"
description: "Escribe aquí la meta descripción: 120–160 caracteres, con la búsqueda principal y un motivo para hacer clic."
pubDate: ${today}
keyword: "búsqueda principal"
category: "General"
tags: []
# cover: ../../assets/blog/${slug}.jpg
# coverAlt: "Qué se ve en la imagen"
draft: true
# faqs:
#   - q: "Pregunta que hace la gente"
#     a: "Respuesta directa en 2–4 frases."
---

Primer párrafo: responde a la pregunta del título en 2–3 frases. Quien busca debe saber al instante que está en el sitio correcto.

## Primer apartado (H2 con una variante de la búsqueda)

Texto…

## Segundo apartado

Texto…

## Conclusión

Resumen en 3 frases y siguiente paso (enlace a contacto o a otro artículo).
`);
console.log(`✓ Creado ${file} (borrador). Cambia draft a false para publicarlo.`);
