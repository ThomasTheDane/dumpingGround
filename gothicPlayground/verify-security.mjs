/**
 * Automated Security Verification Suite for Ars Geometriae.
 * Enforces strict DOM safety (zero innerHTML / eval / native blocking dialogs)
 * and strict localhost binding (127.0.0.1).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(ROOT, 'public');

const FORBIDDEN_PATTERNS = [
  { name: 'innerHTML assignment/read', regex: /\binnerHTML\b/ },
  { name: 'outerHTML assignment/read', regex: /\bouterHTML\b/ },
  { name: 'insertAdjacentHTML call', regex: /\binsertAdjacentHTML\b/ },
  { name: 'document.write call', regex: /\bdocument\.write\b/ },
  { name: 'eval() execution', regex: /\beval\s*\(/ },
  { name: 'new Function() execution', regex: /\bnew\s+Function\s*\(/ },
  { name: 'native window.alert()', regex: /(?:^|[^\w.])alert\s*\(/ },
  { name: 'native window.confirm()', regex: /(?:^|[^\w.])confirm\s*\(/ },
  { name: 'native window.prompt()', regex: /(?:^|[^\w.])prompt\s*\(/ },
  { name: 'wildcard bind 0.0.0.0', regex: /0\.0\.0\.0/ },
];

const filesToScan = [
  path.join(ROOT, 'server.mjs'),
  ...fs
    .readdirSync(PUBLIC_DIR)
    .filter((f) => /\.(js|mjs|html|css)$/.test(f))
    .map((f) => path.join(PUBLIC_DIR, f)),
];

let violations = 0;

for (const filePath of filesToScan) {
  const rel = path.relative(ROOT, filePath);
  const src = fs.readFileSync(filePath, 'utf8');
  // Strip comments so explanatory docstrings don't trigger false positives
  const codeOnly = src
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');

  for (const rule of FORBIDDEN_PATTERNS) {
    if (rule.regex.test(codeOnly)) {
      console.error(`✗ Security violation in ${rel}: ${rule.name}`);
      violations++;
    }
  }
}

const serverSrc = fs.readFileSync(path.join(ROOT, 'server.mjs'), 'utf8');
if (!serverSrc.includes("'127.0.0.1'") && !serverSrc.includes('"127.0.0.1"')) {
  console.error('✗ server.mjs must bind explicitly to 127.0.0.1');
  violations++;
}
if (!serverSrc.includes('Content-Security-Policy')) {
  console.error('✗ server.mjs must set Content-Security-Policy header');
  violations++;
}

if (violations > 0) {
  process.exit(1);
}

console.log(`✓ SECURITY VERIFIED ACROSS ${filesToScan.length} APPLICATION FILES (Zero XSS sinks, strict CSP, 127.0.0.1 bind)`);
