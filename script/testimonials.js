/* Client testimonials.
   EDIT HERE: replace each quote with the client's real words and set sample:false.
   While sample is true the card shows a "Sample quote" tag so nothing reads as a genuine review. */
(function () {
  'use strict';

  var testimonials = [
    {
      client: 'Smile City Center',
      sector: 'Dental clinic, Lebanon',
      url: 'https://www.smilecitycenter.com',
      domain: 'smilecitycenter.com',
      shot: 'assets/work/smile-city-center.webp',
      quote: 'Patients now find us, read about each treatment and book from their phone. The site finally looks like the clinic we run.',
      name: '[Client name]',
      role: '[Role], Smile City Center',
      sample: true
    },
    {
      client: 'Objectives KSA',
      sector: 'Executive search, Saudi Arabia',
      url: 'https://www.objectives.com.sa',
      domain: 'objectives.com.sa',
      shot: 'assets/work/objectives-ksa.webp',
      quote: 'They understood the executive audience we speak to. The result is calm, credible and easy for candidates and clients to navigate.',
      name: '[Client name]',
      role: '[Role], Objectives KSA',
      sample: true
    },
    {
      client: 'Fresh Fragrancy',
      sector: 'Fragrance & skincare store',
      url: 'https://www.freshfragrancy.co',
      domain: 'freshfragrancy.co',
      shot: 'assets/work/fresh-fragrancy.webp',
      quote: 'Our store is fast, the products look the way they should, and managing orders is simple for our team.',
      name: '[Client name]',
      role: '[Role], Fresh Fragrancy',
      sample: true
    },
    {
      client: 'Seif Beauty Clinic',
      sector: 'Aesthetic clinic, Lebanon',
      url: 'https://www.seifbeautyclinic-lb.com',
      domain: 'seifbeautyclinic-lb.com',
      shot: 'assets/work/seif-beauty-clinic.webp',
      quote: 'From the first call to launch, everything was clear. We get enquiries through the site that used to come only by phone.',
      name: '[Client name]',
      role: '[Role], Seif Beauty Clinic',
      sample: true
    },
    {
      client: 'August',
      sector: 'Handbag e-commerce store',
      url: 'https://www.augustlb.com',
      domain: 'augustlb.com',
      shot: 'assets/work/august.webp',
      quote: 'The shop feels like our brand. Customers move from browsing to checkout without asking us for help.',
      name: '[Client name]',
      role: '[Role], August',
      sample: true
    }
  ];

  var root = document.getElementById('tm');
  if (!root || !testimonials.length) return;

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rail = root.querySelector('.tm-rail');
  var panel = root.querySelector('.tm-panel');
  var quoteEl = root.querySelector('.tm-quote');
  var nameEl = root.querySelector('.tm-name');
  var roleEl = root.querySelector('.tm-role');
  var avatarEl = root.querySelector('.tm-avatar');
  var sampleEl = root.querySelector('.tm-sample');
  var linkEl = root.querySelector('.tm-link');
  var linkText = root.querySelector('.tm-link-text');
  var shotEl = root.querySelector('.tm-shot img');
  var domainEl = root.querySelector('.tm-domain');
  var sectorEl = root.querySelector('.tm-sector');
  var countEl = root.querySelector('.tm-count');
  var indicator = root.querySelector('.tm-indicator');
  var current = -1;
  var tabs = [];

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function initials(t) {
    var src = /^\[/.test(t.name) ? t.client : t.name;
    return src.replace(/&/g, '').split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w.charAt(0); }).join('').toUpperCase();
  }

  testimonials.forEach(function (t, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'tm-tab';
    b.id = 'tm-tab-' + i;
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', 'tm-panel');
    b.innerHTML = '<span class="tm-tab-num">' + pad(i + 1) + '</span><span class="tm-tab-name"></span>';
    b.querySelector('.tm-tab-name').textContent = t.client;
    b.addEventListener('click', function () { show(i, true); });
    rail.insertBefore(b, indicator);
    tabs.push(b);
    var pre = new Image(); pre.src = t.shot;
  });

  rail.addEventListener('keydown', function (e) {
    var k = e.key, n = tabs.length, to = null;
    if (k === 'ArrowRight' || k === 'ArrowDown') to = (current + 1) % n;
    else if (k === 'ArrowLeft' || k === 'ArrowUp') to = (current - 1 + n) % n;
    else if (k === 'Home') to = 0;
    else if (k === 'End') to = n - 1;
    if (to === null) return;
    e.preventDefault();
    show(to, true);
    tabs[to].focus();
  });

  root.querySelector('.tm-prev').addEventListener('click', function () { show((current - 1 + tabs.length) % tabs.length, true); });
  root.querySelector('.tm-next').addEventListener('click', function () { show((current + 1) % tabs.length, true); });

  function moveIndicator() {
    var tab = tabs[current];
    if (!tab) return;
    indicator.style.width = tab.offsetWidth + 'px';
    indicator.style.transform = 'translateX(' + tab.offsetLeft + 'px)';
  }
  window.addEventListener('resize', moveIndicator);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);

  function fill(t, i) {
    quoteEl.textContent = t.quote;
    nameEl.textContent = t.name;
    roleEl.textContent = t.role;
    avatarEl.textContent = initials(t);
    sampleEl.hidden = !t.sample;
    linkEl.href = t.url;
    linkText.textContent = 'Visit ' + t.domain;
    shotEl.src = t.shot;
    shotEl.alt = t.client + ' website homepage';
    domainEl.textContent = t.domain;
    sectorEl.textContent = t.sector;
    countEl.textContent = pad(i + 1) + ' / ' + pad(testimonials.length);
  }

  function show(i, user) {
    if (i === current) return;
    var first = current === -1;
    current = i;
    tabs.forEach(function (b, j) {
      var on = j === i;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
      b.classList.toggle('is-active', on);
    });
    panel.setAttribute('aria-labelledby', 'tm-tab-' + i);
    moveIndicator();
    if (user && tabs[i].scrollIntoView && rail.scrollWidth > rail.clientWidth) {
      rail.scrollTo({ left: tabs[i].offsetLeft - 16, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    if (first || reduceMotion) { fill(testimonials[i], i); return; }
    root.classList.add('is-leaving');
    setTimeout(function () {
      fill(testimonials[i], i);
      root.classList.remove('is-leaving');
    }, 260);
  }

  show(0, false);

  // Gentle cursor tilt on the site preview (fine pointers only)
  var frame = root.querySelector('.tm-frame');
  if (frame && !reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var visual = root.querySelector('.tm-visual');
    visual.addEventListener('pointermove', function (e) {
      var r = visual.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      frame.style.transform = 'rotateY(' + (-8 + x * 8).toFixed(2) + 'deg) rotateX(' + (4 - y * 6).toFixed(2) + 'deg)';
    });
    visual.addEventListener('pointerleave', function () { frame.style.transform = ''; });
  }
})();
