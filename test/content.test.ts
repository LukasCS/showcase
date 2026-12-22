// Checks of what the site says, without a browser: npm test
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { kinds, PLANNED, projects } from '../content/projects.ts';
import shotLoader, { WIDTHS } from '../lib/shot-loader.ts';

const sizes = JSON.parse(readFileSync('content/shots.json', 'utf8')) as Record<string, { width: number; height: number }>;

test('every project has its own address; those of the plan have their own row, in the order of the plan, before the others', () => {
  assert.equal(new Set(projects.map((project) => project.slug)).size, projects.length);
  const planned = projects.filter((project) => project.row !== undefined);
  assert.deepEqual(projects.slice(0, planned.length), planned);
  const rows = planned.map((project) => project.row as number);
  assert.deepEqual(rows, [...new Set(rows)].sort((a, b) => a - b));
  assert.ok(rows.every((row) => row >= 1 && row <= PLANNED));
  for (const project of projects) assert.match(project.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
});

test('a project either runs in the browser or says why it does not', () => {
  for (const project of projects) {
    assert.notEqual(Boolean(project.live), Boolean(project.noLive), `${project.slug}: exactly one of live and noLive`);
    if (project.live) assert.match(project.live.url, /^https:\/\/lukascs\.github\.io\/[a-z0-9-]+\/$/, project.slug);
  }
});

test('every project says what it is, what it is built with and how it was checked', () => {
  for (const project of projects) {
    assert.ok(project.summary.length >= 1 && project.summary[0].length > 60, project.slug);
    assert.ok(project.checks.length >= 1, project.slug);
    assert.ok(project.stack.length >= 2, project.slug);
    assert.ok(project.kinds.length >= 1 && project.kinds.every((kind) => kinds.includes(kind)), project.slug);
    assert.ok(project.tagline.length <= 90, `${project.slug}: the tagline fits a card`);
  }
  for (const kind of kinds) assert.ok(projects.some((project) => project.kinds.includes(kind)), `no project of the kind ${kind}`);
});

test('every picture exists, is used once, and has a text for people who cannot see it', () => {
  const used = projects.flatMap((project) => project.shots);
  assert.equal(new Set(used.map((shot) => shot.file)).size, used.length);
  for (const shot of used) {
    assert.ok(existsSync(`content/shots/${shot.file}.png`), `${shot.file}.png is missing`);
    assert.ok(sizes[shot.file]?.width > 0, `${shot.file} is not in content/shots.json: run npm run pictures`);
    assert.ok(shot.alt.length > 15, shot.file);
  }
  assert.deepEqual(Object.keys(sizes).sort(), used.map((shot) => shot.file).sort(), 'a picture in content/shots that no project shows');
});

test('the loader answers with a width that was made, never a smaller one than asked', () => {
  assert.equal(shotLoader({ src: 'beat-grid-1', width: 100 }), '/shots/beat-grid-1-240.webp');
  assert.equal(shotLoader({ src: 'beat-grid-1', width: 480 }), '/shots/beat-grid-1-480.webp');
  assert.equal(shotLoader({ src: 'beat-grid-1', width: 481 }), '/shots/beat-grid-1-960.webp');
  assert.equal(shotLoader({ src: 'beat-grid-1', width: 5000 }), '/shots/beat-grid-1-1280.webp');
  const config = readFileSync('next.config.ts', 'utf8') + readFileSync('tools/pictures.mjs', 'utf8');
  assert.ok(config.includes('deviceSizes: [480, 960, 1280]') && config.includes('imageSizes: [240]') && config.includes(`const WIDTHS = [${WIDTHS.join(', ')}]`), 'the three lists of widths differ');
});
