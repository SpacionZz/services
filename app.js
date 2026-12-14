const $ = selector => document.querySelector(selector);
const tr = (ru, en) => english ? en : ru;
const local = item => english ? item.en : item;
const rate = (rub, usd) => market === 'ru' ? rub : usd;
const base = item => rate(item.price, item.usd);
const money = value => rate(new Intl.NumberFormat('ru-RU').format(value) + ' ₽',
  new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', maximumFractionDigits:0}).format(value));
const price = item => tr('от ', 'from ') + money(base(item)) + (item.unit ? ' / ' + local(item).unit : '');
const icon = id => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;
const services = catalog.flatMap(category => category.items);
const portfolio = 'https://spacionzz.github.io/';
const projects = { portfolio: ['Моё портфолио','My portfolio'], mancars: ['ManCars','ManCars'], thailand: ['Таиланд и Турция','Thailand & Turkey'], pulse: ['Pulse','Pulse'] };
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const scrollToBlock = el => el.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth', block: 'start' });

// Меняем только текст и подписи. Введённые данные, фокус и открытые вопросы сохраняются.
const translations = [];
for (const el of document.querySelectorAll('[data-en]')) {
  const nodes = [...el.childNodes].filter(n => n.nodeType === Node.TEXT_NODE && n.data.trim());
  for (const [i, node] of nodes.entries()) {
    const ru = node.data;
    const en = i === 0 ? el.dataset.en : el.dataset.enAfter;
    if (en !== undefined) translations.push(() => {
      node.data = tr(ru, ru.replace(ru.trim(), en));
    });
  }
}
for (const attr of ['alt', 'placeholder', 'aria-label', 'content']) {
  for (const el of document.querySelectorAll('[data-en-' + attr + ']')) {
    const ru = el.getAttribute(attr);
    translations.push(() => el.setAttribute(attr, tr(ru, el.getAttribute('data-en-' + attr))));
  }
}
function preferenceLabels() {
  const dark = root.dataset.theme === 'dark';
  const themeName = dark ? tr('Включить светлую тему', 'Switch to light mode') : tr('Включить тёмную тему', 'Switch to dark mode');
  $('#theme').title = themeName;
  $('#theme').setAttribute('aria-label', themeName);
  $('#lang').setAttribute('aria-label', tr('Switch to English', 'Переключить на русский'));
  $('#currency').textContent = rate('RUB', 'USD');
  $('#market').value = market;
  $('#market').title = tr('Регион цен', 'Pricing region') + ' · ' + $('#market').selectedOptions[0].textContent;
}
$('#theme').onclick = () => {
  setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  remember('theme', root.dataset.theme);
  preferenceLabels();
};
$('#lang').onclick = () => {
  english = !english;
  root.lang = tr('ru', 'en');
  remember('language', root.lang);
  render();
};
$('#market').onchange = e => {
  market = e.target.value;
  remember('region', market);
  render();
};

// Линии за портретом повторяют мотив с главного экрана портфолио.
$('.orbit').innerHTML = Array.from({length: 23}, (_, i) =>
  `<ellipse cx="170" cy="71" rx="${156 - i * 1.65}" ry="${36 + i * .55}" transform="rotate(${-18 + i * 1.37} 170 71)"/>`
).join('');

const burger = $('.burger');
function menu(open) {
  burger.setAttribute('aria-expanded', open);
  $('#nav').classList.toggle('open', open);
}
burger.onclick = () => menu(burger.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', event => {
  if (!burger.contains(event.target)) menu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('#nav').classList.contains('open')) {
    menu(false);
    burger.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.mast')) menu(false);
});

const chooser = $('#service');
const panel = $('#catalog');
const grid = $('.directions');
const narrow = matchMedia('(max-width: 760px)');
const siteTypes = catalog[0].items.filter(item => item.pages);
const estimate = $('#estimate');
const buttons = catalog.map((group, i) => {
  const btn = document.createElement('button');
  btn.className = 'direction theme-' + i;
  btn.setAttribute('aria-controls', 'catalog');
  btn.setAttribute('aria-expanded', 'false');
  grid.append(btn);
  return btn;
});

function render() {
  const chosen = chooser.value;
  const kindId = estimate.elements.kind?.value || 'landing';
  translations.forEach(translate => translate());
  preferenceLabels();
  chooser.querySelectorAll('optgroup').forEach(el => el.remove());
  catalog.forEach((group, i) => {
    const options = document.createElement('optgroup');
    options.label = local(group).name;
    group.items.forEach(item => options.append(new Option(local(item).title, item.id)));
    chooser.append(options);
    buttons[i].innerHTML = `
      <span class="index"><b>0${i + 1}</b><i></i>${group.items.length} ${tr('услуг','services')}</span>
      <span class="turn">${icon('arrow')}</span>
      <span aria-hidden="true" class="object"></span>
      <span class="direction-name">${local(group).name}</span>
      <span class="description">${local(group).description}</span>`;
    if (buttons[i].getAttribute('aria-expanded') === 'true') {
      const current = panel.querySelector('details[open] [data-choose]')?.dataset.choose;
      drawPanel(i);
      if (current) panel.querySelector('[data-choose="' + current + '"]').closest('details').open = true;
    }
  });
  chooser.value = chosen;
  const typeNames = tr(['Визитка', 'Лендинг', 'Многостраничный', 'Портфолио'],
    ['Basic site', 'Landing page', 'Multi-page', 'Portfolio']);
  $('.types').innerHTML = siteTypes.map((item, i) =>
    `<label><input type="radio" name="kind" value="${item.id}" ${item.id === 'landing' ? 'checked' : ''}>${typeNames[i]}</label>`
  ).join('');
  estimate.elements.kind.value = kindId;
  estimate.querySelectorAll('[name=extra]').forEach(input => {
    input.nextElementSibling.textContent = '+' + money(rate(+input.value, +input.dataset.usd));
  });
  resetStatus();
  update();
}

function exampleLink(id) {
  if (!id) return '';
  const url = portfolio + (id === 'portfolio' ? '' : '#project/' + id);
  const image = id === 'portfolio' ? 'arsen.jpg' : id + '-cover.webp';
  return `<a class="example-link" href="${url}" target="_blank" rel="noopener">
    <img alt="" loading="lazy" src="assets/${image}">${tr(...projects[id])} ${icon('arrow')}</a>`;
}
function row(item) {
  return `<details name="price">
    <summary><span>${local(item).title}</span><span class="cost">${price(item)}</span>${icon('plus')}</summary>
    <div class="detail">
      <div><p>${local(item).scope}</p><p class="sample"><b>${tr("Пример задачи.", "Example.")}</b> ${local(item).example}</p>${exampleLink(item.project)}</div>
      <div class="row-actions">
        <button class="button" data-choose="${item.id}">${tr("Обсудить в Telegram", "Discuss on Telegram")} ${icon('arrow')}</button>
        ${item.pages ? `<button class="under" data-calc="${item.id}">${tr("Рассчитать стоимость", "Get an estimate")}</button>` : ''}
      </div>
    </div>
  </details>`;
}

function placePanel() {
  const active = buttons.find(btn => btn.getAttribute('aria-expanded') === 'true');
  if (active && narrow.matches) active.after(panel);
  else grid.after(panel);
}
narrow.addEventListener('change', placePanel);

const films = {
  zelo: { title: 'ZÉLO', label: ['Апельсиновая газировка ZÉLO. Открой лето!', 'ZÉLO orange soda. Open up summer!'] },
  vyra: { title: 'VYRA H1', label: ['Наушники VYRA H1. В своём ритме.', 'VYRA H1 headphones. Find your rhythm.'] }
};

function filmDemos() {
  return '<div class="film-demos">' + Object.entries(films).map(([id, film]) => `
    <button class="film-demo" type="button" data-film="${id}" aria-haspopup="dialog">
      <img src="assets/${id}-cover.webp" alt="">
      <span>${film.title} <small>${tr('Смотреть 3D-ролик · 10 сек', 'Play concept ad · 10 sec')}</small></span>
      <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 4 20 12 7 20Z" fill="currentColor"/></svg>
    </button>`).join('') + '</div>';
}

function drawPanel(i) {
  const group = catalog[i];
  const demo = group.items.some(item => item.id === 'video') ? filmDemos() : '';
  panel.innerHTML = `<div class="section-top"><h2>${local(group).name}</h2>
    <button class="close" aria-label="${tr('Свернуть услуги','Close services')}">${icon('plus')}</button></div>
    ${demo}
    ${group.items.map(row).join('')}`;
  panel.querySelector('.close').onclick = () => {
    buttons[i].click();
    buttons[i].focus({ preventScroll: true });
    scrollToBlock(buttons[i]);
  };
}

buttons.forEach((btn, i) => {
  btn.onclick = () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    buttons.forEach(b => b.setAttribute('aria-expanded', open && b === btn));
    panel.hidden = !open;
    placePanel();
    if (!open) return;
    drawPanel(i);
    scrollToBlock(panel);
  };
});
panel.addEventListener('click', event => {
  const btn = event.target.closest('button');
  if (!btn) return;
  if (btn.dataset.choose) {
    chooser.value = btn.dataset.choose;
    clearQuote();
    scrollToBlock($('#contact'));
    chooser.focus({preventScroll: true});
  }
  if (btn.dataset.calc) {
    estimate.elements.kind.value = btn.dataset.calc;
    changeType();
    scrollToBlock($('#calculator'));
  }
});

const pages = $('#pages');
const kind = () => siteTypes.find(item => item.id === estimate.elements.kind.value);
const adjustPages = () => Math.min(+pages.max, Math.max(+pages.min, Math.round(pages.valueAsNumber || +pages.min)));
const discount = 0.25;
const rush = 0.30;
let calculation;
let useCalculation = false;

function changeType() {
  pages.min = kind().id === 'multi' ? 2 : 1;
  pages.value = kind().pages;
  update();
}
function update() {
  const item = kind();
  const count = adjustPages();
  const data = new FormData(estimate);
  const design = data.get('design') === 'ready';
  const copy = data.get('copy') === 'write';
  const fast = data.get('speed') === 'fast';
  const lines = [[local(item).title, base(item)]];
  const additional = Math.max(0, count - item.pages);
  const extraPage = rate(3500, 45);
  const copyPerPage = rate(1500, 20);
  $('#included').textContent = tr(`Включено ${item.pages} стр. · далее +${money(extraPage)}`,
    `${item.pages} included · +${money(extraPage)} per extra page`);
  $('#minus').disabled = count <= +pages.min;
  $('#more').disabled = count >= +pages.max;
  if (additional) lines.push([tr('Доп. страницы × ', 'Extra pages × ') + additional, extraPage * additional]);
  if (design) lines.push([tr('Готовый макет (−25% базы)', 'Design supplied (−25% of base)'), -Math.round(base(item) * discount)]);
  if (copy) lines.push([tr('Тексты × ', 'Copywriting × ') + count, count * copyPerPage]);
  estimate.querySelectorAll('[name=extra]:checked').forEach(input => {
    lines.push([input.nextSibling.textContent.trim(), rate(+input.value, +input.dataset.usd)]);
  });
  const sum = () => lines.reduce((total, [, value]) => total + value, 0);
  if (fast) lines.push([tr('Срочность (+30%)','Rush fee (+30%)'), Math.round(sum() * rush)]);
  const total = money(sum());
  $('#total').textContent = total;
  $('#breakdown').innerHTML = lines.map(([title, amount]) =>
    `<div><span>${title}</span> <b>${money(amount)}</b></div>`).join('');
  const summary = tr(
    `Страниц — ${count}. ${design ? 'Есть макет' : 'Нужен дизайн с нуля'}. ${copy ? 'Нужны тексты' : 'Есть свои тексты'}. ${fast ? 'Проект срочный' : 'Без спешки'}.`,
    `Pages — ${count}. ${design ? 'I have a design' : 'I need a new design'}. ${copy ? 'I need copywriting' : 'I have the copy'}. ${fast ? 'Rush delivery' : 'Standard timeline'}.`
  );
  calculation = {
    item, total, count,
    body: [summary, ...lines.map(([title, amount]) => title + '   ' + money(amount)),
      tr('Предварительно — ', 'Estimate — ') + total].join('\n')
  };
  if (useCalculation) showQuote();
}
$('#more').onclick = () => { pages.value = Math.min(+pages.max, adjustPages() + 1); update(); };
$('#minus').onclick = () => { pages.value = Math.max(+pages.min, adjustPages() - 1); update(); };
pages.onchange = () => { pages.value = adjustPages(); update(); };
estimate.oninput = event => event.target.name === 'kind' ? changeType() : update();
estimate.onreset = () => setTimeout(changeType);
estimate.onsubmit = event => {
  event.preventDefault();
  showQuote();
  scrollToBlock($('#contact'));
  chooser.focus({preventScroll: true});
};

const request = $('#request');
const quote = $('#quote');
const hint = $('#status').textContent;
function resetStatus() {
  $('#fallback').hidden = true;
  $('#status').textContent = tr(hint, $('#status').dataset.en);
}
function showQuote() {
  useCalculation = true;
  chooser.value = calculation.item.id;
  quote.hidden = false;
  const {count, total} = calculation;
  const label = tr(`Расчёт на ${total} · ${count} стр.`, `Estimate ${total} · ${count} ${count === 1 ? 'page' : 'pages'}`);
  quote.innerHTML = `<div><b>${label}</b>
    <a class="under" href="#calculator">${tr('Изменить','Edit')}</a></div>
    <button type="button" aria-label="${tr('Убрать расчёт', 'Remove estimate')}" class="close">${icon('plus')}</button>`;
  quote.querySelector('button').onclick = clearQuote;
  resetStatus();
}
function clearQuote() {
  useCalculation = false;
  quote.hidden = true;
  resetStatus();
}
chooser.onchange = clearQuote;
request.oninput = resetStatus;
function draft() {
  const name = $('#name').value.trim();
  const service = services.find(item => item.id === chooser.value);
  const parts = [tr('Арсен, здравствуйте!', 'Hi Arsen!') + (name ? tr(' Меня зовут ', ' My name is ') + name + '.' : '')];
  if (useCalculation) parts.push(tr('Хочу обсудить проект. Прикладываю расчёт с сайта.', 'I’d like to discuss a project. Here’s the estimate from your site.'), calculation.body);
  else if (service) parts.push(tr(`Интересует услуга «${service.title}»`, `I’m interested in ${service.en.title}`) + ` (${price(service)}).`);
  else parts.push(tr('Хочу обсудить проект.', 'I’d like to discuss a project.'));
  parts.push($('#message').value.trim());
  return parts.filter(Boolean).join('\n\n');
}
request.onsubmit = event => {
  event.preventDefault();
  window.open('https://t.me/Spacion?text=' + encodeURIComponent(draft()), '_blank', 'noopener,noreferrer');
  $('#status').textContent = tr('Отправьте черновик в Telegram. Если он не открылся, скопируйте заявку и вставьте в чат с @Spacion.',
    'Send your draft in Telegram. If the chat did not open, copy the enquiry and paste it into a chat with @Spacion.');
};
$('#copy').onclick = async () => {
  const text = draft();
  try {
    await navigator.clipboard.writeText(text);
    $('#status').textContent = tr('Заявка скопирована. Вставьте её в чат с @Spacion.', 'Copied. Paste your enquiry into the chat with @Spacion.');
  } catch {
    const box = $('#fallback');
    box.value = text;
    box.hidden = false;
    box.select();
    $('#status').textContent = tr('Скопируйте выделенный текст и вставьте в чат с @Spacion.', 'Copy the selected text and paste it into the chat with @Spacion.');
  }
};
const film = $('#film');
const player = film.querySelector('video');
document.addEventListener('click', event => {
  const id = event.target.closest('[data-film]')?.dataset.film;
  if (!id || !films[id]) return;
  const url = `assets/${id}.mp4`;
  player.setAttribute('aria-label', tr(...films[id].label));
  player.poster = `assets/${id}-poster.webp`;
  player.querySelector('a').href = url;
  if (player.getAttribute('src') !== url) player.src = url;
  film.showModal();
  player.currentTime = 0;
  player.play().catch(() => { /* Native controls remain available if playback is blocked. */ });
});
film.querySelector('button').onclick = () => film.close();
film.addEventListener('click', event => {
  if (event.target === film) film.close();
});
film.addEventListener('close', () => player.pause());
render();
