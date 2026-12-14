import { SITE, SERVICES, CATEGORIES } from './data.mjs';

export const VERSION = '1';
export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const uah = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

// Контекст сторінки: root — відносний префікс до кореня сайту
let ROOT = './';
export const setRoot = (r) => { ROOT = r; };
export const href = (p = '') => (p === '' ? (ROOT === './' ? './' : ROOT) : ROOT + p);
export const asset = (p) => ROOT + 'assets/' + p;

export const icon = (name, cls = '') =>
  `<svg class="i ${cls}" aria-hidden="true" focusable="false"><use href="${asset('icons.svg')}#i-${name}"></use></svg>`;

export const svcUrl = (slug) => href(`posluhy/${slug}/`);
export const svcBySlug = (slug) => SERVICES.find((s) => s.slug === slug);
const PHONE = SITE.phones[0];

export const NAV = [
  { id: 'services', label: 'Послуги', url: 'posluhy/', mega: true },
  { id: 'prices', label: 'Ціни', url: 'tsiny/' },
  { id: 'fleet', label: 'Буси та вантажівки', url: 'busy/', sub: [
    { label: 'Буси та мікроавтобуси', url: 'busy/', icon: 'bus', text: 'Sprinter, Crafter, Transporter, Master' },
    { label: 'Вантажівки та тахографи', url: 'vantazhivky/', icon: 'truck', text: 'Від 5 до 20 тонн, причепи' },
  ] },
  { id: 'benefits', label: 'Вигоди', url: 'kredyt/', sub: [
    { label: 'Ремонт у кредит', url: 'kredyt/', icon: 'card', text: 'До 100 000 грн, до 10 місяців' },
    { label: 'Програма лояльності', url: 'bonusy/', icon: 'gift', text: '3% бонусами з кожного чека' },
  ] },
  { id: 'about', label: 'Про СТО', url: 'pro-nas/' },
  { id: 'contacts', label: 'Контакти', url: 'kontakty/' },
];

export function btn(label, { href: h, cls = 'btn--primary', ic = 'arrow', attrs = '', book } = {}) {
  const inner = `<span>${label}</span>${ic ? icon(ic, 'btn__ic') : ''}`;
  if (book !== undefined) {
    return `<button type="button" class="btn ${cls}" data-book${book ? ` data-service="${esc(book)}"` : ''} ${attrs}>${inner}</button>`;
  }
  return `<a class="btn ${cls}" href="${h}" ${attrs}>${inner}</a>`;
}

export const phoneLink = (cls = '', p = PHONE) =>
  `<a class="${cls}" href="tel:${p.tel}" data-track="phone">${p.display}</a>`;

function logo() {
  return `<a class="logo" href="${href('')}" aria-label="СТО Автопан — на головну">
    <span class="logo__word">АВТОПАН</span>
    <span class="logo__sub">Bosch Car Service</span>
  </a>`;
}

function megaMenu() {
  const cols = CATEGORIES.map((c) => {
    const items = SERVICES.filter((s) => s.cat === c.id)
      .map((s) => `<li><a href="${svcUrl(s.slug)}">${esc(s.name)}</a></li>`).join('');
    return `<div class="mega__col"><p class="mega__cat">${icon(c.icon)}${esc(c.name)}</p><ul>${items}</ul></div>`;
  }).join('');
  return `<div class="mega" id="mega-services">
    <div class="container mega__inner">
      <div class="mega__grid">${cols}</div>
      <aside class="mega__aside">
        <p class="mega__aside-title">Не знаєте, що зламалося?</p>
        <p>Почніть з комп'ютерної діагностики — майстер знайде причину і погодить з вами вартість ремонту.</p>
        ${btn('Записатися на діагностику', { book: "Комп'ютерна діагностика", cls: 'btn--primary btn--block' })}
        <a class="link-arrow" href="${href('posluhy/')}">Усі послуги ${icon('arrow')}</a>
      </aside>
    </div>
  </div>`;
}

function header(active) {
  const items = NAV.map((n) => {
    const cur = n.id === active ? ' aria-current="page"' : '';
    if (n.mega) {
      return `<li class="nav__item nav__item--mega">
        <a class="nav__link" href="${href(n.url)}"${cur}>${n.label}</a>
        <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="mega-services" aria-label="Показати всі послуги">${icon('chevron')}</button>
        ${megaMenu()}
      </li>`;
    }
    if (n.sub) {
      const sub = n.sub.map((s) => `<li><a href="${href(s.url)}">${icon(s.icon)}<span><b>${s.label}</b><small>${s.text}</small></span></a></li>`).join('');
      const id = `sub-${n.id}`;
      return `<li class="nav__item nav__item--drop">
        <a class="nav__link" href="${href(n.url)}"${cur}>${n.label}</a>
        <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="${id}" aria-label="Відкрити підменю «${n.label}»">${icon('chevron')}</button>
        <ul class="drop" id="${id}">${sub}</ul>
      </li>`;
    }
    return `<li class="nav__item"><a class="nav__link" href="${href(n.url)}"${cur}>${n.label}</a></li>`;
  }).join('');

  return `<a class="skip" href="#main">Перейти до змісту</a>
<div class="topbar">
  <div class="container topbar__inner">
    <a class="topbar__addr" href="${SITE.kyiv.map}" target="_blank" rel="noopener">${icon('pin')}${SITE.kyiv.full}</a>
    <span class="topbar__hours" data-open-status>${icon('clock')}<span>${SITE.hours.weekdays}, ${SITE.hours.weekend}</span></span>
    <a class="topbar__lviv" href="${href('kontakty/')}#lviv">СТО у Львові ${icon('arrow-up-right')}</a>
  </div>
</div>
<header class="header" data-header>
  <div class="container header__inner">
    ${logo()}
    <nav class="nav" aria-label="Головне меню" id="site-nav" data-nav>
      <ul class="nav__list">${items}</ul>
      <div class="nav__mobile-extra">
        ${btn('Записатися на сервіс', { book: '', cls: 'btn--primary btn--block btn--lg' })}
        <div class="nav__phones">${SITE.phones.map((p) => `<a href="tel:${p.tel}" data-track="phone"><small>${p.label}</small>${p.display}</a>`).join('')}</div>
        <p class="nav__hours">${SITE.hours.weekdays}<br>${SITE.hours.weekend}</p>
      </div>
    </nav>
    <div class="header__actions">
      <a class="header__phone" href="tel:${PHONE.tel}" data-track="phone"><small data-open-label>Запис на сервіс</small><span>${PHONE.display}</span></a>
      ${btn('Записатися', { book: '', cls: 'btn--primary header__cta', ic: null })}
      <a class="header__call" href="tel:${PHONE.tel}" aria-label="Зателефонувати" data-track="phone">${icon('phone')}</a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Відкрити меню" data-burger><span></span><span></span><span></span></button>
    </div>
  </div>
</header>`;
}

export function serviceOptions(selected = '') {
  return CATEGORIES.map((c) => `<optgroup label="${esc(c.name)}">${SERVICES.filter((s) => s.cat === c.id)
    .map((s) => `<option${s.name === selected ? ' selected' : ''}>${esc(s.name)}</option>`).join('')}</optgroup>`).join('') +
    `<optgroup label="Комерційний транспорт"><option>Ремонт буса</option><option>Ремонт вантажівки</option><option>Тахограф</option></optgroup>`;
}

// Універсальна форма заявки
export function leadForm({ id, title, compact = false, service = '', submit = 'Надіслати заявку', dark = false, source = 'form' } = {}) {
  return `<form class="lead-form${compact ? ' lead-form--compact' : ''}${dark ? ' lead-form--dark' : ''}" data-lead-form data-source="${source}" novalidate>
    ${title ? `<p class="lead-form__title">${title}</p>` : ''}
    <div class="field">
      <label for="${id}-name">Ваше ім'я</label>
      <input id="${id}-name" name="name" type="text" autocomplete="given-name" placeholder="Як до вас звертатися" maxlength="60">
    </div>
    <div class="field">
      <label for="${id}-phone">Телефон <span aria-hidden="true">*</span></label>
      <input id="${id}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+38 (0__) ___-__-__" required data-phone aria-describedby="${id}-phone-err">
      <span class="field__err" id="${id}-phone-err" role="alert"></span>
    </div>
    ${compact ? '' : `<div class="field">
      <label for="${id}-service">Послуга</label>
      <div class="select"><select id="${id}-service" name="service"><option value="">Потрібна консультація</option>${serviceOptions(service)}</select>${icon('chevron')}</div>
    </div>
    <div class="field">
      <label for="${id}-car">Марка і модель авто</label>
      <input id="${id}-car" name="car" type="text" placeholder="Напр., Škoda Octavia 2017" maxlength="80">
    </div>`}
    <button class="btn btn--primary btn--block btn--lg" type="submit"><span>${submit}</span>${icon('arrow', 'btn__ic')}</button>
    <p class="lead-form__note">Менеджер передзвонить у робочий час і підбере зручний час візиту. Натискаючи кнопку, ви погоджуєтеся на обробку персональних даних.</p>
    <div class="lead-form__success" hidden>
      <span class="lead-form__success-ic">${icon('check')}</span>
      <p class="lead-form__success-title">Заявку прийнято</p>
      <p>Ми передзвонимо найближчим часом. Якщо питання термінове — телефонуйте: ${phoneLink()}</p>
    </div>
  </form>`;
}

function bookingModal() {
  return `<dialog class="modal" id="booking" aria-labelledby="booking-title" data-modal>
  <div class="modal__box">
    <button class="modal__close" type="button" aria-label="Закрити" data-modal-close>${icon('close')}</button>
    <div class="modal__head">
      <p class="eyebrow">Запис на сервіс</p>
      <h2 class="modal__title" id="booking-title">Залиште заявку — передзвонимо і підберемо час</h2>
      <ul class="modal__points">
        <li>${icon('check')}Спочатку діагностика і погоджена вартість</li>
        <li>${icon('check')}Гарантія на всі роботи</li>
      </ul>
    </div>
    ${leadForm({ id: 'm', submit: 'Записатися', source: 'modal' })}
  </div>
</dialog>`;
}

function footer() {
  const svcLinks = SERVICES.filter((s) => s.popular).slice(0, 8).map((s) => `<li><a href="${svcUrl(s.slug)}">${esc(s.name)}</a></li>`).join('');
  return `<footer class="footer">
  <div class="container">
    <div class="footer__cta">
      <p class="footer__cta-title">Потрібен сервіс? <span>Запишіться — це займе хвилину.</span></p>
      <div class="footer__cta-actions">
        ${btn('Записатися на сервіс', { book: '', cls: 'btn--primary btn--lg' })}
        ${phoneLink('footer__cta-phone')}
      </div>
    </div>
    <div class="footer__grid">
      <div class="footer__brand">
        ${logo()}
        <p>Мультибрендова СТО повного циклу у Києві. На ринку з осені ${SITE.since} року, з ${SITE.boschSince} — партнер Бош Авто Сервіс.</p>
        <div class="footer__social">${SITE.social.map((s) => `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name}">${icon(s.icon)}</a>`).join('')}</div>
      </div>
      <div>
        <p class="footer__h">Послуги</p>
        <ul class="footer__list">${svcLinks}<li><a href="${href('posluhy/')}">Усі послуги →</a></li></ul>
      </div>
      <div>
        <p class="footer__h">Компанія</p>
        <ul class="footer__list">
          <li><a href="${href('tsiny/')}">Ціни</a></li>
          <li><a href="${href('busy/')}">Буси та мікроавтобуси</a></li>
          <li><a href="${href('vantazhivky/')}">Вантажівки та тахографи</a></li>
          <li><a href="${href('kredyt/')}">Ремонт у кредит</a></li>
          <li><a href="${href('bonusy/')}">Програма лояльності</a></li>
          <li><a href="${href('pro-nas/')}">Про СТО</a></li>
          <li><a href="${href('pro-nas/')}#vakansii">Вакансії</a></li>
          <li><a href="${href('faq/')}">Питання та відповіді</a></li>
        </ul>
      </div>
      <div class="footer__contacts">
        <p class="footer__h">Київ, Борщагівка</p>
        <address>
          <a href="${SITE.kyiv.map}" target="_blank" rel="noopener">${SITE.kyiv.address}</a>
          ${SITE.phones.map((p) => `<a href="tel:${p.tel}" data-track="phone">${p.display}</a>`).join('')}
          <a href="mailto:${SITE.email}">${SITE.email}</a>
        </address>
        <p class="footer__hours">${SITE.hours.weekdays}<br>${SITE.hours.weekend}<br><small>${SITE.hours.note}</small></p>
        <p class="footer__h footer__h--sp">Львів, Сигнівка</p>
        <address>
          <span>${SITE.lviv.address}</span>
          <a href="tel:${SITE.lviv.phone.tel}" data-track="phone">${SITE.lviv.phone.display}</a>
        </address>
      </div>
    </div>
    <div class="footer__bottom">
      <p>© ${SITE.since}–<span data-year>2026</span> СТО Автопан. Bosch Car Service — торговельна марка Robert Bosch GmbH.</p>
      <a href="#top" class="footer__up">Нагору ↑</a>
    </div>
  </div>
</footer>
<div class="mbar" data-mbar>
  <a class="mbar__call" href="tel:${PHONE.tel}" data-track="phone">${icon('phone')}<span>Подзвонити</span></a>
  <button class="mbar__book" type="button" data-book>${icon('calendar')}<span>Записатися</span></button>
</div>`;
}

function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    name: 'СТО Автопан — Bosch Car Service',
    url: SITE.url + '/',
    telephone: SITE.phones[0].tel,
    email: SITE.email,
    foundingDate: String(SITE.since),
    address: { '@type': 'PostalAddress', streetAddress: 'просп. Академіка Корольова, 11/1', addressLocality: 'Київ', addressCountry: 'UA' },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '20:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday', 'Sunday'], opens: '09:00', closes: '18:00' },
    ],
    sameAs: SITE.social.map((s) => s.url),
    department: [{ '@type': 'AutoRepair', name: 'СТО Автопан Львів', telephone: SITE.lviv.phone.tel, address: { '@type': 'PostalAddress', streetAddress: 'вул. Грузинська, 25', addressLocality: 'Львів', addressCountry: 'UA' } }],
  };
}

export function breadcrumbs(items) {
  const html = `<nav class="crumbs" aria-label="Навігаційний ланцюжок"><ol>${items.map((it, i) =>
    i === items.length - 1 ? `<li aria-current="page">${esc(it.label)}</li>` : `<li><a href="${it.url}">${esc(it.label)}</a></li>`).join('')}</ol></nav>`;
  const schema = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.label, item: SITE.url + '/' + (it.abs || '') })),
  };
  return { html, schema };
}

export function page({ path, title, desc, body, active = '', schema = [], bodyClass = '' }) {
  const canonical = SITE.url + '/' + path;
  const schemas = [localBusinessSchema(), ...schema].map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n');
  return `<!DOCTYPE html>
<html lang="uk" id="top">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="#0E1217">
<meta name="form-endpoint" content="${esc(SITE.formEndpoint || '')}">
<meta property="og:type" content="website">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="СТО Автопан">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.url}/assets/og.png">
<link rel="icon" href="${asset('favicon.svg')}" type="image/svg+xml">
<link rel="preload" href="${asset('fonts/onest-cyr.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${asset('fonts/unbounded-cyr.woff2')}" as="font" type="font/woff2" crossorigin>
<script>document.documentElement.classList.add('js')</script>
<link rel="stylesheet" href="${asset('css/main.css')}?v=${VERSION}">
<script src="${asset('js/main.js')}?v=${VERSION}" defer></script>
${schemas}
</head>
<body class="${[bodyClass, body.includes('class="cta-band"') ? 'has-final' : ''].filter(Boolean).join(' ')}">
${header(active)}
<main id="main">
${body}
</main>
${footer()}
${bookingModal()}
<div class="toast" role="status" aria-live="polite" data-toast></div>
</body>
</html>`;
}
