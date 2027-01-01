// Included only by the standalone HTML generator.
let scenario = 'full';
let retryPending = false;
const modes = {
  full: ['All products', 'Todos los productos'],
  game: ['Game only', 'Solo el juego'],
  companion: ['Companion only', 'Solo la aplicación'],
  partial: ['Windows game only', 'Juego solo para Windows'],
  unknown: ['Unrecognized device', 'Dispositivo no reconocido'],
  incompatible: ['Movie format mismatch', 'Formatos de video incompatibles'],
  empty: ['Before first release', 'Sin versiones publicadas'],
  offline: ['Offline until retry', 'Sin conexión hasta reintentar'],
  cached: ['Saved data until retry', 'Datos guardados hasta reintentar']
};

async function simulatedCatalog() {
  if (retryPending) scenario = 'full';
  retryPending = false;
  const data = JSON.parse(JSON.stringify(sample));
  if (scenario === 'game') delete data.products.remaster;
  if (scenario === 'companion') delete data.products.game;
  if (scenario === 'empty') data.products = {};
  if (scenario === 'partial') {
    const release = latest(data.products.game);
    release.files = release.files.filter(f => f.role !== 'application' || f.platform === 'windows');
  }
  if (scenario === 'incompatible') {
    latest(data.products.game).compatibility.movie_receipt = 2;
  }
  const storage = new Map();
  const cache = {
    setItem: (k, v) => storage.set(k, v),
    getItem: k => storage.get(k) ?? null,
    removeItem: k => storage.delete(k)
  };
  const ok = async () => ({ ok: true, json: async () => data });
  const down = async () => { throw Error('Simulated outage'); };
  if (scenario === 'cached') await loadCatalog(ok, cache);
  retryPending = ['cached', 'offline'].includes(scenario);
  return loadCatalog(retryPending ? down : ok, cache);
}

const styles = el('style', '', `
  #demo { position:absolute; bottom:36px; right:calc(max(5.5%, (100% - 1400px) / 2) + 54px);
    height:43px; padding:0 14px; font-size:.8rem; border:1px solid #b1e7ff55;
    border-radius:24px; background:#041222d9; color:#d2ecff; }
  #demo:hover {border-color: var(--ice);}
  #simulation {padding:24px; width:min(92vw,480px); overflow-wrap:anywhere}
  #simulation > *+* {margin-top:16px}
  #simulation h2 {font:700 1.76rem/1.2 var(--serif)}
  #simulation pre {white-space:pre-wrap;font-size:.85rem}
  #simulation button {min-height:44px;padding:8px 16px;color:var(--ice);border:1px solid var(--rule)}
  #simulation select {width:100%;padding:12px;background:#0a293e;color:white}
  @media (max-width:760px){#demo {top:14px;right:auto;left:4.5%;height:38px;font-size:.74rem}}
`);
document.head.append(styles);
const demoPanel = el('dialog');
demoPanel.id = 'simulation';
demoPanel.setAttribute('aria-labelledby', 'sim-title');
document.body.append(demoPanel);
const tr = (en, es) => language === 'es' ? es : en;
const disclaimer = () => tr('This offline preview uses simulated releases. No files will be downloaded and no external pages will open.',
  'Esta vista previa sin conexión usa versiones simuladas. No se descargarán archivos ni se abrirán páginas externas.');
function simulate(title, ...children) {
  const h = el('h2', '', title);
  h.id = 'sim-title';
  demoPanel.replaceChildren(h, ...children, action(t('close'), () => demoPanel.close(), ''));
  demoPanel.showModal();
}
const demo = action('', () => {
  const select = el('select');
  select.setAttribute('aria-label', tr('Catalog scenario', 'Escenario del catálogo'));
  for (const [id, label] of Object.entries(modes)) select.add(new Option(tr(...label), id));
  select.value = scenario;
  select.onchange = () => {
    scenario = select.value;
    retryPending = false;
    if (scenario === 'partial') setPlatform('linux');
    if (scenario === 'unknown') setPlatform(null);
    demoPanel.close();
    refresh();
  };
  simulate(tr('Preview settings', 'Opciones de vista previa'), el('p', '', disclaimer()), select);
}, '');
demo.id = 'demo';
$('.hero').append(demo);
function labelDemo() {
  demo.textContent = tr('Preview · Sample data', 'Vista previa · Simulación');
  document.title = tr('Preview · ', 'Vista previa · ') + t('page');
}
labelDemo();
$('#language').addEventListener('change', labelDemo);

function simulateLink(event) {
  const anchor = event.target.closest('a');
  if (!anchor) return;
  const url = anchor.getAttribute('href');
  if (url.startsWith('#')) return;
  event.preventDefault();
  if (Object.hasOwn(licenses, url)) {
    simulate(anchor.textContent, el('pre', '', licenses[url]));
    return;
  }
  const download = url.includes('/releases/download/');
  const changes = url.includes('/releases/tag/');
  const title = download ? tr('Simulated download', 'Descarga simulada')
    : changes ? tr('Sample changelog', 'Ejemplo de cambios') : tr('External link', 'Enlace externo');
  const message = el('p', '', disclaimer());
  const value = el('code', '', download ? url.split('/').at(-1) : url);
  if (changes) {
    const note = url.includes('remaster-v')
      ? tr('Improved progress reporting for completed movies.', 'Mejoras en el indicador de progreso de las cinemáticas.')
      : tr('Improved controller navigation in the main menu.', 'Mejoras en la navegación del menú principal con control.');
    simulate(title, value, el('p', '', note), message);
  } else simulate(title, value, message);
}
document.addEventListener('click', simulateLink, true);
document.addEventListener('auxclick', simulateLink, true);
