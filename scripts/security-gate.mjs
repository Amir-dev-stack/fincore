import {execFileSync} from 'node:child_process';
import {readFile, readdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const notes = [];
const tracked = execFileSync('git', ['ls-files', '-z'], {cwd: root, encoding: 'utf8'}).split('\0').filter(Boolean);
const textExtensions = new Set(['.html', '.js', '.mjs', '.css', '.md', '.json', '.yml', '.yaml', '.txt', '.py']);
const secretPattern = /(?:AKIA[0-9A-Z]{16}|-----BEGIN (?:RSA|EC|OPENSSH|DSA|PGP) PRIVATE KEY-----|(?:api[_-]?key|client[_-]?secret|secret[_-]?key|password|token)\s*[:=]\s*["'][^"']{16,}["'])/i;
const forbiddenPath = /(^|[\\/])(?:\.env(?:\..*)?|id_rsa|id_dsa|id_ecdsa|.*\.pem)$/i;

for (const relative of tracked) {
  if (forbiddenPath.test(relative)) errors.push(`forbidden credential-like tracked path: ${relative}`);
  if (!textExtensions.has(path.extname(relative).toLowerCase())) continue;
  const content = await readFile(path.join(root, relative), 'utf8');
  if (secretPattern.test(content)) errors.push(`credential pattern in tracked file: ${relative}`);
}

const v2Runtime = [];
async function collect(directory) {
  for (const entry of await readdir(directory, {withFileTypes: true})) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) await collect(full);
    else if (entry.name.endsWith('.mjs')) v2Runtime.push(full);
  }
}
await collect(path.join(root, 'v2', 'src'));
for (const file of v2Runtime) {
  const content = await readFile(file, 'utf8');
  const relative = path.relative(root, file);
  for (const pattern of [/\binnerHTML\b/, /\bouterHTML\b/, /insertAdjacentHTML/, /\beval\s*\(/, /new\s+Function\s*\(/, /javascript\s*:/i, /document\.write\s*\(/]) {
    if (pattern.test(content)) errors.push(`unsafe runtime sink ${pattern} in ${relative}`);
  }
  const fetchCount = (content.match(/\bfetch\s*\(/g) ?? []).length;
  if (fetchCount && path.basename(file) !== 'map.mjs') errors.push(`runtime network call outside local geometry adapter: ${relative}`);
  if (fetchCount && path.basename(file) === 'map.mjs' && !content.includes("new URL('../data/")) errors.push(`geometry adapter is not restricted to a local data URL: ${relative}`);
}

const html = await readFile(path.join(root, 'v2', 'index.html'), 'utf8');
if (!html.includes("Content-Security-Policy")) errors.push('V2 HTML is missing its CSP meta policy');
if (!html.includes("default-src 'self'") || !html.includes("connect-src 'self'") || !html.includes("object-src 'none'")) errors.push('V2 CSP is not restrictive enough for the static runtime');
if (!html.includes('name="referrer" content="no-referrer"')) errors.push('V2 HTML is missing the no-referrer policy');

const workflow = await readFile(path.join(root, '.github', 'workflows', 'acceptance.yml'), 'utf8');
if (!/permissions:\s*\n\s+contents:\s*read/.test(workflow)) errors.push('acceptance workflow must declare contents: read');
if (/pull_request_target|secrets\./.test(workflow)) errors.push('acceptance workflow contains an unsafe privileged trigger or secret reference');
const manifests = tracked.filter((file) => /(^|[\\/])(?:package\.json|package-lock\.json|pnpm-lock\.yaml|yarn\.lock|requirements[^\\/]*\.txt|pyproject\.toml)$/.test(file));
if (manifests.length) notes.push(`dependency manifests present: ${manifests.join(', ')}`);
else notes.push('no runtime dependency manifest is tracked; dependency vulnerability audit is not applicable to the V2 static runtime');

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('FINCORE V2 security gate: PASS');
  console.log(`tracked files reviewed: ${tracked.length}`);
  console.log(`runtime modules reviewed: ${v2Runtime.length}`);
  for (const note of notes) console.log(`note: ${note}`);
}
