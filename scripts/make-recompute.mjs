// Writes public/recompute.mjs: the calculation of model 2.0 as one file that runs on its own.
// Input are the data in /scores.json, code and data are not mixed. Run after a change in src/lib/model20.
import { readFileSync, writeFileSync } from 'node:fs';

const read = (f) => readFileSync(new URL(`../src/lib/model20/${f}`, import.meta.url), 'utf8');
const IMPORT = "import roh from './daten.json' with { type: 'json' };\n";

export function recompute() {
  const calc = read('rechnung.mjs');
  if (!calc.includes(IMPORT)) throw new Error('rechnung.mjs: import of daten.json not found');
  return [
    '#!/usr/bin/env node',
    '// Recalculates the ranges of NotSoDeFi model 2.0 from https://notsodefi.com/scores.json. Needs Node 18 or newer, no packages.',
    '//   node recompute.mjs              reads the live file',
    '//   node recompute.mjs scores.json  reads a saved copy',
    '// Made from src/lib/model20 by scripts/make-recompute.mjs. Comments inside are German.',
    '',
    'let roh;',
    '/** Takes the field "calculation" of scores.json. */',
    'export function load(calculation) { roh = calculation; }',
    calc.replace(IMPORT, ''),
    read('start.mjs'),
    "if (process.argv[1] && import.meta.url === (await import('node:url')).pathToFileURL(process.argv[1]).href) {",
    "  const file = process.argv[2];",
    "  const data = file ? JSON.parse((await import('node:fs')).readFileSync(file, 'utf8')) : await (await fetch('https://notsodefi.com/scores.json')).json();",
    '  load(data.calculation);',
    '  const span = (r) => (r ? `${r.low.toFixed(1)}-${r.high.toFixed(1)}` : "-");',
    '  const result = rechne();',
    '  console.log("network        today     launch    rules     rules 10y");',
    '  for (const [id, r] of Object.entries(result)) console.log(id.padEnd(15) + [r.heute, startSpanne(id), r.regelAlle, r.regelZehn].map((x) => span(x).padEnd(10)).join(""));',
    '}',
    '',
  ].join('\n');
}

if (import.meta.url === `file://${process.argv[1]}`) writeFileSync(new URL('../public/recompute.mjs', import.meta.url), recompute());
