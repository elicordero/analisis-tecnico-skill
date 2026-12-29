#!/usr/bin/env node
// Valida la estructura, enlaces y seguridad de una salida de la skill analisis-tecnico.
// Uso: node validate-documentation.mjs <carpeta-salida> [--project <carpeta-proyecto>]
//      node validate-documentation.mjs --self-test
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const MANUAL_SECTIONS = ['arquitectura', 'datos', 'despliegue', 'mantenimiento'];
const COVER_FIELDS = ['codigo de uso interno', 'departamento elaborador', 'numero de revision', 'nombre de la plataforma'];
const normalizeText = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const HARD_SECRET_PATTERNS = [
  [/APP_KEY\s*=\s*base64:[A-Za-z0-9+/=]{16,}/, 'APP_KEY real'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'clave privada PEM'],
  [/\bAKIA[0-9A-Z]{16}\b/, 'access key AWS'],
  [/\bgh[pousr]_[A-Za-z0-9]{20,}\b/, 'token GitHub'],
  [/\bsk_(live|test)_[A-Za-z0-9]{16,}\b/, 'clave secreta de pasarela'],
  [/Bearer\s+[A-Za-z0-9\-._~+/]{24,}/, 'token Bearer'],
];
const ENV_PLACEHOLDER = /^(<.*>|\.\.\.|example|changeme|null|true|false|\d+|\$\{.*\})$/i;

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function stripFences(md) {
  return md.replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1\s*$/gm, '');
}

function validate(outputDir, { projectDir } = {}) {
  const errors = [];
  const warnings = [];
  const err = (m) => errors.push(m);
  const warn = (m) => warnings.push(m);

  if (!fs.existsSync(outputDir) || !fs.statSync(outputDir).isDirectory()) {
    return { errors: [`No existe la carpeta de salida: ${outputDir}`], warnings };
  }

  const rootEntries = fs.readdirSync(outputDir);
  const files = walk(outputDir);
  const rel = (f) => path.relative(outputDir, f).replace(/\\/g, '/');
  const has = (lowerRel) => files.some((f) => rel(f).toLowerCase() === lowerRel);

  if (projectDir) {
    const outReal = fs.realpathSync(outputDir);
    const projReal = fs.realpathSync(projectDir);
    const relative = path.relative(projReal, outReal);
    if (relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative))) {
      err('La carpeta de salida está dentro del proyecto analizado; debe ser hermana y externa.');
    }
  }

  for (const name of ['README.md', 'findings.md', 'reference.docx']) {
    if (!rootEntries.includes(name)) err(`Falta archivo obligatorio en la raíz: ${name}`);
  }

  const manualMd = rootEntries.filter((n) => /-manual-tecnico\.md$/i.test(n));
  if (manualMd.length !== 1) {
    err(`Debe existir exactamente un archivo <nombre-plataforma>-manual-tecnico.md en la raíz (encontrados: ${manualMd.length}).`);
  } else {
    const base = manualMd[0].replace(/\.md$/i, '');
    if (!rootEntries.includes(`${base}.docx`)) err(`Falta el DOCX del manual: ${base}.docx`);
    const manualText = stripFences(fs.readFileSync(path.join(outputDir, manualMd[0]), 'utf8'));
    const normalizedManual = normalizeText(manualText);
    const headings = [...manualText.matchAll(/^#{1,6}\s+(.+)$/gm)].map((m) => normalizeText(m[1]));
    for (const section of MANUAL_SECTIONS) {
      if (!headings.some((h) => h.includes(section))) {
        err(`El manual técnico no tiene una sección que mencione "${section}".`);
      }
    }
    for (const field of COVER_FIELDS) {
      if (!normalizedManual.includes(field)) {
        err(`La portada del manual no incluye el campo obligatorio "${field}".`);
      }
    }
    const coverMatch = manualText.match(/portada\.(?:png|jpe?g|svg)/i);
    if (!coverMatch) {
      err('El manual no referencia una imagen de portada (por ejemplo assets/portada.png).');
    } else {
      const firstSection = manualText.search(/^##\s/m);
      if (firstSection >= 0 && coverMatch.index > firstSection) {
        err('La imagen de portada debe aparecer al inicio del manual, antes de las secciones.');
      }
      const linkMatch = manualText.match(/\]\(([^)]*portada\.(?:png|jpe?g))\)/i);
      if (linkMatch) {
        const coverPath = path.resolve(outputDir, decodeURIComponent(linkMatch[1]));
        if (coverPath.toLowerCase().endsWith('.png') && fs.existsSync(coverPath)) {
          const buf = fs.readFileSync(coverPath);
          if (buf.length >= 24 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
            const w = buf.readUInt32BE(16);
            const h = buf.readUInt32BE(20);
            if (Math.abs(w / h - 210 / 297) > 0.03) {
              err(`La portada debe tener proporción A4 (210:297); la imagen es ${w}x${h}.`);
            }
          }
        }
      }
      const coverHtml = path.join(outputDir, 'assets', 'portada.html');
      if (fs.existsSync(coverHtml)) {
        const html = fs.readFileSync(coverHtml, 'utf8');
        const placeholders = [...new Set(html.match(/\{\{[A-Z0-9_]+\}\}/g) || [])];
        if (placeholders.length > 0) {
          err(`assets/portada.html tiene marcadores sin reemplazar: ${placeholders.join(', ')}`);
        }
        if (!/escudo|shield/i.test(html)) {
          err('assets/portada.html no incluye el escudo de la municipalidad.');
        }
        if (!/municipalidad|instituci/i.test(html)) {
          err('assets/portada.html no incluye el nombre de la institución (por ejemplo Municipalidad de Siquirres).');
        }
      }
    }
  }

  for (const file of files.filter((f) => f.endsWith('.md'))) {
    const docx = file.replace(/\.md$/i, '.docx');
    if (!fs.existsSync(docx)) err(`Falta el DOCX correspondiente a ${rel(file)}: ${rel(docx)}`);
  }

  const mermaidFiles = files.filter((f) => f.endsWith('.mmd'));
  const plantUmlFiles = files.filter((f) => f.endsWith('.puml'));
  if (mermaidFiles.length > 0) {
    const configPath = path.join(outputDir, 'mermaid-config.json');
    if (!fs.existsSync(configPath)) {
      err('Hay diagramas Mermaid pero falta mermaid-config.json en la raíz.');
    } else {
      try {
        JSON.parse(fs.readFileSync(configPath, 'utf8'));
      } catch (e) {
        err(`mermaid-config.json no es JSON válido: ${e.message}`);
      }
    }
  }
  for (const file of [...mermaidFiles, ...plantUmlFiles]) {
    const base = path.basename(file).replace(/\.(mmd|puml)$/i, '').toLowerCase();
    const hasAsset = ['svg', 'png'].some((ext) => has(`assets/${base}.${ext}`));
    if (!hasAsset) err(`Diagrama sin imagen renderizada en assets/: ${rel(file)} (se esperaba assets/${base}.svg o .png)`);
  }
  if (has('.env')) {
    err('La carpeta de salida contiene un archivo .env; no deben copiarse secretos.');
  }

  for (const file of files.filter((f) => f.endsWith('.md'))) {
    const text = stripFences(fs.readFileSync(file, 'utf8'));
    const linkRe = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
    for (const match of text.matchAll(linkRe)) {
      let target = match[1].replace(/^<|>$/g, '').split('#')[0];
      if (!target || /^(https?:|mailto:|tel:|data:)/i.test(target)) continue;
      try {
        target = decodeURIComponent(target);
      } catch {
        // dejar el target tal cual
      }
      const resolved = path.resolve(path.dirname(file), target);
      if (!fs.existsSync(resolved)) {
        err(`Enlace roto en ${rel(file)}: ${match[1]}`);
      }
    }
  }

  for (const file of files.filter((f) => /\.(md|mmd|puml|bpmn|json)$/i.test(f))) {
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
    lines.forEach((line, i) => {
      for (const [re, label] of HARD_SECRET_PATTERNS) {
        if (re.test(line)) err(`Posible secreto (${label}) en ${rel(file)}:${i + 1}`);
      }
      if (/^[A-Z][A-Z0-9_]{3,}=(.+)$/.test(line)) {
        const value = line.slice(line.indexOf('=') + 1).trim();
        if (value && !ENV_PLACEHOLDER.test(value) && !value.startsWith('#')) {
          warn(`Asignación tipo .env con valor concreto en ${rel(file)}:${i + 1} (revisar que no sea un secreto).`);
        }
      }
    });
  }

  return { errors, warnings };
}

function assert(condition, message) {
  if (!condition) throw new Error(`self-test falló: ${message}`);
}

function a4PngHeader(w = 1240, h = 1754) {
  const buf = Buffer.alloc(24);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(buf, 0);
  buf.writeUInt32BE(w, 16);
  buf.writeUInt32BE(h, 20);
  return buf;
}

function writeFixture(dir) {
  fs.mkdirSync(path.join(dir, 'assets'), { recursive: true });
  const write = (name, content = '') => fs.writeFileSync(path.join(dir, name), content);
  write('README.md', '# Demo\n\n[Manual](demo-manual-tecnico.md)\n\n![Componentes](assets/components.svg)\n');
  write('demo-manual-tecnico.md', '![Portada del manual técnico](assets/portada.png)\n\n| Campo | Valor |\n|---|---|\n| Nombre de la plataforma | Demo |\n| Código de uso interno | DEMO-MS-MT |\n| Departamento elaborador | TIC |\n| Número de revisión | 1.0 |\n\n## Arquitectura\n\nComprobado.\n\n## Datos\n\nNo determinado.\n\n## Despliegue\n\nNo determinado.\n\n## Mantenimiento\n\nNo determinado.\n');
  write('findings.md', '# Findings\n');
  write('components.mmd', 'flowchart LR\n  A --> B\n');
  write('assets/portada.png', a4PngHeader());
  write('assets/components.svg', '<svg xmlns="http://www.w3.org/2000/svg"></svg>\n');
  write('mermaid-config.json', '{}\n');
  for (const name of ['README.docx', 'demo-manual-tecnico.docx', 'findings.docx', 'reference.docx']) {
    write(name, 'placeholder');
  }
}

function selfTest() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'analisis-tecnico-validate-'));
  const dir = path.join(tmp, 'analisis-tecnico-demo');
  const project = path.join(tmp, 'proyecto');
  fs.mkdirSync(project);
  writeFixture(dir);

  let result = validate(dir);
  assert(result.errors.length === 0, `fixture válido produjo errores: ${result.errors.join('; ')}`);
  result = validate(dir, { projectDir: project });
  assert(result.errors.length === 0, `salida fuera del proyecto debe pasar: ${result.errors.join('; ')}`);

  fs.appendFileSync(path.join(dir, 'README.md'), '\n[roto](assets/no-existe.svg)\n');
  assert(validate(dir).errors.some((e) => e.includes('Enlace roto')), 'debe detectar enlace roto');
  fs.writeFileSync(path.join(dir, 'README.md'), '# Demo\n\n[Manual](demo-manual-tecnico.md)\n\n![Componentes](assets/components.svg)\n');

  fs.writeFileSync(path.join(dir, 'findings.md'), 'APP_KEY=base64:AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=\n');
  assert(validate(dir).errors.some((e) => e.includes('APP_KEY')), 'debe detectar secreto');
  fs.writeFileSync(path.join(dir, 'findings.md'), '# Findings\n');

  fs.writeFileSync(path.join(dir, 'assets/portada.png'), a4PngHeader(1024, 1536));
  assert(validate(dir).errors.some((e) => e.includes('proporción A4')), 'debe detectar portada que no es A4');
  fs.writeFileSync(path.join(dir, 'assets/portada.png'), a4PngHeader());

  fs.writeFileSync(path.join(dir, 'demo-manual-tecnico.md'), '# Manual\n\n## Arquitectura\n');
  assert(validate(dir).errors.some((e) => e.includes('sección')), 'debe detectar secciones faltantes');
  assert(validate(dir).errors.some((e) => e.includes('portada')), 'debe detectar campos de portada faltantes');

  const inside = path.join(project, 'analisis-tecnico-demo');
  fs.cpSync(dir, inside, { recursive: true });
  assert(validate(inside, { projectDir: project }).errors.some((e) => e.includes('dentro del proyecto')), 'debe detectar salida dentro del proyecto');

  fs.rmSync(tmp, { recursive: true, force: true });
  console.log('self-test OK');
}

if (process.argv.includes('--self-test')) {
  selfTest();
} else {
  const args = process.argv.slice(2);
  let outputDir;
  let projectDir;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--project') projectDir = args[++i];
    else if (!args[i].startsWith('--')) outputDir = args[i];
  }
  if (!outputDir) {
    console.error('Uso: node validate-documentation.mjs <carpeta-salida> [--project <carpeta-proyecto>]');
    process.exit(2);
  }
  const { errors, warnings } = validate(path.resolve(outputDir), {
    projectDir: projectDir ? path.resolve(projectDir) : undefined,
  });
  for (const w of warnings) console.warn(`WARN  ${w}`);
  for (const e of errors) console.error(`ERROR ${e}`);
  if (errors.length > 0) {
    console.error(`\nValidación fallida: ${errors.length} error(es), ${warnings.length} advertencia(s).`);
    process.exit(1);
  }
  console.log(`Validación OK (${warnings.length} advertencia(s)).`);
}
