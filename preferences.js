// Загружаем до первого кадра. Определяем регион локально, без запросов к сторонним сервисам.
function preference(key, choices, fallback) {
  try {
    const saved = localStorage.getItem('arsen-services-' + key);
    if (choices.includes(saved)) return saved;
  } catch { /* Хранилище может быть недоступно при локальном просмотре. */ }
  return fallback;
}
function remember(key, value) {
  try { localStorage.setItem('arsen-services-' + key, value); } catch { /* Необязательно. */ }
}
function defaultMarket() {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (!zone || zone === 'UTC') return navigator.language.startsWith('ru') ? 'ru' : 'world';
  const russianZones = [
    'Europe/Kaliningrad', 'Europe/Moscow', 'Europe/Kirov', 'Europe/Volgograd',
    'Europe/Astrakhan', 'Europe/Saratov', 'Europe/Ulyanovsk', 'Europe/Samara',
    'Asia/Yekaterinburg', 'Asia/Omsk', 'Asia/Novosibirsk', 'Asia/Novokuznetsk',
    'Asia/Tomsk', 'Asia/Barnaul', 'Asia/Krasnoyarsk', 'Asia/Irkutsk', 'Asia/Chita',
    'Asia/Yakutsk', 'Asia/Khandyga', 'Asia/Vladivostok', 'Asia/Ust-Nera',
    'Asia/Sakhalin', 'Asia/Magadan', 'Asia/Srednekolymsk', 'Asia/Kamchatka', 'Asia/Anadyr'
  ];
  return russianZones.includes(zone) ? 'ru' : 'world';
}
const root = document.documentElement;
const regionGuess = defaultMarket();
let market = preference('region', ['ru', 'world'], regionGuess);
let english = preference('language', ['ru', 'en'],
  navigator.language.startsWith('ru') || regionGuess === 'ru' ? 'ru' : 'en') === 'en';
root.lang = english ? 'en' : 'ru';
function setTheme(theme) {
  root.dataset.theme = theme;
  document.querySelector('meta[name=theme-color]').content = theme === 'dark' ? '#1b1b19' : '#f8f7f3';
}
setTheme(preference('theme', ['dark', 'light'],
  matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
