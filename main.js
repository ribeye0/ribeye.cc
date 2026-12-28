const language = document.querySelector('.language');
const filters = document.querySelector('.filters');
const buttons = filters.querySelectorAll('button');
const projects = [...document.querySelectorAll('article[data-category]')];
const statusLine = document.querySelector('[role="status"]');
const description = document.querySelector('meta[name="description"]');
const originalTitle = document.title;
const originalDescription = description.content;
const text = [...document.querySelectorAll('[data-en]')].map(node => [node, node.textContent]);
const labels = [...document.querySelectorAll('[data-label-en]')].map(node => [node, node.ariaLabel]);

const localizedLinks = [...document.querySelectorAll('[data-href-en]')].map(node => [node, node.href]);

function setLanguage(english) {
  document.documentElement.lang = english ? 'en' : 'zh-Hant';
  document.title = english ? 'ribeye0 — Open-source projects' : originalTitle;
  description.content = english ? 'Open-source tools by ribeye0 for Japanese audio, subtitles, anime and games.' : originalDescription;
  for (const [node, zh] of text) node.textContent = english ? node.dataset.en : zh;
  for (const [node, zh] of labels) node.ariaLabel = english ? node.dataset.labelEn : zh;
  for (const [node, zh] of localizedLinks) node.href = english ? node.dataset.hrefEn : zh;
  language.querySelector('span').textContent = english ? '中文' : 'EN';
  language.ariaLabel = english ? '切換至繁體中文' : 'Switch to English';
  language.lang = english ? 'zh-Hant' : 'en';
  statusLine.textContent = '';
}

language.addEventListener('click', () => {
  const english = document.documentElement.lang !== 'en';
  setLanguage(english);
  const url = new URL(location.href);
  if (english) url.searchParams.set('lang', 'en');
  else url.searchParams.delete('lang');
  if (url.protocol !== 'file:') history.replaceState(null, '', url);
});
setLanguage(new URLSearchParams(location.search).get('lang') === 'en');
language.hidden = false;

for (const button of buttons) {
  button.addEventListener('click', () => {
    for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
    const type = button.dataset.type;
    for (const project of projects) {
      project.hidden = type !== 'all' && project.dataset.category !== type;
    }
    const count = projects.filter(project => !project.hidden).length;
    statusLine.textContent = document.documentElement.lang === 'en'
      ? count + (count === 1 ? ' project' : ' projects')
      : '顯示 ' + count + ' 個專案';
  });
}
filters.hidden = false;

const navLinks = document.querySelectorAll('nav a');
function updateNav() {
  const current = scrollY < 1 ? '#home' : location.hash;
  for (const link of navLinks) {
    if (link.hash === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('hashchange', updateNav);
addEventListener('scroll', updateNav, {passive: true});
updateNav();
