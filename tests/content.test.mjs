import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const projectSource = async (slug) =>
  readFile(new URL(`../src/content/projects/${slug}.md`, import.meta.url), 'utf8');

test('project schema rejects unsupported status and non-repository URLs', async () => {
  const { projectSchema } = await import('../src/lib/project-schema.mjs');
  const valid = {
    title: 'Example',
    summary: 'An example systems project description.',
    status: null,
    language: 'Rust',
    repository: 'https://github.com/k18labs/example',
    plannedFeatures: [],
  };
  assert.equal(projectSchema.safeParse({ ...valid, status: 'released' }).success, false);
  assert.equal(
    projectSchema.safeParse({ ...valid, repository: 'https://example.com/repo' }).success,
    false,
  );
  assert.equal(projectSchema.safeParse(valid).success, true);
});

test('Relay has a public source, license, and repository-reported capabilities', async () => {
  const source = await projectSource('relay');
  assert.match(source, /status: in-development/);
  assert.match(source, /repository: https:\/\/github\.com\/k18labs\/relay/);
  assert.match(source, /license: Apache-2\.0/);
  assert.match(source, /TLS 1\.3/);
  assert.doesNotMatch(source, /status: stable/);
});

test('Seal is listed with the verified source and accurately marked development work', async () => {
  const source = await projectSource('seal');
  assert.match(source, /status: in-development/);
  assert.match(source, /repository: https:\/\/github\.com\/k18labs\/seal/);
  assert.match(source, /license: Apache-2\.0/);
  assert.match(source, /Ed25519/);
  assert.match(source, /Directory manifest verification/);
});

test('unverified project facts are omitted rather than invented', async () => {
  const k18 = await projectSource('k18');
  const relay = await projectSource('relay');
  const seal = await projectSource('seal');
  for (const source of [k18, relay, seal]) {
    assert.doesNotMatch(source, /release:|benchmark:|version:/i);
  }
  assert.match(k18, /license: Apache-2\.0/);
  assert.match(relay, /license: Apache-2\.0/);
  assert.match(seal, /license: Apache-2\.0/);
});

test('small k18 mark keeps the supplied geometry and omits only the underline path', async () => {
  const full = await readFile(new URL('../public/brand/logo.svg', import.meta.url), 'utf8');
  const mark = await readFile(new URL('../public/brand/logo-mark.svg', import.meta.url), 'utf8');
  const paths = (svg) => [...svg.matchAll(/<path[^>]*d="([^"]+)"/g)].map(([, path]) => path);
  const fullPaths = paths(full);
  const markPaths = paths(mark);
  assert.equal(fullPaths.length, 4);
  assert.deepEqual(markPaths, fullPaths.slice(0, 3));
  assert.match(mark, /prefers-color-scheme:\s*dark/);
  assert.match(mark, /#f5f5f5/i);
});
