import { SITE, CREDIT } from './data.mjs';
import { icon, btn, href, esc, uah, phoneLink, leadForm } from './layout.mjs';

export function sectionHead({ idx, eyebrow, title, lead, id, link, h = 'h2' }) {
  return `<div class="shead reveal">
    <div class="shead__main">
      <p class="eyebrow">${idx ? `<span class="eyebrow__idx">${idx}</span>` : ''}${eyebrow}</p>
      <${h} class="shead__title" id="${id || ''}">${title}</${h}>
      ${lead ? `<p class="shead__lead">${lead}</p>` : ''}
    </div>
    ${link ? `<a class="link-arrow shead__link" href="${link.url}">${link.label} ${icon('arrow')}</a>` : ''}
  </div>`;
}

export function pageHero({ crumbs, eyebrow, title, lead, actions = '', aside = '', dark = false, extra = '' }) {
  return `<section class="phero${dark ? ' phero--dark' : ''}">
  <div class="phero__bg" aria-hidden="true"></div>
  <div class="container">
    ${crumbs || ''}
    <div class="phero__grid${aside ? ' phero__grid--aside' : ''}">
      <div class="phero__main">
        ${eyebrow ? `<p class="eyebrow${dark ? ' eyebrow--light' : ''}">${eyebrow}</p>` : ''}
        <h1 class="phero__title">${title}</h1>
        ${lead ? `<p class="phero__lead">${lead}</p>` : ''}
        ${extra}
        ${actions ? `<div class="phero__actions">${actions}</div>` : ''}
      </div>
      ${aside ? `<div class="phero__aside">${aside}</div>` : ''}
    </div>
  </div>
</section>`;
}

export function processSteps() {
  const steps = [
    { t: 'Заявка або дзвінок', d: 'Залиште заявку на сайті чи зателефонуйте — менеджер підбере зручний час візиту.', ic: 'phone' },
    { t: 'Діагностика', d: 'Майстер перевіряє авто і знаходить причину несправності.', ic: 'scan' },
    { t: 'Погодження', d: 'Узгоджуємо з вами обсяг робіт і вартість — до початку ремонту.', ic: 'clipboard' },
    { t: 'Ремонт з гарантією', d: 'Виконуємо роботи та надаємо гарантію. Її термін визначається для кожного ремонту.', ic: 'shield' },
  ];
  return `<ol class="steps">${steps.map((s, i) => `<li class="step reveal" style="--d:${i * 80}ms">
    <span class="step__num">${String(i + 1).padStart(2, '0')}</span>
    <span class="step__ic">${icon(s.ic)}</span>
    <h3 class="step__t">${s.t}</h3>
    <p class="step__d">${s.d}</p>
  </li>`).join('')}</ol>`;
}

export function faqList(items) {
  return `<div class="faq">${items.map((f, i) => `<details class="faq__item reveal"${i === 0 ? ' open' : ''}>
    <summary><span>${esc(f.q)}</span><span class="faq__ic" aria-hidden="true">${icon('plus')}</span></summary>
    <div class="faq__a"><p>${esc(f.a)}</p></div>
  </details>`).join('')}</div>`;
}

export function faqSchema(items) {
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
}

export function priceRows(rows, links = false) {
  return `<table class="ptable__t">
    <thead><tr><th scope="col">Послуга</th><th scope="col">Ціна, грн</th></tr></thead>
    <tbody>${rows.map((r) => `<tr data-row="${esc((r.name + ' ' + (r.group || '')).toLowerCase())}">
      <th scope="row">${links && r.url ? `<a href="${r.url}">${esc(r.name)}</a>` : esc(r.name)}</th>
      <td>${esc(r.price)}</td>
    </tr>`).join('')}</tbody>
  </table>`;
}

export function creditCalc(id) {
  return `<div class="calc" data-credit-calc data-rate="${CREDIT.rate}">
    <div class="calc__row">
      <label for="${id}-sum">Сума ремонту</label>
      <output for="${id}-sum" data-out-sum>30 000 грн</output>
    </div>
    <input class="range" id="${id}-sum" type="range" min="5000" max="${CREDIT.max}" step="1000" value="30000" data-sum>
    <div class="calc__row">
      <label for="${id}-months">Строк</label>
      <output for="${id}-months" data-out-months>10 міс.</output>
    </div>
    <input class="range" id="${id}-months" type="range" min="2" max="${CREDIT.months}" step="1" value="10" data-months>
    <div class="calc__result">
      <span>Орієнтовний платіж</span>
      <b data-out-pay>3 300 грн/міс</b>
    </div>
    <p class="calc__note">Розрахунок орієнтовний: ${CREDIT.rate}% на місяць від суми. Остаточні умови визначає ${CREDIT.partner}.</p>
  </div>`;
}

export function locationsBlock() {
  return `<div class="locs">
    <article class="loc loc--main reveal" id="kyiv">
      <div class="loc__body">
        <p class="loc__city">${icon('pin')} Київ · ${SITE.kyiv.district}</p>
        <h3 class="loc__addr">${SITE.kyiv.address}</h3>
        <p class="loc__status" data-open-status-full>${SITE.hours.weekdays} · ${SITE.hours.weekend}</p>
        <dl class="loc__dl">
          <div><dt>Запис на сервіс</dt><dd>${phoneLink()}</dd></div>
          <div><dt>Телефони</dt><dd>${SITE.phones.slice(1, 3).map((p) => phoneLink('', p)).join('<br>')}</dd></div>
          <div><dt>Менеджер</dt><dd>${phoneLink('', SITE.phones[3])}</dd></div>
          <div><dt>Email</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd></div>
          <div><dt>Графік</dt><dd>${SITE.hours.weekdays}<br>${SITE.hours.weekend}<br><small>${SITE.hours.note}</small></dd></div>
        </dl>
        <div class="loc__actions">
          ${btn('Записатися', { book: '', cls: 'btn--primary' })}
          ${btn('Маршрут', { href: SITE.kyiv.map, cls: 'btn--ghost', ic: 'arrow-up-right', attrs: 'target="_blank" rel="noopener"' })}
        </div>
      </div>
      <div class="loc__map" data-map data-src="${SITE.kyiv.embed}">
        <button type="button" class="loc__map-btn" data-map-load>${icon('pin')}<span>Показати карту</span></button>
      </div>
    </article>
    <article class="loc reveal" id="lviv">
      <div class="loc__body">
        <p class="loc__city">${icon('pin')} Львів · ${SITE.lviv.district}</p>
        <h3 class="loc__addr">${SITE.lviv.address}</h3>
        <p class="loc__muted">СТО Автопан у Львові працює і приймає замовлення без вихідних.</p>
        <dl class="loc__dl">
          <div><dt>Телефон</dt><dd>${phoneLink('', SITE.lviv.phone)}</dd></div>
          <div><dt>Email</dt><dd><a href="mailto:${SITE.lviv.email}">${SITE.lviv.email}</a></dd></div>
        </dl>
        <div class="loc__actions">
          ${btn('Сайт СТО у Львові', { href: SITE.lviv.site, cls: 'btn--dark', ic: 'arrow-up-right', attrs: 'target="_blank" rel="noopener"' })}
          ${btn('Маршрут', { href: SITE.lviv.map, cls: 'btn--ghost', ic: 'arrow-up-right', attrs: 'target="_blank" rel="noopener"' })}
        </div>
      </div>
    </article>
  </div>`;
}

export function ctaBand({ title, text, service = '' }) {
  return `<section class="cta-band">
  <div class="container cta-band__inner reveal">
    <div><h2 class="cta-band__title">${title}</h2>${text ? `<p>${text}</p>` : ''}</div>
    <div class="cta-band__actions">
      ${btn('Записатися', { book: service, cls: 'btn--light btn--lg' })}
      ${phoneLink('cta-band__phone')}
    </div>
  </div>
</section>`;
}

export function trustCard() {
  return `<div class="trust-card">
    <p class="trust-card__k">Bosch Car Service Автопан</p>
    <ul>
      <li>${icon('shield')}<span><b>Гарантія</b> на всі проведені роботи</span></li>
      <li>${icon('clipboard')}<span><b>Спочатку діагностика</b> — вартість погоджуємо до ремонту</span></li>
      <li>${icon('check')}<span><b>Партнер Bosch</b> і гарантійний авторизований сервіс з ${SITE.boschSince}</span></li>
      <li>${icon('wrench')}<span><b>З ${SITE.since} року</b>, ${SITE.posts} пост для легкових і комерційних авто</span></li>
    </ul>
  </div>`;
}

export function sideForm({ id, title, service, note }) {
  return `<div class="sideform">
    <p class="sideform__k">${icon('calendar')} Онлайн-запис</p>
    <p class="sideform__t">${title}</p>
    ${note ? `<p class="sideform__note">${note}</p>` : ''}
    ${leadForm({ id, service, submit: 'Записатися', source: 'side' })}
    <p class="sideform__or">або телефонуйте ${phoneLink()}</p>
  </div>`;
}

// Силует авто для hero (лінійна графіка, без растрових зображень)
export function carSvg() {
  const wheel = (cx) => `
    <g class="car__wheel">
      <circle cx="${cx}" cy="250" r="47" class="car__tyre"/>
      <circle cx="${cx}" cy="250" r="31" class="car__rim"/>
      <circle cx="${cx}" cy="250" r="21" class="car__disc"/>
      <circle cx="${cx}" cy="250" r="6" class="car__hub"/>
      ${[0, 72, 144, 216, 288].map((a) => {
        const r = (a * Math.PI) / 180; const x1 = cx + Math.cos(r) * 8; const y1 = 250 + Math.sin(r) * 8; const x2 = cx + Math.cos(r) * 29; const y2 = 250 + Math.sin(r) * 29;
        return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="car__spoke"/>`;
      }).join('')}
      <path d="M ${cx - 30} ${250 - 12} a 32 32 0 0 1 14 -16" class="car__caliper"/>
    </g>`;
  return `<svg class="car__svg" viewBox="0 0 800 330" role="img" aria-label="Схема автомобіля з основними вузлами, які обслуговує СТО">
    <defs>
      <linearGradient id="carBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".09"/><stop offset="1" stop-color="#fff" stop-opacity=".02"/></linearGradient>
      <linearGradient id="scan" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E20015" stop-opacity="0"/><stop offset=".85" stop-color="#E20015" stop-opacity=".35"/><stop offset="1" stop-color="#FF3B4E" stop-opacity=".9"/></linearGradient>
      <clipPath id="carClip"><path d="M60 238C56 212 58 196 70 186L96 176C120 150 150 120 200 104C260 88 420 84 480 90C520 96 560 128 590 150L690 166C730 172 748 186 752 206L754 236C754 244 748 248 740 248L72 248C64 248 60 244 60 238Z"/></clipPath>
    </defs>
    <g class="car__grid">
      ${[60, 160, 260, 360, 460, 560, 660, 760].map((x) => `<line x1="${x}" y1="40" x2="${x}" y2="300"/>`).join('')}
      ${[70, 130, 190, 250].map((y) => `<line x1="30" y1="${y}" x2="780" y2="${y}"/>`).join('')}
    </g>
    <line x1="20" y1="298" x2="780" y2="298" class="car__ground"/>
    <ellipse cx="405" cy="300" rx="380" ry="10" class="car__shadow"/>
    <path class="car__body" d="M60 238C56 212 58 196 70 186L96 176C120 150 150 120 200 104C260 88 420 84 480 90C520 96 560 128 590 150L690 166C730 172 748 186 752 206L754 236C754 244 748 248 740 248L662 248A52 52 0 0 0 558 248L242 248A52 52 0 0 0 138 248L72 248C64 248 60 244 60 238Z"/>
    <g class="car__glass">
      <path d="M372 101C420 99 450 100 468 104C498 112 526 132 548 154L372 154Z"/>
      <path d="M238 110C280 103 320 101 358 101L358 154L226 154C228 136 232 120 238 110Z"/>
      <path d="M222 114C216 126 212 140 212 154L146 154C166 134 190 120 222 114Z"/>
    </g>
    <g class="car__lines">
      <path d="M96 192C300 182 520 176 700 182"/>
      <path d="M556 158L560 236"/>
      <path d="M365 158L363 238"/>
      <path d="M220 160C226 178 232 196 238 210"/>
      <path d="M250 238L552 238"/>
      <path d="M324 176h22M512 172h22" class="car__handle"/>
      <path d="M556 150l16-7 9 7-7 7z" class="car__mirror"/>
      <path d="M700 172C722 174 738 181 746 192L716 194C707 189 702 181 700 172Z" class="car__light"/>
      <path d="M64 188L94 179L97 197L66 203Z" class="car__tail"/>
      <path d="M712 224L750 224"/>
    </g>
    <g clip-path="url(#carClip)"><rect class="car__scan" x="-140" y="60" width="140" height="200" fill="url(#scan)"/></g>
    ${wheel(190)}${wheel(610)}
  </svg>`;
}
