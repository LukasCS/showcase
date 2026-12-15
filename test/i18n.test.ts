// Checks of the translations against the English, without a browser: npm test
import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as de from '../content/i18n/de.ts';
import * as en from '../content/i18n/en.ts';
import * as fr from '../content/i18n/fr.ts';
import * as pt from '../content/i18n/pt.ts';
import { projects } from '../content/projects.ts';

const LANGS = { fr, de, pt };
const placeholders = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
// Every run of digits, in any order: 1,000,000 and 1.000.000 and 1 000 000 all give 1 000 000; 3.4 and 3,4 give 3 4.
const digits = (text: string) => (text.match(/\d+/g) ?? []).sort();

/** Every text of a project a reader sees, by a name that says where it is. */
function textsOf(project: (typeof projects)[number]) {
  const out: Record<string, string> = { skill: project.skill, tagline: project.tagline };
  project.summary.forEach((text, n) => (out[`summary ${n}`] = text));
  project.checks.forEach((text, n) => (out[`check ${n}`] = text));
  if (project.noLive) out.noLive = project.noLive;
  if (project.live) out.liveLabel = project.live.label;
  for (const shot of project.shots) out[`picture ${shot.file}`] = shot.alt;
  return out;
}

for (const [lang, dict] of Object.entries(LANGS)) {
  test(`${lang}: every page text, with the same {placeholders} and numbers as the English`, () => {
    assert.deepEqual(Object.keys(dict.ui).sort(), Object.keys(en.ui).sort(), 'keys differ from the English');
    for (const [key, english] of Object.entries(en.ui)) {
      const text = (dict.ui as Record<string, string>)[key];
      assert.ok(text.trim().length > 0, `${lang} ${key} is empty`);
      assert.deepEqual(placeholders(text), placeholders(english), `${lang} ${key}: placeholders`);
      assert.deepEqual(digits(text), digits(english), `${lang} ${key}: numbers`);
    }
    assert.doesNotMatch(dict.STATUS, /draft|not checked/i);
  });

  test(`${lang}: every project translated, with the same numbers, and every tagline fits a card`, () => {
    assert.deepEqual(Object.keys(dict.texts).sort(), projects.map((project) => project.slug).sort(), 'projects differ from content/projects.ts');
    for (const project of projects) {
      const english = textsOf(project);
      const local = textsOf(dict.localize(project));
      assert.deepEqual(Object.keys(local).sort(), Object.keys(english).sort(), `${lang} ${project.slug}: texts differ`);
      const own = dict.texts[project.slug];
      assert.equal(own.summary.length, project.summary.length, `${lang} ${project.slug}: paragraphs`);
      assert.equal(own.checks.length, project.checks.length, `${lang} ${project.slug}: checks`);
      assert.equal(Boolean(own.noLive), Boolean(project.noLive), `${lang} ${project.slug}: noLive`);
      assert.equal(Boolean(own.liveLabel), Boolean(project.live), `${lang} ${project.slug}: liveLabel`);
      assert.deepEqual(Object.keys(own.shots ?? {}).sort(), project.shots.map((shot) => shot.file).sort(), `${lang} ${project.slug}: pictures`);
      for (const [where, text] of Object.entries(english)) {
        assert.ok(local[where].trim().length > 0, `${lang} ${project.slug} ${where} is empty`);
        assert.deepEqual(digits(local[where]), digits(text), `${lang} ${project.slug} ${where}: numbers\n  en: ${text}\n  ${lang}: ${local[where]}`);
      }
      assert.ok(local.tagline.length <= 90, `${lang} ${project.slug}: the tagline (${local.tagline.length}) does not fit a card`);
      assert.notEqual(local.tagline, english.tagline, `${lang} ${project.slug}: tagline left in English`);
    }
  });
}
