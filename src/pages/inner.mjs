import { SITE, SERVICES, CATEGORIES, FAQ, BUS_MODELS, TRUCK_SERVICES, CREDIT, LOYALTY } from '../data.mjs';
import { page, icon, btn, href, svcUrl, esc, uah, phoneLink, breadcrumbs, leadForm } from '../layout.mjs';
import { sectionHead, pageHero, processSteps, faqList, faqSchema, priceRows, creditCalc, locationsBlock, ctaBand, sideForm, trustCard } from '../blocks.mjs';

const HOME = { label: 'Головна', url: href(''), abs: '' };
const crumbsFor = (items) => breadcrumbs([{ ...HOME, url: href('') }, ...items]);

/* ---------- Каталог послуг ---------- */
export function servicesPage() {
  const bc = crumbsFor([{ label: 'Послуги', url: href('posluhy/'), abs: 'posluhy/' }]);
  const chips = [`<button type="button" class="chip is-active" data-filter="all" aria-pressed="true">Усі <span>${SERVICES.length}</span></button>`,
    ...CATEGORIES.map((c) => `<button type="button" class="chip" data-filter="${c.id}" aria-pressed="false">${esc(c.name)} <span>${SERVICES.filter((s) => s.cat === c.id).length}</span></button>`)].join('');
  const groups = CATEGORIES.map((c) => {
    const cards = SERVICES.filter((s) => s.cat === c.id).map((s) => `<a class="scard" href="${svcUrl(s.slug)}">
      <span class="scard__ic">${icon(s.icon)}</span>
      <span class="scard__name">${esc(s.name)}</span>
      <span class="scard__lead">${esc(s.lead.split('. ')[0].replace(/\.$/, ''))}.</span>
      <span class="scard__foot">
        <span class="scard__price">${s.from ? `від <b>${uah(s.from)} ₴</b>` : 'ціна після діагностики'}</span>
        ${s.fact ? `<span class="badge">${icon('clock')}${s.fact}</span>` : ''}
      </span>
    </a>`).join('');
    return `<section class="sgroup reveal" data-group="${c.id}" aria-labelledby="g-${c.id}">
      <h2 class="sgroup__title" id="g-${c.id}">${icon(c.icon)}${esc(c.name)}</h2>
      <div class="sgroup__grid">${cards}</div>
    </section>`;
  }).join('');
  const body = `${pageHero({
    crumbs: bc.html, eyebrow: 'Послуги СТО',
    title: 'Усі послуги СТО Автопан',
    lead: 'Мультибрендова сервісна станція повного циклу: діагностика, техобслуговування, ремонт двигуна, ходової, електрики та клімату, шиномонтаж. Ціни орієнтовні — точну вартість назве менеджер.',
    actions: `${btn('Записатися на сервіс', { book: '', cls: 'btn--primary btn--lg' })}${btn('Ціни', { href: href('tsiny/'), cls: 'btn--ghost btn--lg', ic: null })}`,
    aside: trustCard(),
  })}
<section class="section section--flush">
  <div class="container">
    <div class="chips" role="toolbar" aria-label="Фільтр за категорією">${chips}</div>
    <div class="sgroups">${groups}</div>
    <div class="fleet-links">
      <a class="fleet-link reveal" href="${href('busy/')}">${icon('bus')}<span><b>Буси та мікроавтобуси</b><small>Окремі дільниці для Sprinter, Crafter, Transporter, Master</small></span>${icon('arrow')}</a>
      <a class="fleet-link reveal" href="${href('vantazhivky/')}">${icon('truck')}<span><b>Вантажівки та тахографи</b><small>Окремий цех для авто від 5 до 20 тонн</small></span>${icon('arrow')}</a>
    </div>
  </div>
</section>
${ctaBand({ title: 'Не знаєте, яка послуга потрібна?', text: "Почніть з комп'ютерної діагностики — майстер знайде причину і погодить вартість ремонту.", service: "Комп'ютерна діагностика" })}`;
  return page({ path: 'posluhy/', title: 'Послуги СТО Автопан у Києві — діагностика, ТО, ремонт авто', desc: 'Повний перелік послуг СТО Автопан на Борщагівці: комп\'ютерна діагностика, ТО, ремонт двигуна, ходової, гальм, електрики, кондиціонера, шиномонтаж. Ціни від 275 грн.', body, active: 'services', schema: [bc.schema] });
}

/* ---------- Сторінка послуги ---------- */
export function servicePage(s) {
  const cat = CATEGORIES.find((c) => c.id === s.cat);
  const bc = crumbsFor([{ label: 'Послуги', url: href('posluhy/'), abs: 'posluhy/' }, { label: s.name, url: svcUrl(s.slug), abs: `posluhy/${s.slug}/` }]);
  const related = SERVICES.filter((x) => x.cat === s.cat && x.slug !== s.slug).slice(0, 4);
  const facts = [
    s.from ? `<li>${icon('coins')}<span><small>Вартість</small><b>від ${uah(s.from)} ₴</b></span></li>` : `<li>${icon('coins')}<span><small>Вартість</small><b>після діагностики</b></span></li>`,
    s.fact ? `<li>${icon('clock')}<span><small>Термін</small><b>${s.fact}</b></span></li>` : '',
    `<li>${icon('shield')}<span><small>Гарантія</small><b>на всі роботи</b></span></li>`,
  ].join('');
  const content = `
    ${s.symptoms ? `<section class="sblock reveal" aria-labelledby="sym">
      <h2 class="sblock__title" id="sym">Коли варто звернутися</h2>
      <ul class="symlist">${s.symptoms.map((x) => `<li>${icon('alert')}<span>${esc(x)}</span></li>`).join('')}</ul>
      <p class="sblock__note">Для точного визначення несправності запишіться на діагностику.</p>
    </section>` : ''}
    <section class="sblock reveal" aria-labelledby="inc">
      <h2 class="sblock__title" id="inc">${s.includesTitle || 'Що входить у роботу'}</h2>
      <ul class="checklist">${s.includes.map((x) => `<li>${icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul>
    </section>
    <section class="sblock reveal" aria-labelledby="pr">
      <h2 class="sblock__title" id="pr">Вартість</h2>
      ${s.price.length ? `<div class="ptable">${priceRows(s.price.map((p) => ({ name: p[0], price: p[1] })))}</div>${s.priceNote ? `<p class="sblock__note">${s.priceNote}</p>` : ''}` :
        `<div class="price-ask"><p>Вартість залежить від марки, моделі та стану авто. Менеджер назве точну ціну після діагностики — до початку робіт.</p>${btn('Дізнатися вартість', { book: s.name, cls: 'btn--dark', ic: null })}</div>`}
      <p class="sblock__note">${SITE.priceNote}</p>
    </section>
    <section class="sblock reveal" aria-labelledby="how">
      <h2 class="sblock__title" id="how">Як ми працюємо</h2>
      ${processSteps()}
    </section>`;
  const body = `${pageHero({
    crumbs: bc.html, eyebrow: `${icon(cat.icon)} ${cat.name}`,
    title: esc(s.name), lead: esc(s.lead),
    extra: `<ul class="sfacts">${facts}</ul>`,
    actions: `${btn('Записатися', { book: s.name, cls: 'btn--primary btn--lg' })}<a class="phero__phone" href="tel:${SITE.phones[0].tel}" data-track="phone">${icon('phone')}${SITE.phones[0].display}</a>`,
    aside: trustCard(),
  })}
<div class="container sdetail">
  <div class="sdetail__content">${content}</div>
  <aside class="sdetail__aside">${sideForm({ id: 'sf', title: `Запис: ${esc(s.name)}`, service: s.name })}</aside>
</div>
${related.length ? `<section class="section section--tint"><div class="container">
  ${sectionHead({ eyebrow: cat.name, title: 'Інші послуги розділу', id: 'rel', link: { url: href('posluhy/'), label: 'Усі послуги' } })}
  <div class="related">${related.map((r) => `<a class="related__item reveal" href="${svcUrl(r.slug)}">${icon(r.icon)}<span>${esc(r.name)}</span><em>${r.from ? 'від ' + uah(r.from) + ' ₴' : ''}</em>${icon('arrow', 'related__arrow')}</a>`).join('')}</div>
</div></section>` : ''}`;
  const schema = {
    '@context': 'https://schema.org', '@type': 'Service', name: s.name, serviceType: s.name, description: s.desc,
    provider: { '@type': 'AutoRepair', name: 'СТО Автопан', telephone: SITE.phones[0].tel },
    areaServed: 'Київ',
    ...(s.from ? { offers: { '@type': 'Offer', priceCurrency: 'UAH', price: s.from } } : {}),
  };
  return page({ path: `posluhy/${s.slug}/`, title: s.title, desc: s.desc, body, active: 'services', schema: [bc.schema, schema] });
}

/* ---------- Ціни ---------- */
export function pricesPage() {
  const bc = crumbsFor([{ label: 'Ціни', url: href('tsiny/'), abs: 'tsiny/' }]);
  const groups = CATEGORIES.map((c) => {
    const rows = [];
    SERVICES.filter((s) => s.cat === c.id).forEach((s) => {
      if (s.price.length) s.price.forEach((p) => rows.push({ name: p[0], price: p[1], url: svcUrl(s.slug), group: c.name }));
      else rows.push({ name: s.name, price: 'за запитом', url: svcUrl(s.slug), group: c.name });
    });
    return `<section class="pgroup reveal" data-pgroup aria-labelledby="pg-${c.id}">
      <h2 class="pgroup__title" id="pg-${c.id}">${icon(c.icon)}${esc(c.name)}</h2>
      <div class="ptable">${priceRows(rows, true)}</div>
    </section>`;
  }).join('');
  const fleet = `<section class="pgroup reveal" data-pgroup aria-labelledby="pg-fleet">
    <h2 class="pgroup__title" id="pg-fleet">${icon('truck')}Комерційний транспорт</h2>
    <div class="ptable">${priceRows([
      { name: 'Ремонт і обслуговування бусів', price: 'за запитом', url: href('busy/') },
      { name: 'Ремонт вантажівок і причепів', price: 'за запитом', url: href('vantazhivky/') },
      { name: 'Тахографи: встановлення, калібрування, ремонт', price: 'за запитом', url: href('vantazhivky/') },
    ], true)}</div>
  </section>`;
  const body = `${pageHero({
    crumbs: bc.html, eyebrow: 'Прайс',
    title: 'Ціни на послуги СТО',
    lead: SITE.priceNote,
    actions: btn('Дізнатися ціну для мого авто', { book: '', cls: 'btn--primary btn--lg' }),
  })}
<section class="section section--flush">
  <div class="container prices-layout">
    <div>
      <div class="psearch">
        ${icon('search')}
        <label class="sr-only" for="psearch">Пошук послуги</label>
        <input id="psearch" type="search" placeholder="Знайти послугу: наприклад, «розвал» або «масло»" autocomplete="off" data-price-search>
      </div>
      <p class="psearch__empty" hidden data-price-empty>Нічого не знайдено. Запитайте менеджера — ${phoneLink()}</p>
      ${groups}${fleet}
    </div>
    <aside class="prices-layout__aside">${sideForm({ id: 'pf', title: 'Точна ціна для вашого авто', note: 'Назвіть марку і модель — менеджер розрахує вартість і запише вас на зручний час.' })}</aside>
  </div>
</section>`;
  return page({ path: 'tsiny/', title: 'Ціни на ремонт авто — прайс СТО Автопан, Київ', desc: 'Прайс СТО Автопан: комп\'ютерна діагностика 750 грн, заміна оливи 560 грн, розвал-сходження 1400 грн, шиномонтаж від 275 грн. Ціни орієнтовні.', body, active: 'prices', schema: [bc.schema] });
}

/* ---------- Буси ---------- */
export function busesPage() {
  const bc = crumbsFor([{ label: 'Буси та мікроавтобуси', url: href('busy/'), abs: 'busy/' }]);
  const works = [
    { t: 'Ходова частина та підвіска', ic: 'suspension' },
    { t: 'Діагностика на люфт-детекторі', ic: 'scan' },
    { t: 'КПП та АКПП', ic: 'gear' },
    { t: 'Електрообладнання', ic: 'bolt' },
    { t: 'Двигун і дизельна паливна система', ic: 'engine' },
    { t: 'Встановлення фільтра-сепаратора дизельного палива', ic: 'fuel' },
  ];
  const body = `${pageHero({
    crumbs: bc.html, eyebrow: 'СТО для бусів',
    title: 'Ремонт бусів і мікроавтобусів',
    lead: 'Для ремонту вантажних бусів і пасажирських мікроавтобусів на СТО Автопан облаштовано окремі дільниці. Ремонтуємо і обслуговуємо найпопулярніші моделі комерційного транспорту.',
    actions: `${btn('Записати бус на сервіс', { book: 'Ремонт буса', cls: 'btn--primary btn--lg' })}<a class="phero__phone" href="tel:${SITE.phones[0].tel}" data-track="phone">${icon('phone')}${SITE.phones[0].display}</a>`,
    aside: `<div class="models"><p class="models__k">Обслуговуємо</p><ul>${BUS_MODELS.map((m) => `<li>${icon('bus')}${m}</li>`).join('')}</ul></div>`,
  })}
<section class="section">
  <div class="container">
    ${sectionHead({ idx: '01', eyebrow: 'Роботи', title: 'Що ремонтуємо', id: 'bw' })}
    <ul class="worklist">${works.map((w) => `<li class="reveal">${icon(w.ic)}<span>${w.t}</span></li>`).join('')}</ul>
  </div>
</section>
<section class="section section--tint">
  <div class="container note-split">
    <div class="reveal">
      ${sectionHead({ idx: '02', eyebrow: 'Досвід', title: 'Знаємо слабкі місця комерційних авто', id: 'bx' })}
    </div>
    <div class="note-split__text reveal">
      <p>Volkswagen Crafter — надійний комерційний автомобіль, але має типові слабкі місця. Зокрема, всі дизельні двигуни Crafter чутливі до якості палива.</p>
      <p>Тому ми радимо регулярну діагностику дизельної паливної системи і пропонуємо встановлення фільтра-сепаратора дизельного палива.</p>
      <a class="link-arrow" href="${svcUrl('diagnostyka-dyzelnoyi-palyvnoyi-systemy')}">Діагностика дизельної паливної системи за 2 години ${icon('arrow')}</a>
    </div>
  </div>
</section>
<section class="section"><div class="container">
  ${sectionHead({ idx: '03', eyebrow: 'Процес', title: 'Як проходить ремонт', id: 'bp' })}
  ${processSteps()}
</div></section>
${ctaBand({ title: 'Бус потребує ремонту?', text: 'Залиште заявку — підберемо час, щоб транспорт якнайменше простоював.', service: 'Ремонт буса' })}`;
  return page({ path: 'busy/', title: 'Ремонт бусів у Києві — Sprinter, Crafter, Transporter | СТО Автопан', desc: 'Окремі дільниці для ремонту вантажних бусів і мікроавтобусів: Mercedes Sprinter, Vito, VW Crafter, Transporter, Renault Master. СТО Автопан, Борщагівка.', body, active: 'fleet', schema: [bc.schema] });
}

/* ---------- Вантажівки ---------- */
export function trucksPage() {
  const bc = crumbsFor([{ label: 'Вантажівки та тахографи', url: href('vantazhivky/'), abs: 'vantazhivky/' }]);
  const body = `${pageHero({
    dark: true, crumbs: bc.html, eyebrow: 'СТО для вантажівок',
    title: 'Діагностика та ремонт вантажівок різної складності',
    lead: 'Окремий цех для вантажних автомобілів — від 5-тонних до 20-тонних тягачів, а також причепів і напівпричепів. Обслуговуємо не тільки легкові й комерційні авто, а й вантажний транспорт.',
    actions: `${btn('Записати вантажівку', { book: 'Ремонт вантажівки', cls: 'btn--primary btn--lg' })}${btn('Тахографи', { href: '#tacho', cls: 'btn--ghost-light btn--lg', ic: null })}`,
    aside: `<ul class="tstats"><li><b>5–20 т</b><span>вантажівки і тягачі</span></li><li><b>Окремий цех</b><span>для вантажного транспорту</span></li><li><b>Причепи</b><span>і напівпричепи</span></li></ul>`,
  })}
<section class="section">
  <div class="container">
    ${sectionHead({ idx: '01', eyebrow: 'Послуги', title: 'Що робимо з вантажним транспортом', id: 'tw' })}
    <div class="tgrid">${TRUCK_SERVICES.map((t, i) => `<div class="tcard reveal${i === 0 ? ' tcard--accent' : ''}"${i === 0 ? ' id="tacho"' : ''}>${icon(t.icon)}<h3>${t.name}</h3><p>${t.text}</p></div>`).join('')}</div>
  </div>
</section>
<section class="section section--tint"><div class="container">
  ${sectionHead({ idx: '02', eyebrow: 'Процес', title: 'Спочатку діагностика — потім ремонт', id: 'tp', lead: 'Обсяг робіт і вартість погоджуємо з власником до початку ремонту.' })}
  ${processSteps()}
</div></section>
${ctaBand({ title: 'Потрібен ремонт вантажівки чи тахографа?', text: 'Залиште заявку — менеджер уточнить задачу і підбере час.', service: 'Ремонт вантажівки' })}`;
  return page({ path: 'vantazhivky/', title: 'СТО для вантажівок у Києві — ремонт, тахографи | Автопан', desc: 'Окремий цех для вантажівок від 5 до 20 тонн, причепів і напівпричепів: діагностика, двигун, КПП, гальма ABS/EBS, тахографи — встановлення, калібрування, ремонт.', body, active: 'fleet', schema: [bc.schema] });
}

/* ---------- Кредит ---------- */
export function creditPage() {
  const bc = crumbsFor([{ label: 'Ремонт у кредит', url: href('kredyt/'), abs: 'kredyt/' }]);
  const body = `${pageHero({
    crumbs: bc.html, eyebrow: `Разом з ${CREDIT.partner}`,
    title: `Ремонт авто в кредит на суму до ${uah(CREDIT.max)} грн`,
    lead: 'Не відкладайте ремонт — оплачуйте частинами. Кредит поширюється на будь-який ремонт без обмежень за пробігом та віком авто.',
    actions: btn('Отримати розрахунок ремонту', { book: '', cls: 'btn--primary btn--lg' }),
    aside: `<div class="calc-card">${creditCalc('cr')}</div>`,
  })}
<section class="section">
  <div class="container">
    <ul class="kfacts reveal">
      <li><b>до ${uah(CREDIT.max)} грн</b><span>сума кредиту</span></li>
      <li><b>до ${CREDIT.months} міс.</b><span>строк</span></li>
      <li><b>${CREDIT.rate}% / міс.</b><span>ставка за умовами програми</span></li>
      <li><b>10 хвилин</b><span>попереднє рішення</span></li>
    </ul>
  </div>
</section>
<section class="section section--tint"><div class="container two-col">
  <div class="reveal">
    ${sectionHead({ idx: '01', eyebrow: 'На що', title: 'Що можна оплатити', id: 'cs' })}
    <ul class="checklist">${CREDIT.scope.map((x) => `<li>${icon('check')}<span>${x}</span></li>`).join('')}</ul>
  </div>
  <div class="reveal">
    ${sectionHead({ idx: '02', eyebrow: 'Як оформити', title: 'Три кроки', id: 'cst' })}
    <ol class="numlist">${CREDIT.steps.map((x) => `<li><span>${x}</span></li>`).join('')}</ol>
  </div>
</div></section>
${ctaBand({ title: 'Почніть з розрахунку вартості ремонту', text: 'Залиште заявку — підготуємо попередній розрахунок для подання в Ponova.' })}`;
  return page({ path: 'kredyt/', title: 'Ремонт авто в кредит до 100 000 грн — СТО Автопан', desc: 'Ремонт і обслуговування авто в кредит через Ponova by OTP Bank: до 100 000 грн, до 10 місяців, попереднє рішення за 10 хвилин. СТО Автопан, Київ.', body, active: 'benefits', schema: [bc.schema] });
}

/* ---------- Програма лояльності ---------- */
export function loyaltyPage() {
  const bc = crumbsFor([{ label: 'Програма лояльності', url: href('bonusy/'), abs: 'bonusy/' }]);
  const body = `${pageHero({
    crumbs: bc.html, eyebrow: 'Програма лояльності',
    title: `${LOYALTY.percent}% з кожного обслуговування — бонусами`,
    lead: 'Програма лояльності СТО Bosch Car Service Автопан: за кожне обслуговування ви отримуєте бонуси, якими можна оплатити наступний візит.',
    actions: btn('Записатися на сервіс', { book: '', cls: 'btn--primary btn--lg' }),
    aside: `<div class="calc-card"><div class="calc" data-loyal-calc>
      <div class="calc__row"><label for="lo-sum">Сума рахунку</label><output for="lo-sum" data-out-sum>10 000 грн</output></div>
      <input class="range" id="lo-sum" type="range" min="1000" max="50000" step="500" value="10000" data-sum>
      <div class="calc__result"><span>Нарахуємо бонусів</span><b data-out-bonus>300 бонусів</b></div>
      <p class="calc__note">1 бонус = 1 гривня. Бонусами можна оплатити до 50% вартості послуг.</p>
    </div></div>`,
  })}
<section class="section"><div class="container">
  ${sectionHead({ idx: '01', eyebrow: 'Правила', title: 'Як працюють бонуси', id: 'lr' })}
  <ul class="rules">${LOYALTY.rules.map((r) => `<li class="reveal"><b>${r.k}</b><span>${r.v}</span></li>`).join('')}</ul>
  <p class="sblock__note">Актуальні умови програми уточнюйте в менеджера СТО.</p>
</div></section>
${ctaBand({ title: 'Почніть накопичувати бонуси з першого візиту' })}`;
  return page({ path: 'bonusy/', title: 'Програма лояльності Bosch Car Service Автопан — 3% бонусами', desc: '3% від суми кожного рахунку бонусами, 1 бал = 1 грн, оплата бонусами до 50% вартості послуг, 2000 бонусів до дня народження. СТО Автопан.', body, active: 'benefits', schema: [bc.schema] });
}

/* ---------- Про СТО ---------- */
export function aboutPage() {
  const bc = crumbsFor([{ label: 'Про СТО', url: href('pro-nas/'), abs: 'pro-nas/' }]);
  const timeline = [
    { y: 'Осінь 2008', t: 'Компанія виходить на ринок обслуговування та ремонту автомобілів.' },
    { y: '2023', t: 'СТО Автопан стає партнером Бош Авто Сервіс і гарантійним авторизованим сервісом бренду в Україні.' },
    { y: 'Сьогодні', t: `Мультибрендова СТО повного циклу: ${SITE.posts} пост для легкових і комерційних авто, окремі дільниці для бусів, окремий цех для вантажівок, станція у Львові.` },
  ];
  const body = `${pageHero({
    dark: true, crumbs: bc.html, eyebrow: 'Про СТО',
    title: 'Автопан — мультибрендова СТО повного циклу',
    lead: `Компанія на ринку з осені ${SITE.since}. З ${SITE.boschSince} року СТО Автопан — партнер Бош Авто Сервіс і гарантійний авторизований сервіс цього бренду в Україні.`,
    actions: `${btn('Записатися на сервіс', { book: '', cls: 'btn--primary btn--lg' })}${btn('Контакти', { href: href('kontakty/'), cls: 'btn--ghost-light btn--lg', ic: null })}`,
    aside: `<ul class="tstats"><li><b>${SITE.since}</b><span>рік заснування</span></li><li><b>${SITE.posts}</b><span>пост, мультибренд</span></li><li><b>2</b><span>міста: Київ і Львів</span></li></ul>`,
  })}
<section class="section"><div class="container two-col two-col--wide">
  <div class="reveal">${sectionHead({ idx: '01', eyebrow: 'Історія', title: 'Шлях Автопан: з 2008 року до партнерства з Bosch', id: 'ah' })}</div>
  <ol class="timeline">${timeline.map((x) => `<li class="reveal"><b>${x.y}</b><p>${x.t}</p></li>`).join('')}</ol>
</div></section>
<section class="section section--tint"><div class="container">
  ${sectionHead({ idx: '02', eyebrow: 'Принципи', title: 'На чому тримається сервіс', id: 'ap' })}
  <ul class="principles">
    <li class="reveal">${icon('clipboard')}<h3>Спочатку діагностика</h3><p>Обсяг робіт і вартість погоджуємо з власником до початку ремонту.</p></li>
    <li class="reveal">${icon('shield')}<h3>Гарантія</h3><p>На всі проведені роботи надається гарантія, її термін визначається для кожного ремонту окремо.</p></li>
    <li class="reveal">${icon('check')}<h3>Контроль якості</h3><p>Якість обслуговування та запчастин перевіряється в кілька етапів.</p></li>
    <li class="reveal">${icon('car')}<h3>Мультибренд</h3><p>Легкові та комерційні авто, буси, вантажівки, причепи та напівпричепи.</p></li>
  </ul>
</div></section>
<section class="section" id="vakansii"><div class="container vacancy reveal">
  <div>
    <p class="eyebrow"><span class="eyebrow__idx">03</span>Вакансії</p>
    <h2 class="shead__title">Робота на СТО Bosch Car Service Автопан</h2>
    <p class="shead__lead">На СТО обладнано ${SITE.posts} пост — легкові та комерційні авто, мультибренд. Шукаєте роботу в автосервісі в Києві? Зателефонуйте менеджеру, щоб дізнатися про актуальні вакансії.</p>
  </div>
  <div class="vacancy__actions">
    <a class="btn btn--dark btn--lg" href="tel:${SITE.phones[3].tel}" data-track="phone"><span>${SITE.phones[3].display}</span>${icon('phone', 'btn__ic')}</a>
    <a class="link-arrow" href="mailto:${SITE.email}?subject=${encodeURIComponent('Вакансія на СТО')}">${SITE.email} ${icon('arrow')}</a>
  </div>
</div></section>
${ctaBand({ title: 'Довірте авто команді Автопан', text: 'Запишіться на діагностику — і ви знатимете вартість ще до початку ремонту.' })}`;
  return page({ path: 'pro-nas/', title: 'Про СТО Автопан — Bosch Car Service у Києві з 2008 року', desc: 'СТО Автопан на ринку з 2008 року, з 2023 — партнер Бош Авто Сервіс і гарантійний авторизований сервіс бренду. 21 пост, легкові, буси, вантажівки. Вакансії.', body, active: 'about', schema: [bc.schema] });
}

/* ---------- FAQ ---------- */
export function faqPage() {
  const bc = crumbsFor([{ label: 'Питання та відповіді', url: href('faq/'), abs: 'faq/' }]);
  const body = `${pageHero({ crumbs: bc.html, eyebrow: 'FAQ', title: 'Питання та відповіді', lead: 'Найчастіші питання щодо роботи СТО. Не знайшли відповідь — зателефонуйте, менеджер проконсультує.' })}
<section class="section section--flush"><div class="container faq-wrap">
  <div>
    <p class="faq-wrap__p">Ознаки несправностей окремих систем ми описали на сторінках послуг:</p>
    <ul class="faq-links">
      <li><a href="${svcUrl('remont-hodovoyi-pidvisky')}">Ходова і підвіска</a></li>
      <li><a href="${svcUrl('remont-galmivnoyi-systemy')}">Гальмівна система</a></li>
      <li><a href="${svcUrl('remont-rulovogo-upravlinnya')}">Рульове управління</a></li>
      <li><a href="${svcUrl('remont-dvyguna')}">Двигун і ГБЦ</a></li>
      <li><a href="${svcUrl('remont-systemy-oholodzhennya')}">Система охолодження</a></li>
      <li><a href="${svcUrl('avtoelektryk')}">Електрика</a></li>
    </ul>
    ${phoneLink('faq-wrap__phone')}
  </div>
  ${faqList(FAQ)}
</div></section>
${ctaBand({ title: 'Залишились питання?', text: 'Залиште заявку — менеджер передзвонить і проконсультує.' })}`;
  return page({ path: 'faq/', title: 'Питання та відповіді — СТО Автопан', desc: 'Відповіді на часті питання про роботу СТО Автопан: гарантія, ціни, запис, кредит, які авто обслуговуємо, ознаки несправностей.', body, schema: [bc.schema, faqSchema(FAQ)] });
}

/* ---------- Контакти ---------- */
export function contactsPage() {
  const bc = crumbsFor([{ label: 'Контакти', url: href('kontakty/'), abs: 'kontakty/' }]);
  const body = `${pageHero({ crumbs: bc.html, eyebrow: 'Контакти', title: 'Контакти СТО Автопан', lead: `Головна станція — у Києві на Борщагівці. ${SITE.hours.weekdays}, ${SITE.hours.weekend} (${SITE.hours.note}).` })}
<section class="section section--flush"><div class="container">
  ${locationsBlock()}
  <div class="contact-form reveal">
    <div>
      <p class="eyebrow">Онлайн-запис</p>
      <h2 class="shead__title">Напишіть нам — передзвонимо</h2>
      <p class="shead__lead">Залиште номер телефону і, за бажанням, марку авто та послугу. Менеджер зв'яжеться з вами у робочий час.</p>
      <div class="contact-form__social">${SITE.social.map((s) => `<a href="${s.url}" target="_blank" rel="noopener">${icon(s.icon)}${s.name}</a>`).join('')}</div>
    </div>
    ${leadForm({ id: 'c', source: 'contacts' })}
  </div>
</div></section>`;
  return page({ path: 'kontakty/', title: 'Контакти СТО Автопан — Київ, Борщагівка, просп. Корольова 11/1', desc: 'Адреса СТО Автопан: Київ, просп. Академіка Корольова, 11/1 (Борщагівка). Тел. +38 098 623 21 12. Пн–Пт 8:00–20:00, Сб–Нд 9:00–18:00. СТО у Львові: вул. Грузинська, 25.', body, active: 'contacts', schema: [bc.schema], bodyClass: 'has-final' });
}

/* ---------- 404 ---------- */
export function notFoundPage() {
  const body = `<section class="nf"><div class="container nf__inner">
    <p class="nf__code">404</p>
    <h1 class="phero__title">Сторінку не знайдено</h1>
    <p class="phero__lead">Можливо, її перемістили. Спробуйте почати з головної або оберіть послугу.</p>
    <div class="phero__actions">${btn('На головну', { href: href(''), cls: 'btn--primary btn--lg' })}${btn('Усі послуги', { href: href('posluhy/'), cls: 'btn--ghost btn--lg', ic: null })}</div>
  </div></section>`;
  return page({ path: '404.html', title: 'Сторінку не знайдено — СТО Автопан', desc: 'Сторінку не знайдено.', body });
}
