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

test('Relay is explicitly in development and describes its capabilities as planned', async () => {
  const source = await projectSource('relay');
  assert.match(source, /status: in-development/);
  assert.match(source, /planned/i);
  assert.doesNotMatch(source, /status: stable/);
});

test('unverified project facts are omitted rather than invented', async () => {
  const k18 = await projectSource('k18');
  const relay = await projectSource('relay');
  for (const source of [k18, relay]) {
    assert.doesNotMatch(source, /release:|benchmark:|version:/i);
  }
  assert.match(k18, /license: Apache-2\.0/);
  assert.doesNotMatch(relay, /license:/i);
});

test('small k18 mark keeps the supplied geometry and omits only the underline path', async () => {
  const full = await readFile(new URL('../public/brand/logo.svg', import.meta.url), 'utf8');
  const mark = await readFile(new URL('../public/brand/logo-mark.svg', import.meta.url), 'utf8');
  const paths = (svg) => [...svg.matchAll(/<path[^>]*d="([^"]+)"/g)].map(([, path]) => path);
  const fullPaths = paths(full);
  const markPaths = paths(mark);
  assert.equal(fullPaths.length, 4);
  assert.deepEqual(markPaths, fullPaths.slice(0, 3));
});
