import { topics, searchFeatures } from './features.js';
import { glyphs, illustration } from './figures.js';

function watchSections($) {
  const header = $('header');
  const links = [...document.querySelectorAll('.main-nav a')];
  const sections = links.map(link => $(link.hash));

  function markCurrent() {
    const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
    const threshold = header.offsetHeight + Math.min(innerHeight * .27, 160);
    const current = bottom ? sections.length - 1
      : sections.findLastIndex(section => section.getBoundingClientRect().top <= threshold);
    links.forEach((link, index) => {
      if (index === current) {
        if (!link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'location');
      } else link.removeAttribute('aria-current');
    });
  }

  const observer = new ResizeObserver(() => {
    document.documentElement.style.setProperty('--bar-h', header.offsetHeight + 'px');
    markCurrent();
  });
  observer.observe(header);
  observer.observe(document.body);
  window.addEventListener('scroll', markCurrent, { passive: true });
  links.slice(1).forEach(link => link.addEventListener('click', () => {
    $(link.hash + ' h2').focus({ preventScroll: true });
  }));
}

export function createGuide({ $, el, icon, t }) {
  const section = $('#features');
  const tabs = $('.topics');
  const panel = $('#topic');
  const toggle = $('.index-toggle');
  const field = $('#filter');
  const expand = $('.expand');
  const results = $('#results');
  const landscape = $('.landscape').getAttribute('src');
  const choices = new Map(topics.map(topic => [topic, topic.initial ?? 0]));
  const rows = new Map();
  let current = topics[0];
  let showAll = false;
  let language;

  function say(pair) { return pair[language === 'es' ? 1 : 0]; }

  function button(title, className, onClick) {
    const element = el('button', className, title);
    element.type = 'button';
    element.onclick = onClick;
    return element;
  }

  function figure(topic) {
    const item = topic.example;
    const scene = el('div', 'diagram');
    const live = el('span', 'visually-hidden');
    live.setAttribute('role', 'status');
    const controls = el('div', 'demo-options');
    controls.classList.toggle('imports', topic.id === 'fighters');
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', t('demo') + ' · ' + say(item.title));

    function select(index) {
      choices.set(topic, index);
      const option = topic.options[index];
      // Only the original illustrations use markup. Search and catalog strings never enter it.
      scene.innerHTML = illustration(topic.id, index, language);
      for (const image of scene.querySelectorAll('image')) image.setAttribute('href', landscape);
      live.textContent = say(option.label) + ' · ' + say(option.description);
      [...controls.children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)));
    }
    topic.options.forEach((option, i) => controls.append(button(say(option.label), '', () => select(i))));
    select(choices.get(topic));
    return el('figure', 'spotlight', el('div', 'display-frame', scene, controls, live),
      el('figcaption', '', el('h3', '', say(item.title)),
        el('p', '', say(item.summary)), el('p', '', say(item.detail))));
  }

  // Move the same details element between views. Its native open state survives
  // filtering and language changes even before the browser dispatches toggle.
  function row(item) {
    if (!rows.has(item)) {
      const emblem = el('span', 'emblem');
      emblem.setAttribute('aria-hidden', 'true');
      emblem.innerHTML = '<svg viewBox="0 0 40 40"><path d="' + glyphs[item.icon] + '"/></svg>';
      const title = el('span', 'row-name');
      const summary = el('span', 'row-desc');
      const detail = el('p', 'explanation');
      const label = el('summary', '', emblem, el('span', 'row-copy', title, summary), el('span', 'plus'));
      rows.set(item, { element: el('details', 'guide-row', label, detail), title, summary, detail });
    }
    const row = rows.get(item);
    row.title.textContent = say(item.title);
    row.summary.textContent = say(item.summary);
    row.detail.textContent = say(item.detail);
    return row.element;
  }

  function focusGuide(element) {
    section.scrollIntoView({ block: 'start', behavior: 'instant' });
    element.focus({ preventScroll: true });
  }

  function selectTopic(topic) {
    current = topic;
    const index = topics.indexOf(topic);
    [...tabs.children].forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tabs.children[index].id);
    panel.replaceChildren(figure(topic), el('div', 'guide-list', ...topic.items.map(row)));

    function neighbor(direction) {
      const next = (index + direction + topics.length) % topics.length;
      const back = direction < 0;
      const link = button(say(topics[next].title), 'neighbor', () => {
        selectTopic(topics[next]);
        focusGuide(tabs.children[next]);
      });
      link.setAttribute('aria-label', t(back ? 'previousTopic' : 'nextTopic') + ' · ' + link.textContent);
      if (back) link.prepend(icon('arrow'));
      else link.append(icon('arrow'));
      return link;
    }
    const number = n => String(n).padStart(2, '0');
    const count = el('span', 'topic-number', number(index + 1) + '  /  ' + number(topics.length));
    $('.topic-nav').replaceChildren(neighbor(-1), count, neighbor(1));
  }

  function renderTabs() {
    tabs.setAttribute('aria-label', t('topics'));
    tabs.replaceChildren(...topics.map((topic, i) => {
      const tab = button(say(topic.title), 'topic-tab', () => selectTopic(topic));
      tab.id = 't-' + topic.id;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', 'topic');
      tab.onkeydown = event => {
        const n = topics.length;
        const keys = { Home: 0, End: n - 1, ArrowLeft: (i + n - 1) % n, ArrowRight: (i + 1) % n };
        if (!Object.hasOwn(keys, event.key)) return;
        event.preventDefault();
        const next = keys[event.key];
        selectTopic(topics[next]);
        tabs.children[next].focus();
      };
      return tab;
    }));
    selectTopic(current);
  }

  function updateExpand() {
    expand.hidden = !results.childElementCount;
    expand.textContent = t(results.querySelector('details:not([open])') ? 'expand' : 'collapse');
  }

  function search() {
    const groups = searchFeatures(field.value);
    let count = 0;
    results.replaceChildren(...groups.map(({ topic, matches }) => {
      const heading = el('div', 'result-title', el('h3', '', say(topic.title)));
      if (matches.includes(topic.example)) {
        const show = button(t('see'), 'see', () => {
          current = topic;
          switchView(false, true);
        });
        show.append(icon('arrow'));
        show.setAttribute('aria-label', t('see') + ' · ' + say(topic.example.title));
        heading.append(show);
      }
      count += matches.length;
      return el('section', 'result-group', heading, el('div', 'guide-list', ...matches.map(row)));
    }));
    $('.matched').textContent = count ? t(count === 1 ? 'single' : 'count', count) : t('none');
    updateExpand();
  }

  function switchView(all, moveFocus = false) {
    showAll = all;
    toggle.setAttribute('aria-expanded', String(all));
    toggle.replaceChildren(icon(all ? 'close' : 'search-ico'), el('span', '', t(all ? 'byTopic' : 'browse')));
    $('#topics').hidden = all;
    $('#all-features').hidden = !all;
    if (all) search();
    else {
      results.replaceChildren();
      renderTabs();
    }
    if (moveFocus) focusGuide(all ? field : tabs.children[topics.indexOf(current)]);
  }

  watchSections($);
  $('#about').style.setProperty('--valley', 'url("' + landscape + '")');
  toggle.hidden = false;
  toggle.onclick = () => {
    field.value = '';
    switchView(!showAll, true);
  };
  field.oninput = search;
  field.onkeydown = event => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    if (field.value) {
      field.value = '';
      search();
    } else switchView(false, true);
  };
  results.addEventListener('toggle', updateExpand, true);
  expand.onclick = () => {
    const open = !!results.querySelector('details:not([open])');
    for (const details of results.querySelectorAll('details')) details.open = open;
    updateExpand();
  };

  return function localizeGuide(locale) {
    language = locale;
    field.placeholder = t('search');
    field.setAttribute('aria-label', t('search'));
    switchView(showAll);
  };
}
