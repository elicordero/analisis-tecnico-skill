#!/usr/bin/env node
// Renderiza una portada HTML a PNG usando Chrome/Edge/Chromium headless.
// Uso: node render-cover.mjs <portada.html> <portada.png> [--width 1240 --height 1754]
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

function findBrowser() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/microsoft-edge',
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return null;
}

const args = process.argv.slice(2);
let htmlPath;
let outPath;
let width = 1240;
let height = 1754;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--width') width = Number(args[++i]);
  else if (args[i] === '--height') height = Number(args[++i]);
  else if (!args[i].startsWith('--')) {
    if (!htmlPath) htmlPath = args[i];
    else outPath = args[i];
  }
}

if (!htmlPath || !outPath) {
  console.error('Uso: node render-cover.mjs <portada.html> <portada.png> [--width 1240 --height 1754]');
  process.exit(2);
}

const htmlAbs = path.resolve(htmlPath);
const outAbs = path.resolve(outPath);
if (!fs.existsSync(htmlAbs)) {
  console.error(`No existe el HTML: ${htmlAbs}`);
  process.exit(1);
}
const browser = findBrowser();
if (!browser) {
  console.error('No se encontró Chrome, Edge ni Chromium. Define CHROME_PATH o instala un navegador headless.');
  process.exit(1);
}

fs.mkdirSync(path.dirname(outAbs), { recursive: true });
if (fs.existsSync(outAbs)) fs.rmSync(outAbs);

const result = spawnSync(
  browser,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    `--window-size=${width},${height}`,
    `--screenshot=${outAbs}`,
    pathToFileURL(htmlAbs).href,
  ],
  { stdio: 'pipe' },
);

if (result.error || result.status !== 0 || !fs.existsSync(outAbs)) {
  console.error('Error al renderizar la portada con', browser);
  if (result.error) console.error(result.error.message);
  if (result.stderr) console.error(result.stderr.toString().slice(0, 500));
  process.exit(1);
}
console.log(`Portada renderizada: ${outAbs} (${width}x${height})`);
