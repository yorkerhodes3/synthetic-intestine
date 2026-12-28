import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { sourceGroups } from '../src/scenes/sources.js';

const read = path => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('Evidence covers the project and companion citations, including distinct figure and table locators', async () => {
  const documents = [
    'RESEARCH.md', 'CONCEPT-IDEA.md', 'SPECIFICATION.md', 'PLAN.md', 'BACKLOG.md', 'README.md',
    'concepts/scene-replay/RESEARCH.md', 'concepts/scene-replay/CONCEPT-IDEA.md',
  ];
  const notes = await Promise.all(documents.map(read));
  const expected = new Set(notes.flatMap(text =>
    [...text.matchAll(/\]\((https:\/\/[^\s)]+)\)/g)].map(match => match[1])));
  const html = await read('index.html');
  for (const [, url] of html.matchAll(/<a [^>]*href="(https:\/\/[^"]+)"/g)) expected.add(url);

  const destinations = new Set();
  for (const topic of sourceGroups) {
    for (const { title, note, links } of topic.entries) {
      assert.ok(title && note && links.length, `Incomplete entry in ${topic.title}`);
      for (const [label, url] of links) {
        assert.ok(label && new URL(url).protocol === 'https:', `Invalid reference in ${title}`);
        assert.ok(!destinations.has(url), `Group repeated locator with its source: ${url}`);
        destinations.add(url);
      }
    }
  }
  assert.deepEqual([...expected].filter(url => !destinations.has(url)), [], 'Missing from Method → Evidence');
});
