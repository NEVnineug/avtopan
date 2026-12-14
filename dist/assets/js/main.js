/* СТО Автопан — клієнтська логіка (без залежностей) */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.dataLayer = window.dataLayer || [];
  var track = function (event, data) { var o = { event: event }; for (var k in data) o[k] = data[k]; window.dataLayer.push(o); };

  /* ---------- Header: позиція, стан при скролі ---------- */
  var header = $('[data-header]');
  var mbar = $('[data-mbar]');
  function setHeaderVar() {
    if (!header) return;
    var b = Math.max(0, header.getBoundingClientRect().bottom);
    document.documentElement.style.setProperty('--header-bottom', b + 'px');
  }
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY;
      if (header) header.classList.toggle('is-scrolled', y > 8);
      if (mbar) mbar.classList.toggle('is-on', y > 420);
      setHeaderVar();
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', setHeaderVar);
  onScroll();

  /* ---------- Мобільне меню ---------- */
  var burger = $('[data-burger]');
  var nav = $('[data-nav]');
  function setMenu(open) {
    if (!burger || !nav) return;
    setHeaderVar();
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('is-locked', open);
  }
  if (burger) burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (nav && nav.classList.contains('is-open')) { setMenu(false); burger.focus(); }
      $$('.nav__item.is-open').forEach(closeSub);
    }
  });
  window.matchMedia('(min-width: 1061px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });

  /* Підменю (клавіатура / тач / мобільне) */
  function closeSub(item) { item.classList.remove('is-open'); var t = $('.nav__toggle', item); if (t) t.setAttribute('aria-expanded', 'false'); }
  $$('.nav__toggle').forEach(function (t) {
    t.addEventListener('click', function (e) {
      e.stopPropagation();
      var item = t.closest('.nav__item');
      var open = !item.classList.contains('is-open');
      $$('.nav__item.is-open').forEach(function (i) { if (i !== item) closeSub(i); });
      item.classList.toggle('is-open', open);
      t.setAttribute('aria-expanded', String(open));
      setHeaderVar();
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav__item')) $$('.nav__item.is-open').forEach(closeSub);
  });

  /* ---------- Статус «відчинено зараз» (час Києва) ---------- */
  var SCHEDULE = { 1: [8, 20], 2: [8, 20], 3: [8, 20], 4: [8, 20], 5: [8, 20], 6: [9, 18], 0: [9, 18] };
  function kyivNow() {
    try {
      var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Kyiv', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
      var map = {}; parts.forEach(function (p) { map[p.type] = p.value; });
      var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return { d: days[map.weekday], h: +map.hour, m: +map.minute };
    } catch (err) { var n = new Date(); return { d: n.getDay(), h: n.getHours(), m: n.getMinutes() }; }
  }
  function openState() {
    var n = kyivNow(); var s = SCHEDULE[n.d]; var t = n.h + n.m / 60;
    if (t >= s[0] && t < s[1]) return { open: true, text: 'Відчинено до ' + s[1] + ':00' };
    var next = t < s[0] ? s[0] : SCHEDULE[(n.d + 1) % 7][0];
    return { open: false, text: 'Зачинено · відкриємось ' + (t < s[0] ? 'сьогодні' : 'завтра') + ' о ' + next + ':00' };
  }
  var st = openState();
  $$('[data-open-status]').forEach(function (el) {
    el.innerHTML = '<span class="status-dot' + (st.open ? ' is-open' : '') + '"></span><span><b>' + st.text + '</b><span class="topbar__sched"> · Пн–Пт 8–20, Сб–Нд 9–18</span></span>';
  });
  $$('[data-open-status-full]').forEach(function (el) {
    el.innerHTML = '<span class="status-dot' + (st.open ? ' is-open' : '') + '"></span>' + st.text;
  });
  $$('[data-open-label]').forEach(function (el) {
    el.innerHTML = '<span class="status-dot' + (st.open ? ' is-open' : '') + '"></span>' + (st.open ? st.text : 'Залиште заявку — передзвонимо');
  });

  /* ---------- Модальне вікно запису ---------- */
  var modal = $('[data-modal]');
  var lastFocus = null;
  function openModal(service) {
    if (!modal) return;
    lastFocus = document.activeElement;
    var form = $('form', modal);
    resetForm(form);
    var sel = $('select[name="service"]', modal);
    if (sel) {
      sel.value = '';
      if (service) { $$('option', sel).forEach(function (o) { if (o.textContent === service) sel.value = o.value || o.textContent; }); }
    }
    setMenu(false);
    if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
    document.body.classList.add('is-locked');
    setTimeout(function () { var f = $('input[name="phone"]', modal); if (f && window.innerWidth > 720) f.focus(); }, 60);
    track('booking_open', { service: service || '' });
  }
  function closeModal() {
    if (!modal) return;
    if (typeof modal.close === 'function' && modal.open) modal.close(); else modal.removeAttribute('open');
  }
  if (modal) {
    modal.addEventListener('close', function () { document.body.classList.remove('is-locked'); if (lastFocus && lastFocus.focus) lastFocus.focus(); });
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    $$('[data-modal-close]', modal).forEach(function (b) { b.addEventListener('click', closeModal); });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-book]');
    if (!b) return;
    e.preventDefault();
    openModal(b.getAttribute('data-service') || '');
  });
  $$('[data-track="phone"]').forEach(function (a) { a.addEventListener('click', function () { track('phone_click', { phone: a.getAttribute('href') }); }); });

  /* ---------- Маска телефону ---------- */
  function digits(v) { return (v || '').replace(/\D/g, ''); }
  function normalize(d) {
    if (d.indexOf('380') === 0) d = d.slice(3);
    else if (d.indexOf('38') === 0 && d.length > 10) d = d.slice(2);
    else if (d.indexOf('80') === 0 && d.length >= 11) d = d.slice(1);
    if (d && d[0] !== '0') d = '0' + d;
    return d.slice(0, 10);
  }
  function formatPhone(v) {
    var d = normalize(digits(v));
    if (!d) return '';
    var out = '+38 (' + d.slice(0, 3);
    if (d.length >= 3) out += ') ';
    if (d.length > 3) out += d.slice(3, 6);
    if (d.length > 6) out += '-' + d.slice(6, 8);
    if (d.length > 8) out += '-' + d.slice(8, 10);
    return out;
  }
  $$('[data-phone]').forEach(function (inp) {
    inp.addEventListener('focus', function () { if (!inp.value) inp.value = '+38 (0'; });
    inp.addEventListener('blur', function () { if (digits(inp.value).length <= 3) inp.value = ''; });
    inp.addEventListener('input', function (e) {
      if (e.inputType && e.inputType.indexOf('delete') === 0) return;
      inp.value = formatPhone(inp.value);
    });
  });
  function phoneValid(v) { return normalize(digits(v)).length === 10; }

  /* ---------- Відправлення форм ---------- */
  var ENDPOINT = (document.querySelector('meta[name="form-endpoint"]') || {}).content || '';
  function setErr(field, msg) {
    if (!field) return;
    field.classList.toggle('is-invalid', !!msg);
    var e = $('.field__err', field); if (e) e.textContent = msg || '';
  }
  function resetForm(form) {
    if (!form) return;
    form.reset();
    var s = $('.lead-form__success', form); if (s) s.hidden = true;
    $$('.field', form).forEach(function (f) { setErr(f, ''); });
  }
  function toast(msg) {
    var t = $('[data-toast]'); if (!t) return;
    t.textContent = msg; t.classList.add('is-on');
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('is-on'); }, 4200);
  }
  $$('[data-lead-form]').forEach(function (form) {
    var phone = $('input[name="phone"]', form);
    if (phone) phone.addEventListener('input', function () { if (phoneValid(phone.value)) setErr(phone.closest('.field'), ''); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!phone || !phoneValid(phone.value)) {
        setErr(phone && phone.closest('.field'), 'Вкажіть номер у форматі +38 (0XX) XXX-XX-XX');
        if (phone) phone.focus();
        return;
      }
      var data = {};
      $$('input, select, textarea', form).forEach(function (f) { if (f.name) data[f.name] = f.value.trim(); });
      data.phone = '+38' + normalize(digits(data.phone));
      data.source = form.getAttribute('data-source') || 'form';
      data.page = location.pathname;
      data.title = document.title;
      var btn = $('button[type="submit"]', form);
      if (btn) btn.classList.add('is-loading');
      var done = function () {
        if (btn) btn.classList.remove('is-loading');
        var s = $('.lead-form__success', form);
        if (s) s.hidden = false;
        track('lead_submit', { source: data.source, service: data.service || '' });
        try { var log = JSON.parse(localStorage.getItem('avtopan_leads') || '[]'); log.push({ t: Date.now(), d: data }); localStorage.setItem('avtopan_leads', JSON.stringify(log.slice(-20))); } catch (err) { /* ignore */ }
      };
      if (!ENDPOINT) { setTimeout(done, 450); return; }
      fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); done(); })
        .catch(function () {
          if (btn) btn.classList.remove('is-loading');
          toast('Не вдалося надіслати заявку. Зателефонуйте нам: +38 098 623 21 12');
        });
    });
  });

  /* ---------- Hero: інтерактивна схема авто ---------- */
  var readout = $('[data-readout]');
  var hotspots = $$('[data-hs]');
  function activate(h) {
    if (!readout || h.classList.contains('is-active')) return;
    hotspots.forEach(function (x) { x.classList.toggle('is-active', x === h); x.setAttribute('aria-pressed', String(x === h)); });
    $('[data-r-name]', readout).textContent = h.dataset.name;
    $('[data-r-text]', readout).textContent = h.dataset.text;
    $('[data-r-price]', readout).textContent = h.dataset.price;
    $('[data-r-url]', readout).setAttribute('href', h.dataset.url);
    $('[data-r-book]', readout).setAttribute('data-service', h.dataset.service);
    readout.classList.remove('is-swap'); void readout.offsetWidth; readout.classList.add('is-swap');
  }
  hotspots.forEach(function (h) {
    h.addEventListener('click', function () { activate(h); stopAuto(); });
    h.addEventListener('mouseenter', function () { if (window.matchMedia('(hover: hover)').matches) { activate(h); stopAuto(); } });
    h.addEventListener('focus', function () { activate(h); stopAuto(); });
  });
  var autoTimer = null;
  function stopAuto() { clearInterval(autoTimer); autoTimer = null; }
  if (hotspots.length && !reduceMotion) {
    var idx = 0;
    var car = $('[data-car]');
    var startAuto = function () {
      if (autoTimer) return;
      autoTimer = setInterval(function () { idx = (idx + 1) % hotspots.length; activate(hotspots[idx]); }, 3600);
    };
    if ('IntersectionObserver' in window && car) {
      new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) startAuto(); else stopAuto(); }); }).observe(car);
    }
    if (readout) readout.addEventListener('mouseenter', stopAuto);
  }

  /* ---------- Калькулятори ---------- */
  var fmt = function (n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' '); };
  function fill(r) { var p = (r.value - r.min) / (r.max - r.min) * 100; r.style.setProperty('--p', p + '%'); }
  $$('[data-credit-calc]').forEach(function (c) {
    var sum = $('[data-sum]', c), months = $('[data-months]', c), rate = +c.getAttribute('data-rate') / 100;
    var upd = function () {
      fill(sum); fill(months);
      var s = +sum.value, m = +months.value;
      $('[data-out-sum]', c).textContent = fmt(s) + ' грн';
      $('[data-out-months]', c).textContent = m + ' міс.';
      $('[data-out-pay]', c).textContent = fmt(s / m + s * rate) + ' грн/міс';
    };
    sum.addEventListener('input', upd); months.addEventListener('input', upd); upd();
  });
  $$('[data-loyal-calc]').forEach(function (c) {
    var sum = $('[data-sum]', c);
    var upd = function () { fill(sum); var s = +sum.value; $('[data-out-sum]', c).textContent = fmt(s) + ' грн'; $('[data-out-bonus]', c).textContent = fmt(s * 0.03) + ' бонусів'; };
    sum.addEventListener('input', upd); upd();
  });

  /* ---------- Фільтр каталогу послуг ---------- */
  var chips = $$('[data-filter]');
  chips.forEach(function (ch) {
    ch.addEventListener('click', function () {
      var f = ch.getAttribute('data-filter');
      chips.forEach(function (x) { x.classList.toggle('is-active', x === ch); x.setAttribute('aria-pressed', String(x === ch)); });
      $$('[data-group]').forEach(function (g) {
        var show = f === 'all' || g.getAttribute('data-group') === f;
        g.hidden = !show;
        if (show) g.classList.add('is-in');
      });
    });
  });

  /* ---------- Пошук у прайсі ---------- */
  var ps = $('[data-price-search]');
  if (ps) {
    ps.addEventListener('input', function () {
      var q = ps.value.trim().toLowerCase();
      var any = false;
      $$('[data-pgroup]').forEach(function (g) {
        var vis = 0;
        $$('tr[data-row]', g).forEach(function (r) { var m = !q || r.getAttribute('data-row').indexOf(q) > -1; r.hidden = !m; if (m) vis++; });
        g.hidden = vis === 0; if (vis) { any = true; g.classList.add('is-in'); }
      });
      $('[data-price-empty]').hidden = any;
    });
  }

  /* ---------- Карта (завантаження за запитом) ---------- */
  $$('[data-map-load]').forEach(function (b) {
    b.addEventListener('click', function () {
      var wrap = b.closest('[data-map]');
      var f = document.createElement('iframe');
      f.src = wrap.getAttribute('data-src');
      f.title = 'Карта проїзду до СТО Автопан';
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      wrap.appendChild(f); b.remove();
    });
  });

  /* ---------- Поява блоків при скролі ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Рік у футері ---------- */
  $$('[data-year]').forEach(function (y) { y.textContent = new Date().getFullYear(); });
})();
