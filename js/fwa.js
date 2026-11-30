/* ============================================================================
   FIELDWORK AFRICA — NIGERIA ONLINE PANEL
   Shared engine for all pages. Reads everything from FWA_DATA (js/data.js).
   ============================================================================ */
(function () {
  'use strict';

  var D = window.FWA_DATA || {};
  document.documentElement.classList.add('js');

  /* ---------- helpers ---------------------------------------------------- */
  function resolve(path) {
    return path.split('.').reduce(function (o, k) { return o ? o[k] : undefined; }, D);
  }
  function fmtNum(v, dec) {
    if (dec > 0) return v.toFixed(dec);
    return Math.round(v).toLocaleString('en-US');
  }

  /* ---------- header: scrolled state ------------------------------------- */
  var navWrap = document.getElementById('navWrap');
  function onScroll() { if (navWrap) navWrap.classList.toggle('scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile nav -------------------------------------------------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- active nav link --------------------------------------------- */
  var page = document.body.getAttribute('data-page') || 'home';
  document.querySelectorAll('.nav .nav-link[data-nav]').forEach(function (a) {
    if (a.getAttribute('data-nav') === page) a.classList.add('active');
  });

  /* ---------- join-the-panel CTAs (hard requirement) ----------------------- */
  document.querySelectorAll('[data-fwa-join]').forEach(function (a) {
    a.setAttribute('href', (D.links && D.links.joinPanel) || '#');
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener');
  });

  /* ---------- back to top (injected, no markup needed) ----------------------- */
  var toTop = document.createElement('button');
  toTop.className = 'to-top';
  toTop.setAttribute('aria-label', 'Back to top');
  toTop.innerHTML = '<i class="ti-angle-up"></i>';
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  document.body.appendChild(toTop);
  window.addEventListener('scroll', function () {
    toTop.classList.toggle('show', window.scrollY > 700);
  }, { passive: true });

  /* ---------- footer year --------------------------------------------------- */
  document.querySelectorAll('[data-fwa-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- animated counters: [data-fwa] --------------------------------- */
  var counters = [];
  document.querySelectorAll('[data-fwa]').forEach(function (el) {
    var val = resolve(el.getAttribute('data-fwa'));
    var arrIdx = el.getAttribute('data-fwa-array');
    if (arrIdx !== null && Array.isArray(val)) val = val[parseInt(arrIdx, 10)];
    if (typeof val !== 'number') return;
    var dec = parseInt(el.getAttribute('data-fwa-decimals') || '0', 10);
    var suffix = el.getAttribute('data-fwa-suffix') || '';
    var plus = el.hasAttribute('data-fwa-plus');
    el.textContent = fmtNum(0, dec) + suffix + (plus ? '+' : '');
    counters.push({ el: el, val: val, dec: dec, suffix: suffix, plus: plus, done: false });
  });
  function runCounter(c) {
    var dur = 1400, t0 = null;
    function tick(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      c.el.textContent = fmtNum(c.val * eased, c.dec) + c.suffix + (c.plus ? '+' : '');
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if (counters.length && 'IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        counters.forEach(function (c) {
          if (c.el === en.target && !c.done) { c.done = true; runCounter(c); }
        });
        cio.unobserve(en.target);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { cio.observe(c.el); });
  } else {
    counters.forEach(function (c) { c.el.textContent = fmtNum(c.val, c.dec) + c.suffix + (c.plus ? '+' : ''); });
  }

  /* ---------- reveal on scroll ---------------------------------------------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); rio.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { rio.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- targeting chips ------------------------------------------------ */
  document.querySelectorAll('[data-chips]').forEach(function (box) {
    (D.targeting || []).forEach(function (t) {
      var s = document.createElement('span');
      s.className = 'chip';
      s.innerHTML = '<i class="ti-check"></i>' + t;
      box.appendChild(s);
    });
  });

  /* ---------- quality checklist ------------------------------------------------ */
  document.querySelectorAll('[data-quality]').forEach(function (box) {
    (D.quality || []).forEach(function (q) {
      var d = document.createElement('div');
      d.className = 'check-item';
      d.innerHTML = '<i class="ti-check-box"></i><div><strong>' + q.t + '</strong><span>' + q.d + '</span></div>';
      box.appendChild(d);
    });
  });

  /* ---------- FAQ accordion ------------------------------------------------------ */
  document.querySelectorAll('[data-faq]').forEach(function (box) {
    var kind = box.getAttribute('data-faq');
    var lists = kind === 'all'
      ? [{ cat: 'clients', items: D.faqClients || [] }, { cat: 'panelists', items: D.faqPanelists || [] }]
      : [{ cat: kind, items: kind === 'panelists' ? (D.faqPanelists || []) : (D.faqClients || []) }];
    lists.forEach(function (grp) {
      grp.items.forEach(function (f, i) {
        var det = document.createElement('details');
        det.className = 'faq-item';
        det.setAttribute('data-cat', grp.cat);
        if (kind === 'all' ? (grp.cat === 'clients' && i === 0) : i === 0) det.setAttribute('open', '');
        det.innerHTML = '<summary><span>' + f.q + '</span><i class="ti-angle-down"></i></summary>' +
                        '<div class="faq-a"><span class="faq-tag ' + grp.cat + '">' + (grp.cat === 'clients' ? 'For clients' : 'For panelists') + '</span>' + f.a + '</div>';
        box.appendChild(det);
      });
    });
  });

  /* ---------- FAQ live search + category pills (faq.html) ------------------------- */
  var faqSearch = document.getElementById('faqSearch');
  if (faqSearch) {
    var faqState = { q: '', cat: 'all' };
    var faqItems = document.querySelectorAll('.faq-wrap .faq-item');
    var faqEmpty = document.getElementById('faqEmpty');
    var faqResult = document.getElementById('faqResult');
    var pills = document.querySelectorAll('.faq-pill');
    var cats = { all: 0, clients: 0, panelists: 0 };
    faqItems.forEach(function (it) {
      var c = it.getAttribute('data-cat');
      cats.all++; cats[c]++;
      it._q = (it.querySelector('summary span').textContent + ' ' + it.querySelector('.faq-a').textContent).toLowerCase();
    });
    pills.forEach(function (p) {
      var b = p.querySelector('.faq-count');
      if (b) b.textContent = cats[p.getAttribute('data-cat')] || 0;
      p.addEventListener('click', function () {
        pills.forEach(function (x) { x.classList.remove('active'); });
        p.classList.add('active');
        faqState.cat = p.getAttribute('data-cat');
        applyFaqFilter();
      });
    });
    function applyFaqFilter() {
      var q = faqState.q.trim().toLowerCase();
      var shown = 0;
      faqItems.forEach(function (it) {
        var ok = (faqState.cat === 'all' || it.getAttribute('data-cat') === faqState.cat) &&
                 (!q || it._q.indexOf(q) !== -1);
        it.style.display = ok ? '' : 'none';
        if (ok) shown++;
      });
      if (faqEmpty) faqEmpty.style.display = shown ? 'none' : 'block';
      if (faqResult) faqResult.textContent = shown + ' of ' + faqItems.length + ' questions';
    }
    faqSearch.addEventListener('input', function () { faqState.q = this.value; applyFaqFilter(); });
    applyFaqFilter();
  }

  /* ---------- coverage grid + filter --------------------------------------------- */
  var covGrid = document.querySelector('[data-coverage]');
  if (covGrid) {
    var covInput = document.getElementById('covSearch');
    var regionBtns = document.querySelectorAll('.region-btn');
    var countEl = document.querySelector('[data-cov-count]');
    var state = { q: '', region: 'All' };

    function renderCoverage() {
      var all = D.countries || [];
      var q = state.q.trim().toLowerCase();
      var list = all.filter(function (c) {
        return (state.region === 'All' || c.region === state.region) &&
               (!q || c.name.toLowerCase().indexOf(q) !== -1);
      });
      covGrid.innerHTML = '';
      list.forEach(function (c) {
        var a = document.createElement('a');
        a.className = 'cov-card' + (c.featured ? ' featured' : '');
        a.href = c.featured ? 'index.html' : (D.links ? D.links.contactMain : '#');
        if (!c.featured) { a.target = '_blank'; a.rel = 'noopener'; }
        a.innerHTML = '<img src="images/flags/' + c.code + '.svg" alt="' + c.name + ' flag" loading="lazy">' +
                      '<span>' + c.name + '</span>';
        covGrid.appendChild(a);
      });
      if (!list.length) {
        covGrid.innerHTML = '<p class="cov-empty" style="display:block">No market matches your search — ask us about custom recruitment.</p>';
      }
      if (countEl) countEl.textContent = 'Showing ' + list.length + ' of ' + all.length + ' markets';
    }
    if (covInput) covInput.addEventListener('input', function () { state.q = this.value; renderCoverage(); });
    regionBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        regionBtns.forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        state.region = b.getAttribute('data-region') || 'All';
        renderCoverage();
      });
    });
    renderCoverage();
  }

  /* ---------- literal text injection: [data-fwa-text] ----------------------- */
  document.querySelectorAll('[data-fwa-text]').forEach(function (el) {
    var v = resolve(el.getAttribute('data-fwa'));
    if (v !== undefined && v !== null) el.textContent = v;
  });

  /* ---------- panel vs census table (#pvCensusTable) ------------------------- */
  var pv = document.getElementById('pvCensusTable');
  if (pv && D.demographics) {
    var tb = pv.querySelector('tbody');
    function row(label, p, c, hl) {
      var tr = document.createElement('tr');
      if (hl) tr.className = 'hl';
      var idx = c ? Math.round(p / c * 100) : 0;
      var cls = idx >= 110 ? ' up' : (idx <= 90 ? ' down' : '');
      tr.innerHTML = '<td>' + label + '</td>' +
        '<td class="num">' + p + '%</td>' +
        '<td><span class="pct-bar' + (hl ? '' : ' census') + '"><b style="width:' + Math.min(p * 2.5, 100) + '%"></b></span> <span style="font-size:.8rem;color:#8B93A0">' + c + '%</span></td>' +
        '<td class="num"><span class="idx' + cls + '">' + idx + '</span></td>';
      tb.appendChild(tr);
    }
    var demo = D.demographics;
    for (var i = 0; i < demo.age.labels.length; i++) {
      var isCore = i === 1; /* 25-34 core consumer segment */
      row('Age ' + demo.age.labels[i], demo.age.panel[i], demo.age.census[i], isCore);
    }
    for (var j = 0; j < demo.region.labels.length; j++) {
      row(demo.region.labels[j], demo.region.panel[j], demo.region.census[j], j === 0);
    }
  }

  /* ---------- coverage preview chips (home) ------------------------------------- */
  var covPrev = document.querySelector('[data-cov-preview]');
  if (covPrev) {
    var PICK = ['ng', 'gh', 'ke', 'za', 'eg', 'ma', 'ci', 'tz'];
    (D.countries || []).filter(function (c) { return PICK.indexOf(c.code) !== -1; })
      .sort(function (a, b) { return PICK.indexOf(a.code) - PICK.indexOf(b.code); })
      .forEach(function (c) {
        var a = document.createElement('a');
        a.className = 'chip';
        a.href = 'coverage.html';
        a.innerHTML = '<img src="images/flags/' + c.code + '.svg" alt="" style="width:24px;height:18px;object-fit:cover;border-radius:3px;box-shadow:0 1px 2px rgba(15,23,42,.2)" loading="lazy">' + c.name;
        covPrev.appendChild(a);
      });
  }

  /* ---------- demographics tabs ----------------------------------------------------- */
  var tabBtns = document.querySelectorAll('.tab-btn[data-tab]');
  var chartRegistry = [];
  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      tabBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      document.querySelectorAll('.tab-pane').forEach(function (p) { p.classList.remove('active'); });
      var pane = document.getElementById('tab-' + btn.getAttribute('data-tab'));
      if (pane) pane.classList.add('active');
      setTimeout(function () { chartRegistry.forEach(function (ch) { try { ch.resize(); } catch (e) {} }); }, 80);
    });
  });

  /* ---------- charts ------------------------------------------------------------------ */
  function chartOpts(extra) {
    var o = {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { font: { family: "'Inter', sans-serif", size: 12 }, color: '#5B6B7C', usePointStyle: true, padding: 18 }
        },
        tooltip: {
          backgroundColor: '#0F172A', padding: 12, cornerRadius: 8,
          titleFont: { family: "'Source Serif 4', serif", size: 12 },
          bodyFont: { family: "'Inter', sans-serif", size: 12 }
        }
      }
    };
    return Object.assign(o, extra || {});
  }
  function makeBar(ctx, labels, ds) {
    return new Chart(ctx, {
      type: 'bar',
      data: { labels: labels, datasets: ds },
      options: chartOpts({
        scales: {
          x: { grid: { display: false }, ticks: { font: { family: "'Inter', sans-serif", size: 12 }, color: '#5B6B7C' }, border: { color: '#E5EAF0' } },
          y: { grid: { color: '#EEF2F6' }, border: { display: false }, ticks: { font: { family: "'Inter', sans-serif", size: 11 }, color: '#8B97A5', callback: function (v) { return v + '%'; } }, max: 40, beginAtZero: true }
        }
      })
    });
  }
  function makeDoughnut(ctx, labels, values, colors) {
    return new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: labels.map(function (l, i) { return l + ' — ' + values[i] + '%'; }),
        datasets: [{ data: values, backgroundColor: colors, borderColor: '#fff', borderWidth: 3, hoverOffset: 8 }]
      },
      options: chartOpts({ cutout: '62%' })
    });
  }
  if (window.Chart) {
    var DEM = D.demographics || {};
    var ageEl = document.getElementById('chartAge');
    if (ageEl) chartRegistry.push(makeBar(ageEl.getContext('2d'), DEM.age.labels, [
      { label: 'FWA Panel', data: DEM.age.panel, backgroundColor: '#B7000C', borderRadius: 6, maxBarThickness: 44 },
      { label: 'Census (18+)', data: DEM.age.census, backgroundColor: '#008751', borderRadius: 6, maxBarThickness: 44 }
    ]));
    var regionEl = document.getElementById('chartRegion');
    if (regionEl) {
      var rOpts = chartOpts({
        indexAxis: 'y',
        scales: {
          x: { grid: { color: '#EEF2F6' }, border: { display: false }, ticks: { font: { family: "'Inter', sans-serif", size: 11 }, color: '#8B97A5', callback: function (v) { return v + '%'; } }, max: 40, beginAtZero: true },
          y: { grid: { display: false }, ticks: { font: { family: "'Inter', sans-serif", size: 12 }, color: '#5B6B7C' }, border: { color: '#E5EAF0' } }
        }
      });
      chartRegistry.push(new Chart(regionEl.getContext('2d'), {
        type: 'bar',
        data: {
          labels: DEM.region.labels,
          datasets: [
            { label: 'FWA Panel', data: DEM.region.panel, backgroundColor: '#B7000C', borderRadius: 6, maxBarThickness: 22 },
            { label: 'Census', data: DEM.region.census, backgroundColor: '#008751', borderRadius: 6, maxBarThickness: 22 }
          ]
        },
        options: rOpts
      }));
    }
    var genderEl = document.getElementById('chartGender');
    if (genderEl) chartRegistry.push(makeDoughnut(genderEl.getContext('2d'), DEM.gender.labels, DEM.gender.panel, ['#B7000C', '#008751']));
    var devEl = document.getElementById('chartDevices');
    if (devEl) chartRegistry.push(makeDoughnut(devEl.getContext('2d'), DEM.devices.labels, DEM.devices.values, ['#B7000C', '#008751', '#F9A825']));
  }

  /* ---------- contact form (mailto composer, no backend needed) -------------------------- */
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var g = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var subject = 'Nigeria panel enquiry — ' + (g('f-need') || 'general') + ' (' + (g('f-company') || 'new client') + ')';
      var body = 'Name: ' + g('f-name') +
        '\nEmail: ' + g('f-email') +
        '\nCompany: ' + g('f-company') +
        '\nInterest: ' + g('f-need') +
        '\n\nMessage:\n' + g('f-message');
      window.location.href = 'mailto:' + D.contact.email +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
      var note = document.getElementById('formDone');
      if (note) note.style.display = 'block';
    });
  }
})();
