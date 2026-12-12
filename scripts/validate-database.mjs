import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const migrationsDirectory = path.join(root, 'supabase/migrations');
const migrationFiles = fs
  .readdirSync(migrationsDirectory)
  .filter((name) => /^\d{14}_[a-z0-9_]+\.sql$/.test(name))
  .sort();
const errors = [];

if (migrationFiles.length !== 9) errors.push(`expected 9 migrations, found ${migrationFiles.length}`);

const versions = migrationFiles.map((name) => name.slice(0, 14));
if (new Set(versions).size !== versions.length) errors.push('duplicate migration timestamp');
if (migrationFiles.some((name) => fs.statSync(path.join(migrationsDirectory, name)).size === 0)) {
  errors.push('empty migration');
}

const sql = migrationFiles
  .map((name) => fs.readFileSync(path.join(migrationsDirectory, name), 'utf8'))
  .join('\n');

const expectedTables = [
  'profiles', 'user_settings', 'user_private_profiles', 'consent_records', 'categories', 'courses',
  'course_revisions', 'course_modules', 'lessons', 'lesson_resources', 'enrollments',
  'lesson_progress', 'assessments', 'assessment_questions', 'assessment_options',
  'assessment_attempts', 'assessment_answers', 'certification_requests',
  'certification_decisions', 'certificates', 'permissions', 'user_permissions', 'audit_logs',
];
const tables = [...sql.matchAll(/create table public\.([a-z_]+)/gi)].map((match) => match[1]);
for (const table of expectedTables) {
  if (tables.filter((value) => value === table).length !== 1) errors.push(`table definition invalid: ${table}`);
  if (!sql.includes(`alter table public.${table} enable row level security`)) errors.push(`RLS not enabled: ${table}`);
  if (!sql.includes(`alter table public.${table} force row level security`)) errors.push(`FORCE RLS not enabled: ${table}`);
}
for (const blocked of ['reports', 'moderation_actions']) {
  if (tables.includes(blocked)) errors.push(`PD-020 blocked table was created: ${blocked}`);
}

if (/create policy[\s\S]{0,300}(using|with check)\s*\(\s*true\s*\)/i.test(sql)) {
  errors.push('unrestricted RLS policy detected');
}
if (/grant\s+all[\s\S]{0,100}\b(anon|authenticated)\b/i.test(sql)) {
  errors.push('GRANT ALL to a client role detected');
}
if (/\bis_admin\b/i.test(sql)) errors.push('universal is_admin field detected');
if (/\bservice_role\b/i.test(sql)) errors.push('service_role dependency detected in migrations');

for (const match of sql.matchAll(/create or replace function\s+([\w.]+)\([^]*?\$\$;/gi)) {
  const block = match[0];
  if (/security definer/i.test(block) && !/set search_path\s*=\s*''/i.test(block)) {
    errors.push(`unsafe SECURITY DEFINER search_path: ${match[1]}`);
  }
}

const securityDefinerCount = (sql.match(/security definer/gi) ?? []).length;
if (securityDefinerCount !== 21) {
  errors.push(`expected 21 audited SECURITY DEFINER functions, found ${securityDefinerCount}`);
}
if (!/revoke execute on function public\.record_consent\(text, text, text\) from authenticated/i.test(sql)) {
  errors.push('PD-002 consent RPC is executable by authenticated clients');
}

const seed = fs.readFileSync(path.join(root, 'supabase/seed.sql'), 'utf8');
if (/auth\.users|user_permissions|audit_logs/i.test(seed)) {
  errors.push('seed contains identities, privilege grants, or audit records');
}

const config = fs.readFileSync(path.join(root, 'supabase/config.toml'), 'utf8');
const apiSchemas = config.match(/schemas\s*=\s*\[([^\]]+)\]/)?.[1] ?? '';
if (/private/.test(apiSchemas)) errors.push('private schema is exposed by the API configuration');

const tests = fs
  .readdirSync(path.join(root, 'supabase/tests/database'))
  .filter((name) => name.endsWith('.sql'))
  .map((name) => fs.readFileSync(path.join(root, 'supabase/tests/database', name), 'utf8'))
  .join('\n');
const assertions = (tests.match(/extensions\.(?:ok|is|is_empty|throws_ok|has_table|has_index|col_is_pk|col_is_fk)\s*\(/g) ?? []).length;
if (assertions < 40) errors.push(`expected at least 40 pgTAP assertions, found ${assertions}`);
for (const scenario of ['CT-006', 'CT-009', 'CT-011', 'CT-013', 'CT-018', 'CT-022', 'CT-027', 'CT-043', 'CT-045', 'CT-047', 'CT-048', 'CT-050']) {
  if (!tests.includes(scenario)) errors.push(`authorization scenario not traced: ${scenario}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

const policyCount = (sql.match(/create policy\s+/gi) ?? []).length;
const indexCount = (sql.match(/create (?:unique )?index\s+/gi) ?? []).length;
const functionCount = (sql.match(/create or replace function\s+/gi) ?? []).length;
const triggerCount = (sql.match(/create trigger\s+/gi) ?? []).length;
const constraintCount = (sql.match(/\bconstraint\s+[a-z_]+/gi) ?? []).length;

console.log(
  `Database static validation passed: ${tables.length} tables, ${constraintCount} named constraints, ` +
  `${indexCount} indexes, ${functionCount} functions, ${triggerCount} triggers, ` +
  `${policyCount} RLS policies, ${assertions} pgTAP assertions.`,
);
