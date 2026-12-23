(function () {
  // Mobile menu
  var btn = document.querySelector('.vtg-nav__menu');
  var menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    btn.setAttribute('aria-controls', 'mobile-menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.documentElement.classList.toggle('menu-open', open);
      var hdr = menu.closest('.vtg-nav'); if (hdr) hdr.classList.toggle('menu-on', open);
      var use = btn.querySelector('use'); if (use) use.setAttribute('href', open ? '#i-close' : '#i-menu');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) { menu.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); document.documentElement.classList.remove('menu-open'); var hdr = menu.closest('.vtg-nav'); if (hdr) hdr.classList.remove('menu-on'); var use = btn.querySelector('use'); if (use) use.setAttribute('href', '#i-menu'); }
    });
  }

  // Photo placeholders: show the expected file name while photos are missing
  document.querySelectorAll('.ph img').forEach(function (img) {
    function miss() { img.style.visibility = 'hidden'; img.closest('.ph').classList.add('is-missing'); }
    if (img.complete && img.naturalWidth === 0) miss();
    img.addEventListener('error', miss);
  });
})();

// Collapsibles: always open on desktop, closed on mobile until tapped
(function () {
  var mq = window.matchMedia('(max-width: 720px)');
  var items = document.querySelectorAll('details.mx');
  function sync() {
    items.forEach(function (d) {
      if (!mq.matches) { d.open = true; }
      else if (!d.dataset.touched) { d.open = false; }
    });
  }
  items.forEach(function (d) {
    var sum = d.querySelector('summary');
    if (sum) sum.addEventListener('click', function (e) {
      if (!mq.matches) { e.preventDefault(); return; }
      d.dataset.touched = '1';
    });
  });
  sync();
  if (mq.addEventListener) mq.addEventListener('change', sync); else mq.addListener(sync);
})();

// Step form: one question at a time; without JS all steps show and the form posts as is
(function () {
  var form = document.querySelector('form.wiz');
  if (!form) return;
  form.classList.add('is-js');
  var panels = form.querySelectorAll('.wiz__panel');
  var steps = form.querySelectorAll('.wiz__step');
  var back = form.querySelector('.wiz__back'), next = form.querySelector('.wiz__next'), send = form.querySelector('.wiz__send');
  var sum = form.querySelector('.wiz__sum');
  var cur = 1, last = panels.length;

  function label(name) {
    var c = form.querySelector('input[name="' + name + '"]:checked');
    return c ? c.parentNode.querySelector('.opt__t').textContent : '';
  }
  function show(n) {
    cur = n;
    panels.forEach(function (p) { p.hidden = +p.dataset.step !== n; });
    steps.forEach(function (s) {
      var k = +s.dataset.for;
      s.classList.toggle('is-current', k === n);
      s.classList.toggle('is-done', k < n);
      if (k === n) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current');
    });
    back.hidden = n === 1;
    next.hidden = n === last;
    send.hidden = n !== last;
    if (n === last && sum) sum.textContent = [label('type'), label('area')].filter(Boolean).join(' · ');
  }
  function valid(n) {
    var p = form.querySelector('.wiz__panel[data-step="' + n + '"]');
    var ok = Array.prototype.every.call(p.querySelectorAll('[required]'), function (el) {
      if (el.type === 'radio') return !!p.querySelector('input[name="' + el.name + '"]:checked');
      return el.value.trim() !== '';
    });
    p.querySelector('.wiz__err').hidden = ok;
    return ok;
  }
  next.addEventListener('click', function () { if (valid(cur)) { show(cur + 1); panels[cur - 1].querySelector('legend').focus(); } });
  back.addEventListener('click', function () { show(cur - 1); });
  form.addEventListener('submit', function (e) { if (!valid(cur)) e.preventDefault(); });
  // A tile choice on a tiles-only step moves on by itself
  form.querySelectorAll('.wiz__panel[data-step="1"] input[type=radio]').forEach(function (r) {
    r.addEventListener('change', function () { setTimeout(function () { if (cur === 1) { valid(1); show(2); } }, 180); });
  });
  form.querySelectorAll('legend').forEach(function (l) { l.tabIndex = -1; });
  show(1);
})();

// Version D service cards: the hovered or focused card turns blue
(function () {
  var cards = document.querySelectorAll('.dcard');
  if (!cards.length) return;
  function on(c) { cards.forEach(function (x) { x.classList.toggle('is-on', x === c); }); }
  cards.forEach(function (c) { c.addEventListener('mouseenter', function () { on(c); }); c.addEventListener('focus', function () { on(c); }); });
})();

// Sticky menu: black bar after the page leaves the top
(function () {
  var nav = document.querySelector('.vtg-nav--over');
  if (!nav) return;
  function sync() { nav.classList.toggle('is-scrolled', window.scrollY > 8); }
  sync();
  window.addEventListener('scroll', sync, { passive: true });
})();

// Contact page: area tabs and map zones
(function () {
  var tabs = document.querySelectorAll('.mp__tab[data-region]');
  if (!tabs.length) return;
  function pick(r) {
    tabs.forEach(function (t) { var on = t.dataset.region === r; t.classList.toggle('is-on', on); t.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    document.querySelectorAll('.mp__zone').forEach(function (z) { z.classList.toggle('is-on', z.dataset.region === r); });
    document.querySelectorAll('.mp__list').forEach(function (l) { l.hidden = l.dataset.region !== r; });
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { pick(t.dataset.region); }); });
  document.querySelectorAll('.mp__zone').forEach(function (z) { z.addEventListener('click', function () { pick(z.dataset.region); }); });
  pick('central');
})();

// Projects page: filter by type of work
(function () {
  var btns = document.querySelectorAll('.pjf');
  if (!btns.length) return;
  var items = document.querySelectorAll('.pj, .rz'), empty = document.querySelector('.pjs__empty');
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.dataset.filter, n = 0;
      btns.forEach(function (x) { var on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      items.forEach(function (it) { var show = f === 'all' || (' ' + (it.dataset.type || '') + ' ').indexOf(' ' + f + ' ') > -1; it.hidden = !show; if (show) n++; });
      if (empty) empty.hidden = n > 0;
      // Hide a block (projects or gallery) when the filter leaves it empty
      document.querySelectorAll('.rzs, .pjs').forEach(function (sec) {
        var any = [].some.call(sec.querySelectorAll('.pj, .rz'), function (x) { return !x.hidden; });
        sec.querySelectorAll('.svp__head, .rzs__grid, .pjs__grid').forEach(function (el) { el.hidden = !any; });
      });
    });
  });
})();

// Parallax: photos drift up/down inside their frames while scrolling
(function () {
  var imgs = [].slice.call(document.querySelectorAll('img[data-parallax]'));
  if (!imgs.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ticking = false;
  function update() {
    var vh = window.innerHeight;
    imgs.forEach(function (img) {
      var r = img.parentNode.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1 .. 1
      var k = img.dataset.parallax === 'ride' ? -0.3 : 0.22; // 'ride': shaft walls slide down, as if riding up in the lift
      img.style.transform = 'translate3d(0,' + (p * r.height * k).toFixed(1) + 'px,0)';
    });
    ticking = false;
  }
  document.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true, capture: true });
  window.addEventListener('resize', update);
  update();
})();

// Mobile bottom bar: appears after half a screen of scrolling
(function () {
  var root = document.documentElement;
  function sync() { root.classList.toggle('bar-on', window.scrollY > window.innerHeight * 0.5); }
  sync();
  window.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
})();

// Footer groups: open on desktop, collapsed on mobile until tapped
(function () {
  var mq = window.matchMedia('(max-width: 720px)');
  var items = document.querySelectorAll('details.fxa');
  function sync() { items.forEach(function (d) { d.open = !mq.matches; }); }
  items.forEach(function (d) { d.querySelector('summary').addEventListener('click', function (e) { if (!mq.matches) e.preventDefault(); }); });
  sync();
  if (mq.addEventListener) mq.addEventListener('change', sync); else mq.addListener(sync);
})();

// Top strip: shown at the top of the page, hidden once the page scrolls
(function () {
  var root = document.documentElement;
  if (!document.querySelector('.topbar')) return;
  function sync() { root.classList.toggle('tb-off', window.scrollY > 8); }
  sync(); window.addEventListener('scroll', sync, { passive: true });
})();

// Lightbox: links with data-lb open the full-size photo; arrows, swipe and Esc
(function () {
  var links = [].slice.call(document.querySelectorAll('a[data-lb]'));
  if (!links.length) return;
  var box = document.createElement('div');
  box.className = 'lb'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Photo viewer');
  box.innerHTML = '<img class="lb__img" alt=""><button type="button" class="lb__btn lb__close" aria-label="Close">&times;</button><button type="button" class="lb__btn lb__prev" aria-label="Previous photo">&#8592;</button><button type="button" class="lb__btn lb__next" aria-label="Next photo">&#8594;</button><p class="lb__n"></p>';
  document.body.appendChild(box);
  var img = box.querySelector('.lb__img'), n = box.querySelector('.lb__n'), cur = 0, last = null;
  function show(i) {
    cur = (i + links.length) % links.length;
    var a = links[cur], t = a.querySelector('img');
    img.src = a.getAttribute('href'); img.alt = t ? t.alt : '';
    n.textContent = (cur + 1) + ' / ' + links.length;
  }
  function open(i) { last = document.activeElement; show(i); box.hidden = false; document.documentElement.classList.add('lb-open'); box.querySelector('.lb__close').focus(); }
  function close() { box.hidden = true; img.removeAttribute('src'); document.documentElement.classList.remove('lb-open'); if (last) last.focus(); }
  links.forEach(function (a, i) { a.addEventListener('click', function (e) { e.preventDefault(); open(i); }); });
  box.querySelector('.lb__close').addEventListener('click', close);
  box.querySelector('.lb__prev').addEventListener('click', function () { show(cur - 1); });
  box.querySelector('.lb__next').addEventListener('click', function () { show(cur + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(cur - 1);
    else if (e.key === 'ArrowRight') show(cur + 1);
    else if (e.key === 'Tab') { var f = [].slice.call(box.querySelectorAll('button')), k = f.indexOf(document.activeElement); e.preventDefault(); f[(k + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); }
  });
  var x0 = null;
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); x0 = null; });
})();

// Service departments: one entry per page, with words people use to describe a fault.
// Add a department here when you add a lift-*.html page, so search can find it.
var VTG_GP = { repairs: 'lift-repairs-and-servicing.html', mechanical: 'mechanical-lift-repairs.html', electrical: 'electrical-lift-repairs.html', installation: 'lift-installation-and-modernisation.html' };
function vtgHref(d) { return VTG_GP[d[2]] + '#' + d[0]; }
var VTG_DEPTS = [
  ['lift-small-repairs', 'Small repairs', 'repairs', 'broken button buttons indicator display lamp light bulb not working stopped stuck fault breakdown out of service switch sensor call quick minor small repair'],
  ['lift-major-repairs', 'Major repairs', 'repairs', 'major big repair overhaul replace component hydraulic valve pump oil leak cylinder jack ram parts downtime planned works'],
  ['lift-servicing', 'Servicing and maintenance', 'repairs', 'service servicing maintenance contract planned visit lubrication adjustment check report routine'],
  ['lift-testing', 'Testing and inspection', 'repairs', 'test testing inspection loler thorough examination insurance insurer safety gear governor overspeed buffer load test weights certificate report'],
  ['lift-consultation', 'Consultation', 'repairs', 'advice consultation survey condition report quote second opinion compare tender repair or replace budget'],
  ['lift-monitoring-security', 'Monitoring and security', 'repairs', 'monitoring remote alarm emergency phone telephone autodialler trapped communication access control fob card restricted floor security'],
  ['lift-shaft-cleaning', 'Shaft and pit cleaning', 'repairs', 'clean cleaning dirty dust debris rubbish oil water pit shaft flooding'],
  ['lift-rope-replacement', 'Rope replacement and re-roping', 'mechanical', 'rope ropes wire worn broken strands stretched re-roping roping tension suspension hoist'],
  ['lift-sheaves-pulleys', 'Sheaves and pulleys', 'mechanical', 'sheave sheaves pulley pulleys groove grooves slipping slip traction diverter'],
  ['lift-bearing-replacement', 'Bearing replacement', 'mechanical', 'bearing bearings noise noisy grinding squeal squeaking humming vibration hot heat play wobble motor'],
  ['lift-machine-replacement', 'Machine replacement', 'mechanical', 'machine motor gearbox gear traction drive worn new machine replace brake brakes leaking gear oil'],
  ['lift-guide-rail-alignment', 'Guide rail alignment', 'mechanical', 'guide rail rails shoes rough ride shaking jerky jerking bumpy vibration knocking alignment plumbing brackets'],
  ['lift-derusting-preservation', 'Derusting and preservation', 'mechanical', 'rust rusty corrosion corroded water damp flood pit steel paint coating preservation mothball'],
  ['lift-controllers-inverters', 'Controllers and inverters', 'electrical', 'controller control panel inverter drive vfd electrical electric wiring fuse trip tripping error code fault code display power safety circuit relay board pcb levelling stops between floors'],
  ['lift-installation', 'Lift installation', 'installation', 'new lift install installation passenger goods platform scenic glass building new build'],
  ['lift-modernisation', 'Modernisation', 'installation', 'modernise modernisation upgrade old obsolete outdated spare parts unavailable replace controller replacement'],
  ['lift-shaft-preparation', 'Shaft preparation', 'installation', 'shaft preparation builder construction main contractor pit headroom survey measure brackets'],
  ['lift-fire-stopping', 'Fire stopping', 'installation', 'fire stopping firestopping fire safety compartment seal sealing penetration gaps holes landing door fire rating'],
  ['lift-door-car-refurbishment', 'Refurbishment of doors and car interiors', 'installation', 'door doors will not close won\'t close not opening opening slow banging noisy door operator motor lock locks rollers track hanger landing car interior cabin panels floor lighting handrail mirror refurbishment refurbish lobby']
];
function vtgFind(q) {
  var words = q.toLowerCase().replace(/[^a-z0-9' -]/g, ' ').split(/\s+/).filter(function (w) { return w.length > 2 && ['the', 'and', 'lift', 'lifts', 'elevator', 'our', 'not', 'has', 'with', 'for', 'very', 'keeps', 'its', 'my', 'is'].indexOf(w) < 0; });
  if (!words.length) return null;
  return VTG_DEPTS.map(function (d) {
    var hay = (d[1] + ' ' + d[3]).toLowerCase().split(/\s+/), score = 0;
    words.forEach(function (w) {
      var stem = w.replace(/(ing|ed|es|s|y)$/, '');
      if (hay.indexOf(w) > -1) score += 3;
      else if (stem.length > 2 && hay.some(function (h) { return h.indexOf(stem) === 0; })) score += 2;
    });
    return { d: d, score: score };
  }).filter(function (r) { return r.score > 0; }).sort(function (a, b) { return b.score - a.score; })
    .filter(function (r, i, all) { return r.score >= all[0].score * 0.5; }); // drop weak side matches
}

// Services page: tabs by specialism and a search that matches a described fault to departments
(function () {
  var grid = document.querySelector('.dpx__grid'), box = document.getElementById('dps-q');
  if (!grid || !box) return;
  var tabs = document.querySelectorAll('.dpf'), tiles = [].slice.call(grid.children), input = document.getElementById('dps-q');
  var note = document.getElementById('dps-n'), empty = document.querySelector('.dpx__empty');
  function setTab(g) {
    tabs.forEach(function (t) { var on = t.dataset.filter === g; t.classList.toggle('is-on', on); t.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  }
  function show(g) {
    setTab(g);
    tiles.forEach(function (li) { li.hidden = g !== 'all' && li.dataset.group !== g; li.style.order = ''; });
    empty.hidden = true; note.textContent = '';
  }
  function search() {
    var res = vtgFind(input.value);
    if (!res) { show('all'); return; }
    setTab('all');
    var rank = {}; res.forEach(function (r, i) { rank[r.d[0]] = i; });
    tiles.forEach(function (li) { var r = rank[li.dataset.slug]; li.hidden = r === undefined; li.style.order = r === undefined ? '' : r; });
    empty.hidden = res.length > 0;
    note.textContent = res.length ? (res.length === 1 ? '1 department matches' : res.length + ' departments match') : '';
  }
  input.addEventListener('input', search);
  // Old links such as services.html#mechanical go to the group page
  var GP = { repairs: 'lift-repairs-and-servicing.html', mechanical: 'mechanical-lift-repairs.html', electrical: 'electrical-lift-repairs.html', installation: 'lift-installation-and-modernisation.html' };
  var h = location.hash.slice(1);
  if (GP[h]) location.replace(GP[h]);
})();

// Header search: a magnifier button opens a panel that suggests departments as you type
(function () {
  var btns = document.querySelectorAll('.vtg-nav__search');
  if (!btns.length) return;
  var dlg = document.createElement('div');
  dlg.className = 'srch'; dlg.hidden = true;
  dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.setAttribute('aria-labelledby', 'srch-l');
  dlg.innerHTML = '<div class="srch__box"><div class="srch__top"><label id="srch-l" for="srch-q" class="srch__l">What is wrong with your lift?</label><button type="button" class="srch__x" aria-label="Close search"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>' +
    '<input id="srch-q" class="srch__q" type="search" autocomplete="off" placeholder="For example: doors will not close">' +
    '<ul class="srch__r" aria-live="polite"></ul><p class="srch__all"><a href="services.html">See all services</a></p></div>';
  document.body.appendChild(dlg);
  var q = dlg.querySelector('.srch__q'), list = dlg.querySelector('.srch__r'), opener = null;
  var groups = { repairs: 'Repairs and service', mechanical: 'Mechanical', electrical: 'Electrical', installation: 'Installation and modernisation' };
  function render() {
    var res = vtgFind(q.value);
    list.textContent = '';
    if (!res) return;
    if (!res.length) {
      var li = document.createElement('li'); li.className = 'srch__none';
      li.innerHTML = 'No match yet. <a href="contact.html">Describe the fault to us</a> or call +44 7851 751 556.';
      list.appendChild(li); return;
    }
    res.slice(0, 5).forEach(function (r) {
      var li = document.createElement('li'), a = document.createElement('a'), t = document.createElement('span'), g = document.createElement('span');
      a.href = vtgHref(r.d); t.className = 'srch__t'; t.textContent = r.d[1]; g.className = 'srch__g'; g.textContent = groups[r.d[2]];
      a.appendChild(t); a.appendChild(g); li.appendChild(a); list.appendChild(li);
    });
  }
  function open(b) { opener = b; dlg.hidden = false; document.documentElement.classList.add('srch-on'); setTimeout(function () { q.focus(); }, 30); }
  function close() { dlg.hidden = true; document.documentElement.classList.remove('srch-on'); if (opener) opener.focus(); }
  btns.forEach(function (b) { b.addEventListener('click', function () { open(b); }); });
  q.addEventListener('input', render);
  dlg.querySelector('.srch__x').addEventListener('click', close);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') {
      var f = [].slice.call(dlg.querySelectorAll('button, input, a[href]')), i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
})();

// Homepage: describe the fault, get links to matching departments
(function () {
  var q = document.getElementById('home-q');
  if (!q) return;
  var list = document.getElementById('home-r');
  var groups = { repairs: 'Repairs and service', mechanical: 'Mechanical', electrical: 'Electrical', installation: 'Installation and modernisation' };
  q.addEventListener('input', function () {
    var res = vtgFind(q.value);
    list.textContent = '';
    if (!res) return;
    if (!res.length) {
      var li = document.createElement('li'); li.className = 'hsr__none';
      li.innerHTML = 'No match yet. <a href="contact.html">Describe the fault to us</a> or <a href="services.html">see all services</a>.';
      list.appendChild(li); return;
    }
    res.slice(0, 4).forEach(function (r) {
      var li = document.createElement('li'), a = document.createElement('a'), t = document.createElement('span'), g = document.createElement('span');
      a.href = vtgHref(r.d); t.className = 'hsr__t'; t.textContent = r.d[1]; g.className = 'hsr__g'; g.textContent = groups[r.d[2]];
      a.appendChild(t); a.appendChild(g); li.appendChild(a); list.appendChild(li);
    });
  });
})();

// Catalogue and group pages: a link ending in #department opens that department in place
(function () {
  function openFromHash() {
    var id = location.hash.slice(1);
    if (!id) return;
    var li = document.getElementById(id);
    var d = li && li.querySelector('details.dpo');
    if (!d) return;
    d.open = true;
    setTimeout(function () { li.scrollIntoView({ block: 'start' }); }, 30);
  }
  window.addEventListener('hashchange', openFromHash);
  openFromHash();
})();

// Projects mosaic: photos come in one after another as they scroll into view
(function () {
  var items = [].slice.call(document.querySelectorAll('.mzg .mz'));
  if (!items.length || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  items.forEach(function (el) { el.classList.add('is-wait'); });
  var mzObs = new IntersectionObserver(function (entries) {
    var shown = entries.filter(function (e) { return e.isIntersecting; });
    shown.forEach(function (e, i) {
      e.target.style.animationDelay = (i * 70) + 'ms';
      e.target.classList.remove('is-wait'); e.target.classList.add('is-in');
      mzObs.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach(function (el) { mzObs.observe(el); });
})();
