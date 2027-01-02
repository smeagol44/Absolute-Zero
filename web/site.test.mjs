import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { copy } from '../docs/copy.js';
import { preview } from './preview.mjs';
import { example } from './fixtures.mjs';

const root = new URL('../docs/', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const html = read('index.html');
const css = read('site.css') + read('guide.css');
const guide = read('guide.js');
const project = 'https://mkmszr.cc/';
const site = read('site.js');

test('static entry point uses relative local resources and a single catalog origin', () => {
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size, 'SVG symbols and navigation need distinct targets');
  const refs = [
    ...html.replace('href="' + project + '"', '').matchAll(/(?:href|src)="([^"]+)"/g),
    ...css.matchAll(/url\("([^"]+)"\)/g),
    ...[site, guide, read('features.js'), read('figures.js')].join('\n').matchAll(/from '([^']+)'/g)
  ];
  for (const [, path] of refs) {
    if (path.startsWith('#')) assert.ok(html.includes('id="' + path.slice(1) + '"'), path);
    else {
      assert.ok(new URL(path, root).href.startsWith(root.href), path);
      assert.ok(existsSync(new URL(path, root)), path);
    }
  }
  const endpoint = read('catalog.js').match(/const index = '([^']+)'/)[1];
  assert.ok(html.includes('connect-src ' + endpoint + ';'));
  assert.doesNotMatch(html, /unsafe-inline/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(site, /prefers-reduced-motion/);
});

test('both languages cover visible copy, accessible labels and matching placeholders', () => {
  for (const [key, translations] of Object.entries(copy)) {
    assert.equal(translations.length, 2);
    assert.ok(translations.every(s => s.trim().length), key);
    const params = translations.map(s => (s.match(/\{\d+\}/g) || []).sort());
    assert.deepEqual(params[0], params[1], key);
  }
  for (const [, key] of [
    ...html.matchAll(/data-(?:i|label|open)="(\w+)"/g),
    ...(site + guide).matchAll(/\b(?:t|paragraph)\('(\w+)'/g)
  ]) assert.ok(Object.hasOwn(copy, key), key);
});

test('production has no fixture data, preview transport or generated HTML copies', () => {
  const files = readdirSync(root, { recursive: true }).filter(f => /\.(html|js|mjs|json|css)$/i.test(f));
  assert.deepEqual(files.sort(), [
    'catalog.js', 'copy.js', 'features.js', 'figures.js', 'guide.css', 'guide.js', 'index.html', 'site.css', 'site.js'
  ]);
  const production = files.map(read).join('\n');
  assert.doesNotMatch(production, /Mortal Kombat|Sub-Zero|MKMSZ-/i);
  assert.doesNotMatch(production, /simulatedCatalog|simulation\.js|sample data|releases\/latest/i);
  for (const stream of Object.values(example().products)) {
    for (const release of Object.values(stream.releases)) {
      assert.ok(!production.includes(release.version));
      assert.ok(!production.includes(release.url));
      for (const file of release.files) assert.ok(!production.includes(file.url));
    }
  }
});

test('portable preview embeds styles, images, licenses, JS modules and its own network-free data', () => {
  const page = preview();
  assert.match(page, /connect-src 'none'/);
  assert.doesNotMatch(page, /<script[^>]* src=|<link rel="stylesheet"|(?:href|src)="assets\/|url\("assets\//);
  assert.match(page, /data:image\/webp;base64,/);
  assert.match(page, /data:font\/woff2;base64,/);
  assert.match(page, /SIL OPEN FONT LICENSE/);
  assert.ok(page.includes(read('guide.css')));
  const guideModule = page.match(/import \{ createGuide \} from 'data:text\/javascript;base64,([^']+)'/)[1];
  const bundled = Buffer.from(guideModule, 'base64').toString();
  assert.doesNotMatch(bundled, /from '\.\//);
  for (const file of ['features.js', 'figures.js']) {
    assert.ok(bundled.includes(Buffer.from(read(file)).toString('base64')), file);
  }
  const script = page.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
  assert.match(script, /await simulatedCatalog\(\)/);
  assert.doesNotMatch(script, /from '\.\/|await loadCatalog\(\)/);
  const result = spawnSync(process.execPath, ['--check', '--input-type=module'], { input: script });
  assert.equal(result.status, 0, result.stderr.toString());
});

test('navigation stays on the page and the previous project is the only external editorial link', () => {
  const nav = html.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)[1];
  assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(m => m[1]), ['#top', '#features', '#about']);
  const external = [...html.matchAll(/<a\b[^>]*href="(?!#)([^"]+)"[^>]*>/gi)];
  assert.deepEqual(external.map(m => m[1]), [project]);
  assert.ok(html.split('<aside class="related"')[1].split('</aside>')[0].includes(external[0][0]));
  assert.match(external[0][0], /rel="noopener noreferrer"/);
});

test('only current package files become download links, including during catalog failures', () => {
  assert.deepEqual([...(site + guide).matchAll(/\.href\s*=\s*([^;]+);/g)].map(m => m[1]), ['file.url']);
  assert.deepEqual([...html.matchAll(/data-open="(\w+)"/g)].map(m => m[1]), ['remaster', 'archipelago', 'notices']);
  const labels = Object.values(copy).flat().join('\n');
  assert.doesNotMatch(labels + site + guide + html.split('<body')[1],
    /github|\breleases?\b|checksum|SHA-?256|changelog|\binstall\w*|\bhelp\b|report an issue|informar un problema|instrucciones|instalaci[oó]n|\bayuda\b|versiones anteriores|c[oó]digo fuente/i);
  assert.doesNotMatch(guide + read('features.js') + read('figures.js'), /https?:|\.href\s*=|\bfetch\s*\(/);
  assert.doesNotMatch(site, /\.releases\b|\.files\b|\.sha256\b|\.tag\b/);
  const demo = preview();
  assert.doesNotMatch(demo, /anchor\.href = file\.url|anchor\.download = file\.name/);
  assert.match(demo, /anchor\.dataset\.sample = file\.name/);
});
