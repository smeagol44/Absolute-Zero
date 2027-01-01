import test from 'node:test';
import assert from 'node:assert/strict';
import { fileFor, latest, loadCatalog, suggestPlatform } from '../docs/catalog.js';
import { example } from './fixtures.mjs';

function memory() {
  const store = new Map();
  return {
    setItem: (key, value) => store.set(key, value),
    getItem: key => store.get(key),
    removeItem: key => store.delete(key)
  };
}
const load = (body, cache = memory()) => loadCatalog(async () => Response.json(body), cache);

test('resolve each pointer within its own stream, ignore new products and unrelated files', async () => {
  const data = example();
  data.products.future = { latest: '1.0.0' };
  data.products.game.latest = '0.14.1';
  const { products, issues } = await load(data);
  assert.deepEqual(issues, {});
  assert.deepEqual(Object.keys(products), ['game', 'remaster']);
  const game = latest(products.game);
  assert.equal(game.tag, 'v0.14.1');
  assert.equal(latest(products.remaster).tag, 'remaster-v0.4.2');
  assert.equal(fileFor(game, 'archipelago').name, 'mkmsz.apworld');
  assert.equal(fileFor(game, 'examples').name, 'Archipelago-examples.zip');
  assert.equal(fileFor(game, 'application', 'linux').url, game.files[1].url);
  assert.equal(fileFor(latest(products.remaster), 'application', 'steamdeck'), undefined);
  assert.equal(fileFor(game, 'application', 'all'), undefined);
});

test('no inferred versions or platforms, valid empty catalog clears saved streams', async () => {
  const cache = memory();
  const data = example();
  await load(data, cache);
  delete data.products.game;
  const result = await load(data, cache);
  assert.equal(result.products.game, undefined);
  assert.ok(result.products.remaster);
  assert.deepEqual(await load({ schema: 1, products: {} }, cache), { products: {}, issues: {} });
  assert.deepEqual((await loadCatalog(async () => new Response(null, { status: 404 }), cache)).issues,
    { game: 'missing', remaster: 'missing' });
});

test('a damaged release cannot supply any links or block the other product', async () => {
  const changes = [
    s => s.latest = '0.0.0', s => s.latest = ['0.15.0'],
    (_, r) => r.url += '?x', (_, r) => r.tag = 'remaster-v' + r.version,
    (_, r) => r.version = '0.1.7', (_, r) => r.compatibility = {}, (_, r) => r.files = [],
    (_, r) => r.files.push(r.files[0]), (_, r) => r.files[0].platform = 'linux',
    (_, r, f) => f.url = 'javascript:alert(1)', (_, r, f) => f.url = f.url.replace('github.com', 'github.com.evil.test'),
    (_, r, f) => f.url = f.url.replace(r.tag, 'v1.0.0'), (_, r, f) => f.name = '../secret',
    (_, r, f) => f.sha256 = 'a'.repeat(63), (_, r, f) => f.size = -1,
    (_, r, f) => f.role = '', (_, r, f) => f.platform = null
  ];
  for (const change of changes) {
    const data = example();
    const game = data.products.game;
    const record = latest(game);
    change(game, record, record.files[0]);
    const { products, issues } = await load(data);
    assert.ok(products.remaster);
    assert.equal(products.game, undefined, change.toString());
    assert.deepEqual(issues, { game: 'error' });
  }
});

test('fetch anonymously, recover on network and schema failures, revalidate cached records', async () => {
  const cache = memory();
  const data = example();
  let options;
  await loadCatalog(async (url, init) => {
    assert.match(url, /Absolute-Zero\/downloads\/releases.json$/);
    options = init;
    return Response.json(data);
  }, cache);
  assert.equal(options.credentials, 'omit');
  assert.equal(options.redirect, 'error');
  for (const request of [
    async () => { throw new Error('offline'); }, async () => new Response('{'),
    async () => Response.json({ schema: 2, products: {} }), async () => new Response(null, { status: 503 })
  ]) {
    const { products, issues } = await loadCatalog(request, cache);
    assert.deepEqual(products, data.products);
    assert.deepEqual(issues, { game: 'cached', remaster: 'cached' });
  }
  cache.setItem('az.catalog.1.game', '{}');
  const { products, issues } = await load(null, cache);
  assert.ok(products.remaster);
  assert.deepEqual(issues, { game: 'error', remaster: 'cached' });
  assert.deepEqual((await load(data, {})).products, data.products);
});

test('suggest platforms only when identifiable', () => {
  for (const [userAgent, expected] of [
    ['X11 Linux x86_64', 'linux'], ['Windows NT 10.0', 'windows'],
    ['Linux x86_64 Steam Deck', 'steamdeck'], ['Linux Android', null],
    ['iPhone', null], ['Macintosh', null], ['Linux aarch64', null]
  ]) assert.equal(suggestPlatform({ userAgent }), expected);
});
