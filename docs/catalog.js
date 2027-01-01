// Atlas VIII, schema 1. The release pages and assets always come from the catalog.
export const home = 'https://github.com/smeagol44/Absolute-Zero';
const index = 'https://raw.githubusercontent.com/smeagol44/Absolute-Zero/downloads/releases.json';
const tags = { game: 'v', remaster: 'remaster-v' };
const versionPattern = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const string = value => typeof value === 'string' && value.length > 0;

function validFile(file, tag) {
  return object(file) && string(file.name) && /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(file.name)
    && string(file.platform) && string(file.role)
    && Number.isSafeInteger(file.size) && file.size > 0
    && string(file.sha256) && /^[0-9a-f]{64}$/.test(file.sha256)
    && file.url === `${home}/releases/download/${tag}/${file.name}`;
}

function validRelease(product, [version, record]) {
  const tag = tags[product] + version;
  if (!versionPattern.test(version) || !object(record) || record.version !== version
      || record.tag !== tag || record.url !== `${home}/releases/tag/${tag}`
      || !object(record.compatibility) || !Object.keys(record.compatibility).length
      || !Array.isArray(record.files) || !record.files.length) return false;

  const files = new Set();
  const apps = new Set();
  for (const file of record.files) {
    if (!validFile(file, tag) || files.has(file.name)) return false;
    files.add(file.name);
    if (file.role === 'application') {
      if (apps.has(file.platform)) return false;
      apps.add(file.platform);
    }
  }
  return true;
}

function validProduct(product, stream) {
  return object(stream) && string(stream.latest) && object(stream.releases)
    && Object.hasOwn(stream.releases, stream.latest)
    && Object.entries(stream.releases).every(pair => validRelease(product, pair));
}

export function latest(stream) {
  return stream?.releases[stream.latest];
}

export function fileFor(record, role, platform = 'all') {
  return record?.files.find(file => file.role === role && file.platform === platform);
}

export function suggestPlatform(agent) {
  const ua = agent.userAgent || '';
  const os = agent.userAgentData?.platform || agent.platform || '';
  if (/steam[ -]?deck/i.test(ua)) return 'steamdeck';
  if (/Android|CrOS|iPhone|iPod|iPad|arm|aarch64/i.test(ua + ' ' + os)) return null;
  if (/^Win/i.test(os) || /Windows NT/i.test(ua)) return 'windows';
  if (/^Linux/i.test(os) || /Linux/i.test(ua)) return 'linux';
  return null;
}

// An absent product is intentional. A broken stream may use only its own
// previously validated history, with a visible warning, never a sibling's.
export async function loadCatalog(request = globalThis.fetch, storage) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  let products;
  let failure = 'error';
  try {
    const response = await request(index, {
      credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-cache',
      redirect: 'error', signal: controller.signal
    });
    if (response.status === 404) failure = 'missing';
    if (response.ok) {
      const body = await response.json();
      if (body?.schema === 1 && object(body.products)) products = body.products;
    }
  } catch { /* Network, timeout or invalid JSON. Check local history below. */ }
  finally { clearTimeout(timeout); }

  const result = { products: {}, issues: {} };
  for (const product of Object.keys(tags)) {
    const key = 'az.catalog.1.' + product;
    const stream = products?.[product];
    const absent = products && !Object.hasOwn(products, product);
    if (stream && validProduct(product, stream)) result.products[product] = stream;
    try {
      const cache = storage ?? globalThis.localStorage;
      if (absent) cache.removeItem(key);
      else if (result.products[product]) cache.setItem(key, JSON.stringify(stream));
      else {
        const saved = JSON.parse(cache.getItem(key));
        if (validProduct(product, saved)) result.products[product] = saved;
      }
    } catch { /* Storage is optional. Never trust a damaged or old cache. */ }
    if (!absent && !result.products[product]) result.issues[product] = failure;
    else if (result.products[product] && result.products[product] !== stream) {
      result.issues[product] = 'cached';
    }
  }
  return result;
}
