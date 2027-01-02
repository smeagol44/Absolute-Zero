import test from 'node:test';
import assert from 'node:assert/strict';
import { topics, searchFeatures } from '../docs/features.js';
import { glyphs, illustration } from '../docs/figures.js';

function bilingual(pair) {
  assert.equal(pair.length, 2);
  for (const text of pair) assert.ok(text.trim());
}

test('each topic, example and expandable entry is available in both languages', () => {
  assert.equal(new Set(topics.map(topic => topic.id)).size, topics.length);
  const entries = [];
  for (const topic of topics) {
    bilingual(topic.title);
    assert.ok(topic.options[topic.initial ?? 0]);
    for (const option of topic.options) {
      bilingual(option.label);
      bilingual(option.description);
    }
    for (const item of [topic.example, ...topic.items]) {
      assert.ok(Object.hasOwn(glyphs, item.icon));
      [item.title, item.summary, item.detail].forEach(bilingual);
      entries.push(item);
    }
  }
  assert.deepEqual(searchFeatures('').flatMap(group => group.matches), entries);
  for (const locale of [0, 1]) {
    assert.equal(new Set(entries.map(item => item.title[locale])).size, entries.length);
  }
});

const titles = query => searchFeatures(query).flatMap(group => group.matches.map(item => item.title[0]));

test('search accepts either language, accents, punctuation and several terms', () => {
  assert.deepEqual(titles('  MINIMAPA  '), ['Minimap']);
  assert.deepEqual(titles('repeticion instantanea'), ['Instant replay']);
  assert.deepEqual(titles('.mind'), titles('M.I.N.D.'));
  assert.deepEqual(titles('co-op'), titles('coop'));
  assert.ok(titles('coop').includes('Local co-op'));
  assert.deepEqual(titles('missing phrase xyz'), []);
  assert.deepEqual(titles('<script>'), []);
});

test('illustration labels match only the illustrated entry', () => {
  assert.deepEqual(titles('MKT'), ['Opening scenes & voices', 'Character import', 'Alternate forms']);
  assert.deepEqual(titles('PS1 mkt'), ['Character import']);
  assert.deepEqual(titles('GOG'), ['Character import']);
  assert.deepEqual(titles('.soul'), ['Character import', 'Create a fighter with S.O.U.L.']);
});

test('every example has distinct, self-contained SVG states in English and Spanish', () => {
  for (const language of ['en', 'es']) {
    for (const topic of topics) {
      const views = topic.options.map((_, i) => illustration(topic.id, i, language));
      assert.equal(new Set(views).size, views.length);
      for (const svg of views) {
        assert.match(svg, /^<svg .*<\/svg>$/s);
        assert.doesNotMatch(svg, /undefined|NaN|Infinity|https?:|<script|<foreignObject/i);
        for (const [, id] of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(svg.includes('id="' + id + '"'));
      }
    }
  }
  assert.doesNotMatch(illustration('campaign', 0, 'en'), />P2</);
  assert.match(illustration('campaign', 1, 'es'), />J2</);
  assert.match(illustration('fighters', 2, 'en'), />33<.*PS1 · USA v1\.1/s);
  assert.match(illustration('practice', 2, 'es'), />7,5 s</);
});
