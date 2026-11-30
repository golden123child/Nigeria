/* ============================================================
   FIELDWORK AFRICA — NIGERIA PANEL PAGE
   Rendering engine: all numbers come from js/data.js
   ============================================================ */
(function () {
  'use strict';
  var D = window.FWA_DATA;
  var RED = '#C62828', GREEN = '#008751', AMBER = '#F9A825', SLATE = '#22303C';
  var isTouch = window.matchMedia('(hover: none)').matches;

  /* ---------- helper: format numbers ---------- */
  function fmt(n, decimals) {
    if (decimals > 0) return Number(n).toFixed(decimals);
    return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  /* ---------- animated counters ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count-to'));
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 1600, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * eased, decimals) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counted = new WeakSet();
  function initCounters() {
    var els = document.querySelectorAll('[data-count-to]');
    if (!('IntersectionObserver' in window)) { els.forEach && els.forEach(function (e) { animateCount(e); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && !counted.has(en.target)) {
          counted.add(en.target); animateCount(en.target); io.unobserve(en.target);
        }
      });
    }, { threshold: 0.4 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- sync data.js → DOM (single source of truth) ---------- */
  function syncData() {
    document.querySelectorAll('[data-fwa-join]').forEach(function (a) { a.href = D.links.joinPanel; });
    // Counters read their values from data.js (single source of truth)
    function getPath(path) {
      return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, D);
    }
    document.querySelectorAll('[data-fwa]').forEach(function (el) {
      var v = getPath(el.getAttribute('data-fwa'));
      if (typeof v === 'number') el.setAttribute('data-count-to', v);
    });
  }

  /* ---------- targeting chips ---------- */
  function renderTargeting() {
    var host = document.getElementById('targetingChips');
    if (!host) return;
    host.innerHTML = D.targeting.map(function (t) {
      return '<span class="chip">' + t + '</span>';
    }).join('');
  }

  /* ---------- FAQ + JSON-LD ---------- */
  function renderFaq() {
    var host = document.getElementById('faqList');
    if (!host) return;
    host.innerHTML = D.faq.map(function (f, i) {
      return '<div class="faq-item" data-aos="fade-up" data-aos-delay="' + (i * 40 % 200) + '">' +
        '<button class="faq-q" aria-expanded="false"><span>' + f.q + '</span><i class="ti-angle-down"></i></button>' +
        '<div class="faq-a"><p>' + f.a + '</p></div></div>';
    }).join('');
    host.querySelectorAll('.faq-q').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.parentElement, body = item.querySelector('.faq-a'), open = item.classList.contains('open');
        host.querySelectorAll('.faq-item.open').forEach(function (o) {
          o.classList.remove('open'); o.querySelector('.faq-a').style.maxHeight = null;
          o.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
        });
        if (!open) {
          item.classList.add('open'); body.style.maxHeight = body.scrollHeight + 'px';
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
    // JSON-LD
    var ld = {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: D.faq.map(function (f) {
        return { '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } };
      })
    };
    var el = document.getElementById('fwaJsonLd');
    if (el) el.textContent = JSON.stringify(ld);
  }

  /* ---------- demographics insights per tab ---------- */
  var INSIGHTS = {
    age: [
      'The panel skews <b>digitally active</b> — mirroring Nigeria\u2019s young, mobile-first population, with strong coverage of the 18\u201334 core consumer segment.',
      'Older cohorts are deliberately boosted through <b>face-to-face recruitment</b> to keep 45+ targets reachable.'
    ],
    gender: [
      'Gender balance is monitored every quarter and rebalanced through targeted top-up recruitment.',
      'Quotas ensure your study can enforce <b>exact gender splits</b> where the research design requires it.'
    ],
    region: [
      'Coverage spans all <b>six geopolitical zones</b>, weighted to population and connectivity — with South-West depth anchored by Lagos.',
      'North-East and rural targets are supported with <b>face-to-face top-up sampling</b> where online incidence is low.'
    ]
  };
  function renderInsights(tab) {
    var host = document.getElementById('demoInsights');
    if (!host) return;
    host.innerHTML = INSIGHTS[tab].map(function (t) {
      return '<div class="insight"><i class="ti-check-box"></i><p>' + t + '</p></div>';
    }).join('');
  }

  /* ---------- charts ---------- */
  Chart.defaults.font.family = "'Open Sans', sans-serif";
  Chart.defaults.color = '#5E6B77';
  // Guard for environments without ResizeObserver (embedded webviews etc.)
  if (!window.ResizeObserver) {
    window.ResizeObserver = function () {
      this.observe = function () {}; this.unobserve = function () {}; this.disconnect = function () {};
    };
  }
  var demoChart = null, deviceChart = null;

  function renderDemoChart(tab) {
    var data = D.demographics[tab];
    var ctx = document.getElementById('demoChart');
    if (!ctx) return;
    var existing = (Chart.getChart && Chart.getChart(ctx)) || demoChart;
    if (existing && existing.destroy) existing.destroy();
    demoChart = null;
    var cfg = {
      type: 'bar',
      data: {
        labels: data.labels,
        datasets: [
          { label: 'FWA Panel', data: data.panel, backgroundColor: RED, borderRadius: 6, maxBarThickness: 26 },
          { label: 'General Population', data: data.census, backgroundColor: GREEN, borderRadius: 6, maxBarThickness: 26 }
        ]
      },
      options: {
        indexAxis: 'y', responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: function (c) { return c.dataset.label + ': ' + c.parsed.x + '%'; } } } },
        scales: {
          x: { ticks: { callback: function (v) { return v + '%'; } }, grid: { color: '#EDF1EF' }, max: 40 },
          y: { grid: { display: false }, ticks: { font: { weight: 600 } } }
        }
      }
    };
    var chart = new Chart(ctx, cfg);
    demoChart = chart;
    renderInsights(tab);
  }

  function renderDeviceChart() {
    var ctx = document.getElementById('deviceChart');
    if (!ctx) return;
    var existing = Chart.getChart && Chart.getChart(ctx);
    if (existing && existing.destroy) existing.destroy();
    deviceChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: D.demographics.devices.labels,
        datasets: [{
          data: D.demographics.devices.values,
          backgroundColor: [GREEN, RED, AMBER],
          borderWidth: 3, borderColor: '#fff', hoverOffset: 6
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: '62%',
        plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, padding: 12 } } }
      }
    });
  }

  function initTabs() {
    var tabs = document.querySelectorAll('.demo-tab');
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        tabs.forEach(function (x) { x.classList.remove('active'); x.setAttribute('aria-selected', 'false'); });
        t.classList.add('active'); t.setAttribute('aria-selected', 'true');
        renderDemoChart(t.getAttribute('data-tab'));
      });
    });
    renderDemoChart('age');
    renderDeviceChart();
  }

  /* ---------- mobile nav ---------- */
  function initNav() {
    var toggle = document.getElementById('navToggle'), links = document.getElementById('navLinks');
    if (!toggle) return;
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
    // scrollspy
    var sections = ['glance', 'demographics', 'why', 'methodology', 'coverage', 'faq'];
    if ('IntersectionObserver' in window) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            links.querySelectorAll('li').forEach(function (li) { li.classList.remove('active'); });
            var li = links.querySelector('a[href="#' + en.target.id + '"]');
            if (li) li.parentElement.classList.add('active');
          }
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      sections.forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
    }
  }

  /* ---------- boot ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    syncData();
    renderTargeting();
    renderFaq();
    initCounters();
    initTabs();
    initNav();
    if (window.AOS) AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, disable: isTouch ? false : false });
  });
})();
