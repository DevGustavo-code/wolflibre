import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const walk = (directory) =>
  fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(directory, entry.name);
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === '.venv') return [];
    return entry.isDirectory() ? walk(full) : [full];
  });

const markdownFiles = walk(root).filter((file) => file.endsWith('.md'));
const contents = new Map(markdownFiles.map((file) => [file, fs.readFileSync(file, 'utf8')]));
const errors = [];

const definitions = [
  ['RF', 'docs/requirements/functional-requirements.md', /^## (RF-\d{3})\b/gm, 30],
  ['RNF', 'docs/requirements/non-functional-requirements.md', /^\| (RNF-\d{3}) \|/gm, 24],
  ['RN', 'docs/requirements/business-rules.md', /^\| (RN-\d{3}) \|/gm, 81],
  ['CU', 'docs/requirements/use-cases.md', /^## (CU-\d{3})\b/gm, 12],
  ['CA', 'docs/requirements/acceptance-criteria.md', /^\| (CA-\d{3}) \|/gm, 30],
  ['CT', 'docs/testing/test-scenarios.md', /^\| (CT-\d{3}) \|/gm, 52],
  ['PD', 'docs/project/pending-decisions.md', /^\| (PD-\d{3}) \|/gm, 20],
];

const known = new Set();
for (const [prefix, relative, pattern, expected] of definitions) {
  const content = contents.get(path.join(root, relative));
  const ids = [...content.matchAll(pattern)].map((match) => match[1]);
  const unique = new Set(ids);
  if (ids.length !== unique.size) errors.push(`${prefix}: identificador definido mais de uma vez`);
  if (ids.length !== expected) errors.push(`${prefix}: esperado ${expected}, encontrado ${ids.length}`);
  for (let index = 1; index <= expected; index += 1) {
    const id = `${prefix}-${String(index).padStart(3, '0')}`;
    if (!unique.has(id)) errors.push(`${prefix}: ausente ${id}`);
    known.add(id);
  }
}

const functional = contents.get(path.join(root, 'docs/requirements/functional-requirements.md'));
const sections = functional.split(/^## (?=RF-\d{3})/m).slice(1);
const requiredFields = [
  'Descrição/objetivo', 'Atores', 'Pré-condições', 'Fluxo principal', 'Alternativos',
  'Pós-condições', 'Regras', 'Aceite', 'Prioridade', 'Dependências', 'Status',
];
for (const section of sections) {
  const id = section.match(/^(RF-\d{3})/)?.[1] ?? 'RF desconhecido';
  for (const field of requiredFields) if (!section.includes(field)) errors.push(`${id}: campo ausente ${field}`);
  const status = section.match(/\*\*Status:\*\* ([^.]+)\./)?.[1];
  if (!status || !['Confirmado', 'Proposto', 'Pendente de aprovação', 'Fora do escopo'].includes(status)) {
    errors.push(`${id}: estado inválido ${status ?? 'ausente'}`);
  }
}

const businessRules = contents.get(path.join(root, 'docs/requirements/business-rules.md'));
const allowedStatuses = new Set(['Confirmado', 'Proposto', 'Pendente de aprovação', 'Fora do escopo']);
for (const line of businessRules.split('\n').filter((value) => /^\| RN-\d{3} \|/.test(value))) {
  const columns = line.split('|').map((value) => value.trim());
  if (!/RF-\d{3}/.test(columns[3])) errors.push(`${columns[1]}: regra sem requisito relacionado`);
  if (!allowedStatuses.has(columns[4])) errors.push(`${columns[1]}: estado inválido ${columns[4]}`);
}

const nonFunctional = contents.get(path.join(root, 'docs/requirements/non-functional-requirements.md'));
for (const line of nonFunctional.split('\n').filter((value) => /^\| RNF-\d{3} \|/.test(value))) {
  const columns = line.split('|').map((value) => value.trim());
  if (!allowedStatuses.has(columns[4])) errors.push(`${columns[1]}: estado inválido ${columns[4]}`);
}

const dictionary = contents.get(path.join(root, 'docs/database/data-dictionary.md'));
const rls = contents.get(path.join(root, 'docs/database/rls-strategy.md'));
const entities = [...dictionary.matchAll(/^\| `([a-z_]+)` \|/gm)].map((match) => match[1]);
if (entities.length !== 25 || new Set(entities).size !== entities.length) {
  errors.push(`entidades: esperado 25 únicas, encontrado ${entities.length}`);
}
for (const entity of entities) {
  if (!rls.includes(`\`${entity}\``)) errors.push(`entidade sem estratégia RLS explícita: ${entity}`);
}

const allText = [...contents.values()].join('\n');
for (const match of allText.matchAll(/\b(?:RF|RNF|RN|CU|CA|CT|PD)-\d{3}\b/g)) {
  if (!known.has(match[0])) errors.push(`referência sem definição: ${match[0]}`);
}

for (const [file, content] of contents) {
  for (const match of content.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const target = match[1].split('#')[0];
    if (!target || /^(https?:|mailto:)/.test(target)) continue;
    const resolved = path.resolve(path.dirname(file), decodeURIComponent(target));
    if (!fs.existsSync(resolved)) errors.push(`link quebrado em ${path.relative(root, file)}: ${target}`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log('Documentação válida: 30 RF, 24 RNF, 81 RN, 12 CU, 30 CA, 52 CT e 20 PD.');
