import { SITE, SERVICES, CATEGORIES, SYMPTOMS, FAQ, CREDIT, LOYALTY } from '../data.mjs';
import { page, icon, btn, href, svcUrl, svcBySlug, esc, uah, phoneLink, leadForm, serviceOptions } from '../layout.mjs';
import { carSvg, faqList, processSteps, priceRows, creditCalc, locationsBlock, sectionHead } from '../blocks.mjs';

const HOTSPOTS = [
  { x: 52.5, y: 38, label: 'Діагностика', slug: 'kompiuterna-diagnostyka', text: "Комп'ютерна діагностика покаже причину несправності до початку ремонту." },
  { x: 71.5, y: 44, label: 'Кондиціонер', slug: 'kondytsioner', text: 'Ремонт і заправка автокондиціонера за 40 хвилин, фреон R134A та R1234YF.' },
  { x: 82.5, y: 51.5, label: 'Двигун', slug: 'remont-dvyguna', text: 'Діагностика і ремонт двигуна, ГБЦ, заміна ГРМ. Гарантія на виконані роботи.' },
  { x: 91.5, y: 57, label: 'Електрика', slug: 'avtoelektryk', text: 'Автоелектрик: діагностика за 20 хвилин, ремонт електроустаткування.' },
  { x: 76.25, y: 75.8, label: 'Ходова', slug: 'remont-hodovoyi-pidvisky', text: 'Діагностика ходової на люфт-детекторі за 30 хвилин, ремонт підвіски.' },
  { x: 23.75, y: 75.8, label: 'Гальма', slug: 'remont-galmivnoyi-systemy', text: 'Колодки, диски, супорти, шланги — відновимо надійне гальмування.' },
];

function hero() {
  const hs = HOTSPOTS.map((h, i) => {
    const s = svcBySlug(h.slug);
    return `<button class="hs${i === 0 ? ' is-active' : ''}" type="button" style="--x:${h.x}%;--y:${h.y}%"
      data-hs data-name="${esc(h.label)}" data-service="${esc(s.name)}" data-text="${esc(h.text)}"
      data-price="${s.from ? 'від ' + uah(s.from) + ' ₴' : 'ціна після діагностики'}" data-url="${svcUrl(s.slug)}"
      aria-pressed="${i === 0}"><span class="hs__dot"></span><span class="hs__label">${h.label}</span></button>`;
  }).join('');
  const first = HOTSPOTS[0];
  const fs = svcBySlug(first.slug);
  return `<section class="hero" aria-labelledby="hero-title">
  <div class="hero__bg" aria-hidden="true"></div>
  <div class="container hero__inner">
    <div class="hero__content">
      <p class="hero__badge"><span class="pulse"></span>Bosch Car Service · Київ, Борщагівка</p>
      <h1 class="hero__title" id="hero-title">Ремонт авто з&nbsp;гарантією <span>у партнера Bosch Car&nbsp;Service</span></h1>
      <p class="hero__lead">Мультибрендова СТО повного циклу для легкових авто, бусів і вантажівок. Спочатку діагностика й погоджена з вами вартість — потім ремонт.</p>
      <div class="hero__actions">
        ${btn('Записатися на сервіс', { book: '', cls: 'btn--primary btn--lg' })}
        <a class="hero__phone" href="tel:${SITE.phones[0].tel}" data-track="phone">
          <span class="hero__phone-ic">${icon('phone')}</span>
          <span><small data-open-label>Щодня, без вихідних</small><b>${SITE.phones[0].display}</b></span>
        </a>
      </div>
    </div>
    <div class="hero__visual">
      <div class="car" data-car>
        ${carSvg()}
        ${hs}
      </div>
      <div class="readout" aria-live="polite" data-readout>
        <div class="readout__main">
          <p class="readout__tag">${icon('scan')}<span data-r-name>${first.label}</span></p>
          <p class="readout__text" data-r-text>${first.text}</p>
        </div>
        <div class="readout__side">
          <p class="readout__price" data-r-price>від ${uah(fs.from)} ₴</p>
          <div class="readout__links">
            <a class="readout__more" href="${svcUrl(fs.slug)}" data-r-url>Детальніше</a>
            <button class="btn btn--primary btn--sm" type="button" data-book data-service="${esc(fs.name)}" data-r-book>Записатися</button>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="container">
    <ul class="hero__facts">
      <li><b>з ${SITE.since}</b><span>на ринку обслуговування і ремонту авто</span></li>
      <li><b>${SITE.posts} пост</b><span>для легкових і комерційних авто</span></li>
      <li><b>Bosch</b><span>гарантійний авторизований сервіс з ${SITE.boschSince}</span></li>
      <li><b>Гарантія</b><span>на всі проведені роботи</span></li>
    </ul>
  </div>
</section>
<section class="quickbook-wrap" aria-label="Швидкий запис">
  <div class="container">
    <form class="quickbook" data-lead-form data-source="quickbook" novalidate>
      <div class="quickbook__title"><b>Запис на сервіс</b><span>Займе хвилину — передзвонимо і підберемо час</span></div>
      <div class="field">
        <label for="qb-service">Що потрібно зробити?</label>
        <div class="select"><select id="qb-service" name="service"><option value="">Потрібна консультація</option>${serviceOptions()}</select>${icon('chevron')}</div>
      </div>
      <div class="field">
        <label for="qb-phone">Ваш телефон</label>
        <input id="qb-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+38 (0__) ___-__-__" required data-phone aria-describedby="qb-phone-err">
        <span class="field__err" id="qb-phone-err" role="alert"></span>
      </div>
      <button class="btn btn--primary btn--lg" type="submit"><span>Записатися</span>${icon('arrow', 'btn__ic')}</button>
      <div class="lead-form__success" hidden>
        <span class="lead-form__success-ic">${icon('check')}</span>
        <p class="lead-form__success-title">Заявку прийнято</p>
        <p>Менеджер передзвонить найближчим часом.</p>
      </div>
    </form>
  </div>
</section>`;
}

function symptoms() {
  const rows = SYMPTOMS.map((s) => {
    const svc = svcBySlug(s.to);
    return `<li><a class="symptom" href="${svcUrl(s.to)}">
      <span class="symptom__ic">${icon(s.icon)}</span>
      <span class="symptom__body"><b>${s.text}</b><small>${svc.name}${svc.from ? ` · від ${uah(svc.from)} ₴` : ''}</small></span>
      ${icon('arrow', 'symptom__arrow')}
    </a></li>`;
  }).join('');
  return `<section class="section" aria-labelledby="sym-title">
  <div class="container">
    ${sectionHead({ idx: '01', eyebrow: 'Почніть із симптому', title: 'Що турбує ваш автомобіль?', id: 'sym-title', lead: 'Оберіть, що відбувається з авто, — покажемо, яка послуга потрібна і скільки вона коштує.' })}
    <div class="symptoms">
      <ul class="symptoms__list reveal">${rows}</ul>
      <aside class="symptoms__aside reveal">
        <p class="symptoms__aside-k">${icon('scan')} Не знайшли свій випадок?</p>
        <p class="symptoms__aside-t">Комп'ютерна діагностика від ${uah(750)} ₴ покаже точну причину</p>
        <p class="symptoms__aside-p">Майстер погодить з вами обсяг робіт і вартість до початку ремонту — без сюрпризів у рахунку.</p>
        ${btn('Записатися на діагностику', { book: "Комп'ютерна діагностика", cls: 'btn--light btn--block' })}
      </aside>
    </div>
  </div>
</section>`;
}

function servicesIndex() {
  const rows = CATEGORIES.map((c, i) => {
    const list = SERVICES.filter((s) => s.cat === c.id);
    const links = list.map((s) => `<li><a href="${svcUrl(s.slug)}"><span>${esc(s.name)}</span><em>${s.from ? 'від ' + uah(s.from) + ' ₴' : ''}</em></a></li>`).join('');
    return `<div class="sindex__row reveal">
      <div class="sindex__cat"><span class="sindex__num">${String(i + 1).padStart(2, '0')}</span><p>${icon(c.icon)}${esc(c.name)}</p></div>
      <ul class="sindex__list">${links}</ul>
    </div>`;
  }).join('');
  return `<section class="section section--tint" aria-labelledby="svc-title">
  <div class="container">
    ${sectionHead({ idx: '02', eyebrow: 'Послуги', title: 'Сервісна станція повного циклу', id: 'svc-title', lead: 'Від заміни оливи до ремонту двигуна — усе на одній СТО. Ціни орієнтовні: точну вартість для вашого авто назве менеджер.', link: { url: href('posluhy/'), label: 'Каталог послуг' } })}
    <div class="sindex">${rows}</div>
  </div>
</section>`;
}

function segments() {
  return `<section class="section" aria-labelledby="seg-title">
  <div class="container">
    ${sectionHead({ idx: '03', eyebrow: 'Будь-який транспорт', title: 'Від легковика до 20-тонного тягача', id: 'seg-title' })}
    <div class="segments">
      <a class="segment reveal" href="${href('posluhy/')}">
        <span class="segment__ic">${icon('car')}</span>
        <span class="segment__k">Легкові авто</span>
        <span class="segment__t">Мультибрендовий сервіс: діагностика, ТО, ремонт двигуна, ходової, електрики та клімату.</span>
        <span class="segment__go">Послуги ${icon('arrow')}</span>
      </a>
      <a class="segment reveal" href="${href('busy/')}">
        <span class="segment__ic">${icon('bus')}</span>
        <span class="segment__k">Буси та мікроавтобуси</span>
        <span class="segment__t">Окремі дільниці для вантажних бусів і пасажирських мікроавтобусів: Sprinter, Crafter, Transporter, Master.</span>
        <span class="segment__go">СТО для бусів ${icon('arrow')}</span>
      </a>
      <a class="segment segment--dark reveal" href="${href('vantazhivky/')}">
        <span class="segment__ic">${icon('truck')}</span>
        <span class="segment__k">Вантажівки</span>
        <span class="segment__t">Окремий цех для вантажівок від 5 до 20 тонн, причепів і напівпричепів. Тахографи.</span>
        <span class="segment__go">СТО для вантажівок ${icon('arrow')}</span>
      </a>
    </div>
  </div>
</section>`;
}

function process() {
  return `<section class="section section--tint" aria-labelledby="proc-title">
  <div class="container">
    ${sectionHead({ idx: '04', eyebrow: 'Прозорий процес', title: 'Ви знаєте ціну до початку ремонту', id: 'proc-title', lead: 'Жодних робіт без вашої згоди. Ось як проходить візит на СТО Автопан.' })}
    ${processSteps()}
  </div>
</section>`;
}

function trust() {
  return `<section class="trust" aria-labelledby="trust-title">
  <div class="container trust__inner">
    <div class="trust__lead reveal">
      <p class="eyebrow eyebrow--light">Чому Автопан</p>
      <h2 class="trust__title" id="trust-title">Партнер Бош Авто Сервіс і гарантійний авторизований сервіс бренду в Україні</h2>
      <p class="trust__p">З ${SITE.boschSince} року СТО Автопан входить до мережі Bosch Car Service. Якість обслуговування та запчастин перевіряється в кілька етапів.</p>
      ${btn('Про СТО', { href: href('pro-nas/'), cls: 'btn--ghost-light' })}
    </div>
    <div class="trust__big reveal" aria-hidden="true"><span>${SITE.since}</span><small>рік заснування</small></div>
    <ul class="trust__list">
      <li class="reveal">${icon('shield')}<div><b>Гарантія на всі роботи</b><span>Термін гарантії визначається для кожного ремонту окремо.</span></div></li>
      <li class="reveal">${icon('wrench')}<div><b>${SITE.posts} пост, мультибренд</b><span>Легкові та комерційні авто будь-яких марок.</span></div></li>
      <li class="reveal">${icon('clipboard')}<div><b>Спочатку діагностика</b><span>Обсяг робіт і вартість погоджуємо з власником.</span></div></li>
      <li class="reveal">${icon('pin')}<div><b>Київ і Львів</b><span>Борщагівка та Сигнівка — дві станції Автопан.</span></div></li>
    </ul>
  </div>
</section>`;
}

function pricesTeaser() {
  const pick = ['kompiuterna-diagnostyka', 'zamina-masla-dvyguna', 'remont-hodovoyi-pidvisky', 'rozval-shodzhennya', 'kondytsioner', 'shynomontazh', 'zamina-grm', 'peredprodazhna-diagnostyka'];
  const rows = [];
  pick.forEach((slug) => { const s = svcBySlug(slug); rows.push(...s.price.slice(0, slug === 'shynomontazh' ? 2 : 1).map((p) => ({ name: p[0], price: p[1], url: svcUrl(slug) }))); });
  return `<section class="section" aria-labelledby="price-title">
  <div class="container prices-teaser">
    <div class="prices-teaser__head">
      ${sectionHead({ idx: '05', eyebrow: 'Ціни', title: 'Популярні послуги та ціни', id: 'price-title', lead: SITE.priceNote })}
      <div class="prices-teaser__actions">
        ${btn('Повний прайс', { href: href('tsiny/'), cls: 'btn--dark' })}
        ${btn('Дізнатися ціну для мого авто', { book: '', cls: 'btn--ghost' , ic: null })}
      </div>
    </div>
    <div class="ptable reveal">${priceRows(rows, true)}</div>
  </div>
</section>`;
}

function benefits() {
  return `<section class="section section--tint" aria-labelledby="ben-title">
  <div class="container">
    ${sectionHead({ idx: '06', eyebrow: 'Вигоди', title: 'Ремонт зараз — оплата частинами', id: 'ben-title' })}
    <div class="benefits">
      <div class="benefit benefit--credit reveal">
        <div class="benefit__head">
          <span class="benefit__ic">${icon('card')}</span>
          <div><h3>Ремонт у кредит до ${uah(CREDIT.max)} грн</h3><p>Через ${CREDIT.partner}: до ${CREDIT.months} місяців, попереднє рішення за 10 хвилин.</p></div>
        </div>
        ${creditCalc('home')}
        <a class="link-arrow" href="${href('kredyt/')}">Умови та порядок оформлення ${icon('arrow')}</a>
      </div>
      <div class="benefit benefit--loyal reveal">
        <div class="benefit__head">
          <span class="benefit__ic">${icon('gift')}</span>
          <div><h3>${LOYALTY.percent}% повертаються бонусами</h3><p>Програма лояльності Bosch Car Service Автопан.</p></div>
        </div>
        <ul class="loyal-mini">
          ${LOYALTY.rules.slice(1, 5).map((r) => `<li><b>${r.k}</b><span>${r.v}</span></li>`).join('')}
        </ul>
        <a class="link-arrow" href="${href('bonusy/')}">Усі правила програми ${icon('arrow')}</a>
      </div>
    </div>
  </div>
</section>`;
}

function faq() {
  return `<section class="section" aria-labelledby="faq-title">
  <div class="container faq-wrap">
    <div>
      ${sectionHead({ idx: '08', eyebrow: 'Питання', title: 'Часті питання', id: 'faq-title' })}
      <p class="faq-wrap__p">Не знайшли відповідь? Зателефонуйте — менеджер проконсультує безкоштовно.</p>
      ${phoneLink('faq-wrap__phone')}
      <a class="link-arrow" href="${href('faq/')}">Усі питання ${icon('arrow')}</a>
    </div>
    ${faqList(FAQ.slice(0, 6))}
  </div>
</section>`;
}

function finalCta() {
  return `<section class="final" aria-labelledby="final-title">
  <div class="container final__inner">
    <div class="final__text reveal">
      <p class="eyebrow eyebrow--light">Запис на сервіс</p>
      <h2 class="final__title" id="final-title">Залиште заявку — ми передзвонимо й підберемо зручний час</h2>
      <ul class="final__points">
        <li>${icon('check')}Безкоштовна консультація менеджера</li>
        <li>${icon('check')}Вартість погоджуємо до початку робіт</li>
        <li>${icon('check')}Гарантія на всі проведені роботи</li>
      </ul>
      <p class="final__or">Або телефонуйте: ${phoneLink()}</p>
    </div>
    <div class="final__form reveal">${leadForm({ id: 'f', title: 'Онлайн-запис', source: 'final' })}</div>
  </div>
</section>`;
}

export function homePage() {
  const body = [
    hero(), symptoms(), servicesIndex(), segments(), process(), trust(), pricesTeaser(), benefits(),
    `<section class="section section--tint" aria-labelledby="loc-title"><div class="container">${sectionHead({ idx: '07', eyebrow: 'Де нас знайти', title: 'Дві станції: Київ і Львів', id: 'loc-title' })}${locationsBlock()}</div></section>`,
    faq(), finalCta(),
  ].join('\n');
  return page({
    path: '',
    title: 'СТО Автопан — ремонт авто в Києві | Bosch Car Service на Борщагівці',
    desc: 'Мультибрендова СТО повного циклу на Борщагівці: діагностика, ТО, ремонт легкових авто, бусів і вантажівок. Партнер Bosch Car Service. Гарантія на всі роботи. ☎ +38 098 623 21 12',
    body,
    bodyClass: 'has-final',
  });
}
