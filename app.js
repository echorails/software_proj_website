const visuals = {
 fabric: '<div class="pipeline"><span>Bronze</span><i></i><span>Silver</span><i></i><span class="pending">Gold</span></div><div class="data-lines"><b></b><b></b><b></b><b></b><b></b></div>',
 gradebook: '<div class="table-art"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div>',
 mining: '<svg viewBox="0 0 500 170" fill="none"><path d="M0 140H500M0 95H500M0 50H500" stroke="currentColor" opacity=".15"/><path d="M0 130 35 115 70 124 105 80 140 95 175 65 210 78 245 30 280 60 315 55 350 75 385 42 420 55 455 20 500 35" stroke="currentColor" stroke-width="3"/><circle cx="245" cy="30" r="7" fill="currentColor"/></svg>'
};
function element(tag, className, text) {
 const node = document.createElement(tag);
 if (className) node.className = className;
 if (text !== undefined) node.textContent = text;
 return node;
}
function render(lang) {
 if (!Object.hasOwn(content, lang)) lang = 'en';
 const c = content[lang];
 const opened = [...document.querySelectorAll('.project details')].map(n => n.open);
 document.documentElement.lang = lang;
 document.title = c.title;
 document.querySelector('meta[name="description"]').content = c.description;
 document.querySelectorAll('[data-key]').forEach(n => n.textContent = c[n.dataset.key]);
 document.querySelectorAll('[data-nav]').forEach(n => n.textContent = c.nav[Number(n.dataset.nav)]);
 document.querySelector('nav').setAttribute('aria-label', c.navLabel);
 document.querySelector('.languages').setAttribute('aria-label', c.languagesLabel);
 document.querySelector('.wordmark').setAttribute('aria-label', c.name);
 document.querySelectorAll('[data-lang]').forEach(n => n.setAttribute('aria-pressed', String(n.dataset.lang === lang)));
 const projects = document.getElementById('project-list');
 projects.replaceChildren();
 c.projects.forEach((p, i) => {
  const article = element('article', 'project');
  const art = element('div', 'project-art ' + p.visual);
  art.setAttribute('aria-hidden', 'true');
  art.innerHTML = visuals[p.visual];
  const body = element('div', 'project-body');
  body.append(element('p', 'small-label', p.tag), element('h3', '', p.title), element('p', 'project-desc', p.desc));
  const stack = element('ul', 'tags');
  p.stack.forEach(s => stack.append(element('li', '', s)));
  body.append(stack);
  const details = element('details');
  details.open = opened[i] || false;
  details.append(element('summary', '', c.details), element('p', 'detail-text', p.detail), element('p', 'state', p.state));
  if (p.url) {
   const link = element('a', 'text-link', c.projectLink);
   link.href = p.url;
   details.append(link);
  }
  body.append(details);
  article.append(art, body);
  projects.append(article);
 });
 const skills = document.getElementById('skills');
 skills.replaceChildren();
 c.skills.forEach(([title, text]) => {
  const item = element('div', 'skill');
  item.append(element('h3', '', title), element('p', '', text));
  skills.append(item);
 });
 const milestones = document.getElementById('milestones');
 milestones.replaceChildren();
 c.achievements.forEach(([title, text]) => {
  const item = element('div', 'skill');
  item.append(element('h3', '', title), element('p', '', text));
  milestones.append(item);
 });
 try { localStorage.setItem('portfolio-language', lang); } catch {}
}
document.querySelectorAll('[data-lang]').forEach(n => n.addEventListener('click', () => render(n.dataset.lang)));
let language = 'ru';
try { language = localStorage.getItem('portfolio-language') || language; } catch {}
render(language);
