import { home, latest, fileFor, suggestPlatform, loadCatalog } from './catalog.js';
import { copy } from './copy.js';

const $ = selector => document.querySelector(selector);
const panel = $('#panel');
const content = $('#content');
const platforms = { windows: 'Windows', linux: 'Linux', steamdeck: 'Steam Deck' };
const products = { game: 'Absolute Zero', remaster: 'Remaster Cinematics' };
let language = navigator.language?.startsWith('es') ? 'es' : 'en';
let platform = suggestPlatform(navigator);
let companionPlatform = platform;
let catalog;
let loading = false;
let page;
let historyProduct = 'game';
let historyVersion;
let hashView;

function preference(name, value) {
  try {
    if (value === undefined) return localStorage.getItem('az.' + name);
    localStorage.setItem('az.' + name, value);
  } catch { /* Browsing without persistent storage is supported. */ }
}
const saved = preference('language');
if (saved === 'en' || saved === 'es') language = saved;

function t(key, ...args) {
  return copy[key][language === 'es' ? 1 : 0].replace(/\{(\d+)\}/g, (_, n) => args[n]);
}

function size(bytes) {
  const unit = bytes < 1000 ? 0 : bytes < 1e6 ? 1 : bytes < 1e9 ? 2 : 3;
  const number = (bytes / (1000 ** unit)).toLocaleString(document.documentElement.lang,
    { maximumFractionDigits: 1 });
  return number + '\u00a0' + ['B', 'KB', 'MB', 'GB'][unit];
}

// All catalog text is appended as text nodes. Links use validated record URLs.
function el(tag, className, ...children) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.append(...children);
  return element;
}

function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(svg.namespaceURI, 'use');
  use.setAttribute('href', '#' + name);
  svg.append(use);
  return svg;
}

function link(url, label, symbol = 'external') {
  const a = el('a', 'text-link', label, icon(symbol));
  a.href = url;
  return a;
}

function action(label, handler, className = 'text-link') {
  const b = el('button', className, label);
  b.onclick = handler;
  return b;
}

function choices(label, items, selected, onChange, withIcons = false) {
  const buttons = el('div', 'choices');
  buttons.setAttribute('role', 'group');
  buttons.setAttribute('aria-label', t(label));
  for (const [id, name] of Object.entries(items)) {
    const button = action(name, () => onChange(id), '');
    if (withIcons) button.prepend(icon(id));
    button.setAttribute('aria-pressed', String(id === selected));
    button.dataset.choice = id;
    buttons.append(button);
  }
  return buttons;
}

function platformChoices(current, onChange) {
  return choices('platform', platforms, current, onChange, true);
}

function paragraph(key) { return el('p', '', t(key)); }
function heading(key) { return el('h3', '', t(key)); }
function details(label, ...nodes) {
  return el('details', '', el('summary', '', t(label)), ...nodes);
}
function current(product) { return latest(catalog?.products[product]); }

function warning(product, showPending = true) {
  const issue = catalog?.issues[product];
  if (loading || (!issue && current(product))) return [];
  const status = el('div', 'status', issue || showPending ? t(issue || 'pending') : '');
  if (issue) status.append(action(t('retry'), refresh, ''));
  status.append(link(home + '/releases', 'GitHub Releases'));
  return [status];
}

function openHash(record, file) {
  hashView = { record, file, previous: panel.open && page, scroll: panel.scrollTop };
  openPanel('verify');
}

function hashButton(record, file) {
  const button = action('SHA-256', () => openHash(record, file), '');
  button.prepend(icon('shield'));
  button.setAttribute('aria-label', 'SHA-256 · ' + file.name);
  return button;
}

function primary(product, system) {
  const record = current(product);
  const file = fileFor(record, 'application', system);
  const button = el(file ? 'a' : 'button', 'cta');
  const result = [el('div', 'cta-shell', button)];
  let label;
  if (file) {
    label = t('for', platforms[system]);
    button.href = file.url;
    button.append(icon('download'));
    result.push(el('div', 'meta', el('span', '', 'v' + record.version),
      el('span', '', size(file.size)), el('span', '', format(file)),
      hashButton(record, file)));
  } else if (!record) {
    button.disabled = true;
    label = loading ? t('loading') : catalog?.issues[product] ? t('unavailable') : t('pending');
  } else if (!system) {
    if (product === 'remaster') return [el('p', 'smallprint', 'v' + record.version + ' · ' + t('desktop')),
      ...warning(product)];
    label = t('choose');
    button.onclick = () => openPanel('platforms');
    result.push(el('p', 'meta', 'v' + record.version + ' · ' + t('desktop')));
  } else {
    label = t('absent', platforms[system]);
    button.disabled = true;
    result.push(el('p', 'meta', 'v' + record.version + ' · ' + t('switch')));
  }
  button.append(label);
  result.push(...warning(product, false));
  return result;
}

function setPlatform(id) {
  platform = id;
  companionPlatform = id;
  renderDownloads();
}

function renderDownloads() {
  $('#primary').replaceChildren(...primary('game', platform));
  for (const item of document.querySelectorAll('#platforms button')) {
    item.setAttribute('aria-pressed', String(item.dataset.choice === platform));
  }
  for (const extra of ['remaster', 'archipelago']) {
    const record = current(extra === 'remaster' ? 'remaster' : 'game');
    const available = extra === 'remaster' ? record
      : fileFor(record, 'archipelago') || fileFor(record, 'examples');
    const label = available ? t('options') + ' · v' + record.version : t('more');
    $('#' + extra + '-link').replaceChildren(label, icon('arrow'));
  }
}

function compatibility(record) {
  const dl = el('dl');
  const labels = { requires: t('requires'), media: t('mediaLabel'), movie_receipt: t('receipt'),
    archipelago_minimum: t('apMin'), ...platforms };
  for (const [key, raw] of Object.entries(record.compatibility)) {
    const phrase = ['mediaGame', 'mediaCompanion', 'companionRequires'].find(k => copy[k][0] === raw);
    const value = phrase ? t(phrase) : typeof raw === 'object' ? JSON.stringify(raw) : String(raw);
    dl.append(el('dt', '', Object.hasOwn(labels, key) ? labels[key] : key), el('dd', '', value));
  }
  return dl;
}

function install() {
  const record = current('game');
  content.append(platformChoices(platform, id => {
    setPlatform(id);
    redrawChoice(id);
  }));
  if (!platform) content.append(paragraph('desktop'));
  const steps = el('ol');
  for (const key of ['check', platform, 'cartridge', 'play'].filter(Boolean)) {
    steps.append(el('li', '', t(key)));
  }
  content.append(heading('launch'), steps);
  if (platform) {
    const file = fileFor(record, 'application', platform);
    if (file) content.append(assetRow(record, file));
    else if (record) content.append(el('p', 'status', t('absent', platforms[platform])));
  }
  content.append(...warning('game'));
  if (record) content.append(details('compatibility', compatibility(record)));
  content.append(details('ps1', paragraph('disc'), paragraph('switchStyle')),
    details('updating', paragraph('backup'), el('code', '', 'Windows · %APPDATA%\\AbsoluteZero\\'),
      el('code', '', 'Linux / Steam Deck · ~/.local/share/AbsoluteZero/')));
}

function remaster() {
  const record = current('remaster');
  const gameReceipt = current('game')?.compatibility.movie_receipt;
  const receipt = record?.compatibility.movie_receipt;
  content.append(paragraph('companion'));
  if (gameReceipt != null && receipt != null && receipt !== gameReceipt) {
    content.append(el('p', 'status', t('receiptMismatch')));
  }
  content.append(platformChoices(companionPlatform, id => {
    companionPlatform = id;
    redrawChoice(id);
  }), ...primary('remaster', companionPlatform));
  if (record) content.append(details('compatibility', compatibility(record)));
  content.append(details('how', paragraph('runRemaster'), paragraph('process')),
    details('ps1', paragraph('disc')), releaseButton('remaster'));
}

function format(file) {
  const extension = file.name.split('.').at(-1);
  return extension === 'zip' ? 'ZIP' : extension;
}

function assetRow(record, file) {
  const application = file.role === 'application' && Object.hasOwn(platforms, file.platform);
  const name = application ? platforms[file.platform] + ' · ' + format(file) : file.name;
  const download = link(file.url, name + ' · ' + size(file.size), 'download');
  download.title = file.name;
  const row = el('div', 'pair', download);
  const button = hashButton(record, file);
  button.className = 'text-link';
  row.append(button);
  return row;
}

function archipelago() {
  const record = current('game');
  const minimum = record?.compatibility.archipelago_minimum;
  content.append(paragraph('players'), heading('host'), paragraph('generate'), ...warning('game'));
  if (record) {
    content.append(el('p', 'smallprint', 'Absolute Zero v' + record.version
      + (minimum ? ' · Archipelago ' + minimum + '+' : '')));
    const files = ['archipelago', 'examples'].map(role => fileFor(record, role)).filter(Boolean);
    if (!files.length) content.append(el('p', 'status', t('unavailable')));
    for (const file of files) content.append(assetRow(record, file));
  }
  content.append(releaseButton('game'));
}

function releaseButton(product) {
  return action(t('history'), () => {
    historyProduct = product;
    openPanel('releases');
  });
}

function releases() {
  const stream = catalog?.products[historyProduct];
  content.append(choices('product', products, historyProduct, id => {
    historyProduct = id;
    historyVersion = undefined;
    redrawChoice(id);
  }), ...warning(historyProduct));
  if (stream) {
    const picker = el('select');
    const versions = Object.keys(stream.releases).sort((a, b) => b.localeCompare(a, 'en', { numeric: true }));
    for (const version of versions) {
      const label = 'v' + version + (version === stream.latest ? ' · ' + t('latest') : '');
      picker.add(new Option(label, version));
    }
    picker.value = Object.hasOwn(stream.releases, historyVersion) ? historyVersion : stream.latest;
    picker.onchange = () => {
      historyVersion = picker.value;
      drawPanel();
      $('#content select').focus();
    };
    const record = stream.releases[picker.value];
    content.append(el('label', 'release-select', t('version'), picker),
      link(record.url, t('changes')), details('compatibility', compatibility(record)), heading('releaseFiles'));
    for (const file of record.files) {
      if (['application', 'archipelago', 'examples'].includes(file.role)) content.append(assetRow(record, file));
    }
    const metadata = record.files.filter(file =>
      ['source', 'install', 'changelog', 'licenses', 'manifest', 'checksums'].includes(file.role));
    if (metadata.length) content.append(details('metadata', ...metadata.map(file => assetRow(record, file))));
  }
  content.append(link(home + '/releases', t('archive')));
}

function verify() {
  const { record, file, previous, scroll } = hashView;
  if (previous) content.append(action('← ' + t('back'), () => {
    page = previous;
    drawPanel();
    const origin = [...content.querySelectorAll('[aria-label]')].find(b => b.getAttribute('aria-label') === 'SHA-256 · ' + file.name);
    const group = origin?.closest('details');
    if (group) group.open = true;
    panel.scrollTop = scroll;
    (origin || $('#panel-title')).focus({ preventScroll: true });
  }));
  const hash = el('code', 'hash', file.sha256);
  const button = action(t('copy'), async () => {
    try {
      await navigator.clipboard.writeText(file.sha256);
      button.textContent = t('copied');
    } catch {
      window.getSelection().selectAllChildren(hash);
      button.textContent = t('select');
    }
  });
  button.setAttribute('aria-live', 'polite');
  const windows = (file.platform === 'all' ? platform : file.platform) === 'windows';
  content.append(el('strong', '', file.name),
    el('p', '', t('instructions', windows ? 'PowerShell' : t('terminal'))),
    el('code', '', (windows ? 'Get-FileHash -Algorithm SHA256 .\\' : 'sha256sum ') + file.name), hash, button);
  const list = fileFor(record, 'checksums');
  if (list && list !== file) content.append(link(list.url, t('checksums'), 'download'));
}

function help() {
  for (const topic of ['start', 'media', 'movies', 'connect']) {
    content.append(details(topic + 'Q', paragraph(topic + 'A')));
  }
  content.append(paragraph('privacy'), link(home + '/issues/new/choose', t('report')));
}

function notices() {
  content.append(paragraph('independent'), paragraph('rights'),
    link(home + '/blob/main/NOTICES.md', t('fullNotices')), releaseButton('game'),
    heading('fonts'), link('assets/dm-sans-OFL.txt', 'DM Sans · OFL'),
    link('assets/cormorant-garamond-OFL.txt', 'Cormorant Garamond · OFL'));
}

function chooseSystem() {
  content.append(paragraph('desktop'), platformChoices(platform, id => {
    setPlatform(id);
    panel.close();
    $('#primary .cta')?.focus();
  }));
}

function redrawChoice(id) {
  drawPanel();
  content.querySelector('[data-choice="' + id + '"]').focus({ preventScroll: true });
}

function drawPanel() {
  $('#panel-title').textContent = t(page === 'help' ? 'troubleshoot' : page);
  content.replaceChildren();
  const screens = { install, remaster, archipelago, releases, verify, help, notices, platforms: chooseSystem };
  screens[page]();
}

function openPanel(name) {
  page = name;
  if (page === 'releases') historyVersion = undefined;
  drawPanel();
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
  $('#panel-title').focus();
}

async function refresh() {
  if (loading) return;
  loading = true;
  renderDownloads();
  catalog = await loadCatalog();
  loading = false;
  renderDownloads();
  if (panel.open && ['install', 'remaster', 'archipelago', 'releases'].includes(page)) {
    const focus = document.activeElement.dataset.choice;
    if (focus) redrawChoice(focus);
    else drawPanel();
  }
}

function localize() {
  document.documentElement.lang = language === 'es' ? 'es-419' : 'en';
  document.title = t('page');
  $('#language').value = language;
  $('#code').textContent = language.toUpperCase();
  document.querySelectorAll('[data-i]').forEach(n => n.textContent = t(n.dataset.i));
  document.querySelectorAll('[data-label]').forEach(n => n.setAttribute('aria-label', t(n.dataset.label)));
  $('#motion').title = t('snow');
  $('#motion').setAttribute('aria-label', t('snow'));
  $('#platforms').replaceChildren(platformChoices(platform, setPlatform));
  renderDownloads();
}

function menu(expanded) {
  $('.menu').setAttribute('aria-expanded', String(expanded));
  $('#nav').classList.toggle('visible', expanded);
  $('.menu use').setAttribute('href', expanded ? '#close' : '#burger');
  if (expanded) $('#nav a').focus();
}

$('.menu').onclick = () => menu(!$('#nav').classList.contains('visible'));
document.addEventListener('focusin', e => {
  if ($('#nav').classList.contains('visible') && !e.target.closest('#nav, .menu')) menu(false);
});
document.addEventListener('click', e => {
  if (!e.target.closest('.menu') && $('#nav').classList.contains('visible')) {
    menu(false);
    if (e.target.closest('[data-open]')) $('.menu').focus();
  }
  const trigger = e.target.closest('[data-open]');
  if (trigger) openPanel(trigger.dataset.open);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#nav').classList.contains('visible')) {
    menu(false);
    $('.menu').focus();
  }
});
$('.dismiss').onclick = () => panel.close();
panel.onclick = e => {
  if (e.target !== panel) return;
  const rect = panel.getBoundingClientRect();
  if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) panel.close();
};
$('#language').onchange = e => {
  language = e.target.value;
  preference('language', language);
  localize();
};

// A single low-density layer. Stop scheduling work when it can't be seen.
function snowfall() {
  const canvas = $('#flakes');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const toggle = $('#motion');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let enabled = !motion.matches && preference('snow') !== 'off';
  let visible = true;
  let frame, last = 0;
  let flakes = [];
  function resize() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    flakes = Array.from({ length: Math.min(160, Math.ceil(canvas.width / 11)) }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      r: Math.random() ** 2 * 1.65 + .5, phase: Math.random() * 6.28
    }));
  }
  function paint(now) {
    frame = requestAnimationFrame(paint);
    if (now - last < 40) return;
    const dt = Math.min(now - last, 80) / 1000;
    last = now;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#ddf7ff';
    for (const f of flakes) {
      f.x = (f.x + (Math.sin(f.phase + now / 1900) * 9 - 10) * f.r * dt + canvas.width) % canvas.width;
      f.y = (f.y + (11 + f.r * 11) * dt) % canvas.height;
      ctx.globalAlpha = .32 + .19 * Math.sin(f.phase + now / 1200);
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, 2 * Math.PI);
      ctx.fill();
    }
  }
  function update() {
    cancelAnimationFrame(frame);
    toggle.setAttribute('aria-pressed', String(enabled));
    if (!enabled) ctx.clearRect(0, 0, canvas.width, canvas.height);
    else if (visible && !document.hidden && !panel.open) frame = requestAnimationFrame(paint);
  }
  toggle.hidden = false;
  toggle.onclick = () => { enabled = !enabled; preference('snow', enabled ? 'on' : 'off'); update(); };
  motion.onchange = () => { enabled = !motion.matches && preference('snow') !== 'off'; update(); };
  document.addEventListener('visibilitychange', update);
  new MutationObserver(update).observe(panel, { attributes: true, attributeFilter: ['open'] });
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(canvas);
  new ResizeObserver(resize).observe(canvas);
  resize();
  update();
}

localize();
refresh();
snowfall();
