import { latest, fileFor, suggestPlatform, loadCatalog } from './catalog.js';
import { copy } from './copy.js';
import { createGuide } from './guide.js';

const $ = selector => document.querySelector(selector);
const panel = $('#panel');
const content = $('#content');
const platforms = { windows: 'Windows', linux: 'Linux', steamdeck: 'Steam Deck' };
let language = navigator.language?.startsWith('es') ? 'es' : 'en';
let platform = suggestPlatform(navigator);
let companionPlatform = platform;
let catalog;
let loading = false;
let page;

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

function download(file, className, ...children) {
  const anchor = el('a', className, ...children);
  anchor.href = file.url;
  anchor.download = file.name;
  return anchor;
}

function action(label, handler) {
  const button = el('button', '', label);
  button.onclick = handler;
  return button;
}

function platformChoices(selected, onChange) {
  const buttons = el('div', 'choices');
  buttons.setAttribute('role', 'group');
  buttons.setAttribute('aria-label', t('platform'));
  for (const [id, name] of Object.entries(platforms)) {
    const button = action(name, () => onChange(id));
    button.prepend(icon(id));
    button.setAttribute('aria-pressed', String(id === selected));
    button.dataset.choice = id;
    buttons.append(button);
  }
  return buttons;
}

function paragraph(key) { return el('p', '', t(key)); }
function current(product) { return latest(catalog?.products[product]); }

function warning(product) {
  const issue = catalog?.issues[product];
  if (loading || !issue) return [];
  return [el('div', 'status', t(issue), action(t('retry'), refresh))];
}

function primary(product, system) {
  const record = current(product);
  const file = fileFor(record, 'application', system);
  const shell = el('div', 'cta-shell');
  const result = [shell];
  if (file) {
    shell.append(download(file, 'cta', icon('download'), t('for', platforms[system])));
    const format = file.name.split('.').at(-1);
    const meta = el('div', 'meta', el('span', '', 'v' + record.version),
      el('span', '', size(file.size)), el('span', '', format === 'zip' ? 'ZIP' : format));
    const requirements = record.compatibility[system];
    if (typeof requirements === 'string' && requirements.trim()) {
      meta.append(el('span', '', requirements.replaceAll('>= ', '≥ ')));
    }
    result.push(meta);
  } else if (record && !system) {
    const prompt = el('p', 'meta', 'v' + record.version + ' · ' + t('desktop'));
    if (product === 'remaster') return [prompt, ...warning(product)];
    const choose = action(t('choose'), () => openPanel('platforms'));
    choose.className = 'cta';
    shell.append(choose);
    result.push(prompt);
  } else {
    const label = record ? t('absent', platforms[system])
      : loading ? t('loading') : catalog?.issues[product] ? t('unavailable') : t('pending');
    const button = el('button', 'cta', label);
    button.disabled = true;
    shell.append(button);
    if (record) result.push(el('p', 'meta', 'v' + record.version + ' · ' + t('switch')));
  }
  return [...result, ...warning(product)];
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

function remaster() {
  const gameReceipt = current('game')?.compatibility.movie_receipt;
  const receipt = current('remaster')?.compatibility.movie_receipt;
  content.append(paragraph('companion'));
  if (gameReceipt != null && receipt != null && receipt !== gameReceipt) {
    content.append(el('p', 'status', t('receiptMismatch')));
  }
  content.append(platformChoices(companionPlatform, id => {
    companionPlatform = id;
    redrawChoice(id);
  }), ...primary('remaster', companionPlatform));
}

function archipelago() {
  const record = current('game');
  const minimum = record?.compatibility.archipelago_minimum;
  content.append(paragraph('players'), ...warning('game'));
  if (!record) {
    if (loading || !catalog?.issues.game) content.append(paragraph(loading ? 'loading' : 'pending'));
    return;
  }
  content.append(el('p', 'smallprint', 'Absolute Zero v' + record.version
    + (typeof minimum === 'string' && minimum ? ' · Archipelago ' + minimum + '+' : '')));
  const files = ['archipelago', 'examples'].map(role => fileFor(record, role)).filter(Boolean);
  if (!files.length) content.append(el('p', 'status', t('unavailable')));
  for (const file of files) {
    content.append(download(file, 'asset', icon('download'), el('span', '', file.name),
      el('span', 'file-size', size(file.size))));
  }
}

function notices() {
  content.append(paragraph('independent'), paragraph('rights'), el('h3', '', t('fonts')),
    el('p', '', 'DM Sans · Cormorant Garamond · SIL Open Font License 1.1'));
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
  $('#panel-title').textContent = t(page);
  content.replaceChildren();
  const screens = { remaster, archipelago, notices, platforms: chooseSystem };
  screens[page]();
}

function openPanel(name) {
  page = name;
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
  if (panel.open && ['remaster', 'archipelago'].includes(page)) {
    const focus = document.activeElement.dataset.choice;
    if (focus) redrawChoice(focus);
    else drawPanel();
  }
}

const localizeGuide = createGuide({ $, el, icon, t });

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
  localizeGuide(language);
}

for (const button of document.querySelectorAll('[data-open]')) {
  button.onclick = () => openPanel(button.dataset.open);
}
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
