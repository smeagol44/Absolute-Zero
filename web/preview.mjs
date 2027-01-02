// Generate a portable, network-free evaluation copy outside the Pages tree.
import { readFileSync, writeFileSync, realpathSync } from 'node:fs';
import { dirname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { example } from './fixtures.mjs';

const root = fileURLToPath(new URL('../docs/', import.meta.url));
const read = path => readFileSync(root + path, 'utf8');
const types = { svg: 'image/svg+xml', webp: 'image/webp', woff2: 'font/woff2' };
function inline(path) {
  const mime = types[path.split('.').at(-1)];
  if (!mime || !path.startsWith('assets/')) throw Error('Unexpected asset ' + path);
  return 'data:' + mime + ';base64,' + readFileSync(root + path).toString('base64');
}

// Inline the site's local module graph so the preview also works from file://.
function inlineModules(source) {
  return source.replace(/from '\.\/([a-z]+\.js)'/g, (_, file) => {
    const code = inlineModules(read(file));
    return "from 'data:text/javascript;base64," + Buffer.from(code).toString('base64') + "'";
  });
}

export function preview() {
  const licenses = {
    'assets/dm-sans-OFL.txt': read('assets/dm-sans-OFL.txt'),
    'assets/cormorant-garamond-OFL.txt': read('assets/cormorant-garamond-OFL.txt')
  };
  const ui = [
    'const sample = ' + JSON.stringify(example()) + ';',
    readFileSync(new URL('simulation.js', import.meta.url), 'utf8')
  ].join('\n');
  const js = inlineModules(read('site.js'))
    .replace(/anchor\.href = file\.url;\s*anchor\.download = file\.name;/,
      "anchor.href = '#demo'; anchor.dataset.sample = file.name;")
    .replace('await loadCatalog()', 'await simulatedCatalog()')
    .replace('localize();\nrefresh();', () => 'localize();\n' + ui + '\nrefresh();');
  if (!js.includes('anchor.dataset.sample') || !js.includes('await simulatedCatalog()') || !js.includes('function simulatedCatalog(')) {
    throw Error('Preview transport missing');
  }
  return read('index.html')
    .replace('</body>', () => '<script type="application/json" id="font-licenses">' +
      JSON.stringify(licenses).replaceAll('<', '\\u003c') + '</script></body>')
    .replace(/(src|href)="(assets\/[^"]+)"/g, (_, attr, path) => attr + '="' + inline(path) + '"')
    .replace(/content="default-src [^"]+"/, `content="default-src 'none'; img-src data:; font-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline' data:; connect-src 'none'; base-uri 'none'; form-action 'none'"`)
    .replace(/<link rel="stylesheet" href="([a-z]+\.css)">/g, (_, file) =>
      '<style>' + read(file).replace(/url\("([^"]+)"\)/g, (_, path) => 'url("' + inline(path) + '")') + '</style>')
    .replace('<script type="module" src="site.js"></script>', () => '<script type="module">' + js + '</script>');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const target = resolve(process.argv[2] || 'Absolute-Zero-Preview.html');
  if ((realpathSync(dirname(target)) + sep).startsWith(realpathSync(root) + sep)) {
    throw Error('Write outside docs/');
  }
  writeFileSync(target, preview(), { flag: 'wx' });
  console.log(target);
}
