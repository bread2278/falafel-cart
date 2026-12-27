/* Style guide: builds this page from the live design system.
   - Tokens: parsed from the :root block of ../css/site.css, with their comments.
   - Components: cloned from ../index.html, ../menu.html and ../catering.html, so markup and classes match the live pages.
   - Type figures: measured from the rendered specimens.
   Nothing here defines a style; it only reads and arranges. */
(function () {
  'use strict';

  var CSS_URL = '../css/site.css';
  var HOME_URL = '../';
  var MENU_URL = '../menu.html';
  var CATERING_URL = '../catering.html';
  var statusEl = document.getElementById('sg-status');

  function h(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'style') n.setAttribute('style', attrs[k]);
      else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  /* ---------- Tokens ---------- */

  // Returns [{ name, value, note, group }] in source order.
  function parseRoot(css) {
    var m = css.match(/:root\s*\{([\s\S]*?)\n\}/);
    if (!m) return [];
    var body = m[1], out = [], group = '';
    var re = /\/\*([\s\S]*?)\*\/|(--[\w-]+)\s*:\s*([^;]+);([ \t]*\/\*([\s\S]*?)\*\/)?/g, x;
    while ((x = re.exec(body))) {
      if (x[1] !== undefined) { group = x[1].replace(/\s+/g, ' ').trim(); continue; }
      out.push({ name: x[2], value: x[3].trim(), note: x[5] ? x[5].replace(/\s+/g, ' ').trim() : '', group: group });
    }
    return out;
  }

  function kindOf(t) {
    var n = t.name, v = t.value;
    if (/^--(display|body|mono)$/.test(n)) return 'font';
    if (/^--t-/.test(n)) return 'type';
    if (/^--s-\d+$/.test(n) || /^--(gap-sec|pad|gutter|edge|maxw)$/.test(n)) return 'space';
    if (/^--r-|^--lift-|^--rule$/.test(n)) return 'line';
    if (/cubic-bezier|^[\d.]+m?s$/.test(v)) return 'motion';
    if (/-rgb$/.test(n) || /^(#|rgb|hsl)/.test(v) || /gradient\(/.test(v)) return 'colour';
    return 'other';
  }

  var probe = h('div', { style: 'position:absolute;visibility:hidden;pointer-events:none' });
  function resolved(prop, value) {
    document.body.appendChild(probe);
    probe.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;' + prop + ':' + value;
    var cs = getComputedStyle(probe), r = cs[prop.replace(/-(\w)/g, function (_, c) { return c.toUpperCase(); })];
    probe.remove();
    return r;
  }

  function rgbOf(str) {
    var m = str.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    var p = m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  }
  function lum(c) {
    return [c.r, c.g, c.b].map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); })
      .reduce(function (s, v, i) { return s + v * [0.2126, 0.7152, 0.0722][i]; }, 0);
  }
  function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }

  function tokenRow(t, kind) {
    var cssVar = 'var(' + t.name + ')', sample, wide = false, extra = '';
    if (kind === 'colour') {
      var bg = /-rgb$/.test(t.name) ? 'rgb(' + cssVar + ')' : cssVar;
      sample = h('span', { class: 'sg-swatch', style: 'background:' + bg });
      var c = rgbOf(resolved('color', /gradient/.test(t.value) ? 'transparent' : bg));
      var ground = rgbOf(resolved('color', 'var(--ground)'));
      if (c && ground && c.a === 1 && !/gradient/.test(t.value) && t.name !== '--ground') extra = contrast(c, ground).toFixed(2) + ':1 on Asphalt';
    } else if (kind === 'font') {
      sample = h('span', { class: 'sg-aa', style: 'font-family:' + cssVar, text: 'Aa' });
    } else if (kind === 'type') {
      // the fixed steps sit two to a row; the headline sizes need the full width
      var fixed = /px$/.test(t.value);
      wide = !fixed;
      if (!fixed) extra = Math.round(parseFloat(resolved('font-size', cssVar))) + 'px here';
      sample = h('p', { class: 'sg-type' + (fixed ? '' : ' sg-type--display'), style: 'font-size:' + cssVar, text: 'Falafel' });
    } else if (kind === 'space') {
      wide = true;
      var px = resolved('width', cssVar);
      extra = px;
      sample = h('div', { class: 'sg-bar-track' }, [h('div', { class: 'sg-bar', style: 'width:' + cssVar })]);
    } else if (/^--r-/.test(t.name)) {
      sample = h('span', { class: 'sg-radius', style: 'border-radius:' + cssVar });
    } else if (/^--lift-/.test(t.name)) {
      sample = h('span', { class: 'sg-lift', style: 'box-shadow:' + cssVar });
    } else if (t.name === '--rule') {
      sample = h('span', { class: 'sg-rule' });
    } else if (t.name === '--ping') {
      sample = h('span', { class: 'sg-motion' }, [h('span', { class: 'status-mark', 'data-status': 'moving' })]);
    } else {
      sample = h('span');
    }
    var text = h('div', { class: 'sg-token-text' }, [
      h('p', { class: 'sg-name', text: t.name }),
      h('p', { class: 'sg-val', text: t.value + (extra ? '  ·  ' + extra : '') }),
      // A token's own comment, or for colours the palette group comment above it
      // (other groups in :root run on without a closing comment, so they would mislabel).
      (t.note || (kind === 'colour' && t.group)) ? h('p', { class: 'sg-note', text: t.note || t.group }) : null
    ]);
    return h('div', { class: 'sg-token' + (wide ? ' sg-token--wide' : kind === 'type' ? ' sg-size-row' : '') }, wide || kind === 'type' ? [text, sample] : [sample, text]);
  }

  function renderTokens(tokens) {
    var homes = {};
    document.querySelectorAll('[data-kind]').forEach(function (el) { homes[el.getAttribute('data-kind')] = el; });
    tokens.forEach(function (t) {
      var kind = kindOf(t);
      var home = homes[kind] || homes.other;
      home.appendChild(tokenRow(t, kind));
    });
    if (homes.other && homes.other.children.length) document.getElementById('other').hidden = false;
  }

  /* ---------- Components ---------- */

  var home = null, menu = null, catering = null;
  function clone(sel, doc, base) {
    doc = doc || (base ? null : home); base = base || HOME_URL;
    var src = doc ? doc.querySelector(sel) : null;
    if (!src) return h('p', { class: 'sec-note', text: 'Not on the ' + (base === MENU_URL ? 'menu page' : base === CATERING_URL ? 'catering page' : 'homepage') + ' any more: ' + sel });
    var n = document.importNode(src, true);
    [n].concat([].slice.call(n.querySelectorAll('*'))).forEach(function (el) {
      el.removeAttribute('id');
      el.removeAttribute('aria-live');
      var from = new URL(base, location.href);
      var href = el.getAttribute('href');
      if (href && !/^[a-z]+:/i.test(href)) el.setAttribute('href', new URL(href, from).href); // resolve against the page it came from
      var src = el.getAttribute('src');
      if (src) el.setAttribute('src', new URL(src, from).href);
      var set = el.getAttribute('srcset');
      if (set) el.setAttribute('srcset', set.split(',').map(function (c) { var p = c.trim().split(/\s+/); return new URL(p[0], from).href + (p[1] ? ' ' + p[1] : ''); }).join(', '));
    });
    return n;
  }

  var specs = {
    'icon-arrow': function () {
      var arrow = clone('.find .find-arrow');
      return [arrow, h('span', { class: 'sg-size', text: 'Drawn at 26px in the action' })];
    },
    'icon-chevron': function () {
      var sel = clone('.demo-select');
      document.body.appendChild(sel);
      var img = getComputedStyle(sel).backgroundImage;
      sel.remove();
      return [h('span', { class: 'sg-glyph', 'aria-hidden': 'true', style: 'background-image:' + img }), h('span', { class: 'sg-size', text: 'Drawn at 14px in the select' })];
    },
    find: function () {
      var on = clone('.find');
      var off = clone('.find');
      off.setAttribute('tabindex', '0'); // as on the live page: off, but still a stop for the keyboard
      off.setAttribute('role', 'link');
      off.setAttribute('aria-disabled', 'true');
      off.removeAttribute('href');
      off.querySelector('.find-label').textContent = 'Back Wed at 9pm';
      off.querySelector('[data-find-tab]').hidden = true;
      var dock = clone('.dock');
      dock.removeAttribute('aria-hidden');
      var dl = dock.querySelector('a');
      if (dl) dl.removeAttribute('tabindex');
      return [on, off, dock];
    },
    status: function () {
      var states = [['parked', 'parked'], ['moving', 'on the move'], ['lost', 'signal lost'], ['closed', 'packed up'], ['loading', 'finding the cart…'], ['error', 'no live location']];
      return [h('ul', { class: 'sg-marks' }, states.map(function (s) {
        return h('li', null, [h('span', { class: 'status-mark', 'data-status': s[0], 'aria-hidden': 'true' }), h('span', { text: s[1] })]);
      }))];
    },
    'map-marks': function () {
      var NS = 'http://www.w3.org/2000/svg';
      function s(tag, attrs, kids) {
        var n = document.createElementNS(NS, tag);
        Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
        (kids || []).forEach(function (c) { n.appendChild(c); });
        return n;
      }
      function at(node, x, y) { node.setAttribute('transform', 'translate(' + x + ' ' + y + ')'); return node; }
      function word(x, y, text, cls) { var t = s('text', { x: x, y: y, 'text-anchor': 'middle', class: cls }); t.textContent = text; return t; }
      // a usual stop, the next location, the cart parked, and the cart with its signal lost
      var next = at(clone('#m-hot'), 190, 64);
      next.classList.add('is-next');
      var svg = s('svg', { class: 'sg-map', viewBox: '0 0 540 150', role: 'img', 'aria-label': 'A usual stop in amber, the next location in teal, the cart parked, and the cart with its signal lost' }, [
        s('rect', { width: 540, height: 150, class: 'm-block' }),
        at(clone('#m-hot'), 70, 64),
        next,
        s('g', { class: 'm-labels', style: 'font-size:var(--t-14)' }, [word(70, 126, 'Usual stop', 'm-hot-label'), word(190, 126, 'Next location', 'm-hot-label is-next')]),
        at(clone('#m-cart'), 330, 64),
        s('g', { 'data-status': 'lost' }, [at(clone('#m-cart'), 460, 64)])
      ]);
      return [svg];
    },
    log: function () { return [clone('.slide-head'), clone('.log-line')]; },
    photo: function () { return [clone('.menu-photo')]; },
    photos: function () {
      // the Full Menu pairs two photos; the homepage's two are cloned here to show the component
      return [h('div', { class: 'menu-photos' }, [clone('.menu-group:nth-child(1) .menu-photo'), clone('.menu-group:nth-child(2) .menu-photo')])];
    },
    heat: function () {
      // a section heading with its temper mark, then the footer's 1px heat edge at full width
      return [clone('#hours-h'), h('div', { style: 'height:1px;margin-top:var(--s-32);background:var(--heat)' })];
    },
    next: function () {
      var n = clone('.next');
      n.hidden = false;
      var text = n.querySelector('.next-label').nextElementSibling;
      if (text) text.textContent = 'Grand St & 5th Ave, across from the bars on Grand.';
      return [clone('.landmark'), n];
    },
    far: function () {
      // as it looks once answered; here the button is only for show
      var n = clone('.far');
      n.hidden = false;
      n.querySelector('.btn-line').removeAttribute('aria-describedby'); // clones have no ids to point at
      var said = n.querySelector('.far-said');
      said.removeAttribute('role');
      said.textContent = 'About 6 min walk (0.3 miles).';
      return [n];
    },
    phase: function () { return [clone('.phase'), clone('.drop-meta')]; },
    menu: function () {
      var group = clone('.menu-group');
      [].slice.call(group.querySelectorAll('.item')).slice(2).forEach(function (li) { li.remove(); });
      var photo = group.querySelector('.menu-photo');
      if (photo) photo.remove(); // shown in its own row
      var src = home.querySelector('.menu-small');
      var small = h('div', { class: 'menu-small' });
      if (src) {
        small.appendChild(clone('.menu-small > h3'));
        var list = clone('.menu-small > .items');
        [].slice.call(list.querySelectorAll('.item')).slice(2).forEach(function (li) { li.remove(); });
        small.appendChild(list);
      }
      return [group, small];
    },
    night: function () { return [clone('.night'), clone('.night-legend')]; },
    rows: function () {
      var table = clone('.hours-table');
      var rows = [].slice.call(table.querySelectorAll('tbody tr'));
      rows.forEach(function (r, i) { if (i > 1 && !r.classList.contains('off')) r.remove(); });
      return [table];
    },
    demo: function () {
      var d = clone('.demo');
      var p = d.querySelector('.demo-h'), l = d.querySelector('label'), s = d.querySelector('select');
      if (p) p.id = 'sg-demo-h';
      if (l) l.setAttribute('for', 'sg-demo-state');
      if (s) { s.id = 'sg-demo-state'; s.setAttribute('aria-describedby', 'sg-demo-h'); }
      return [d];
    },
    form: function () {
      function field(name) {
        var f = clone('[data-field="' + name + '"]', catering, CATERING_URL);
        // ids were dropped, so tie each lone label to its field again
        var label = f.querySelector('label[for]'), input = f.querySelector('.field-input');
        if (label && input) { input.id = 'sg-f-' + name; label.setAttribute('for', input.id); }
        [f].concat([].slice.call(f.querySelectorAll('[aria-describedby]'))).forEach(function (n) { n.removeAttribute('aria-describedby'); });
        return f;
      }
      var bad = field('phone');
      var input = bad.querySelector('input');
      input.value = '555-0123';
      input.setAttribute('aria-invalid', 'true');
      bad.querySelector('.field-error').textContent = 'Add the missing digits. Include the area code, like 555-010-0123.';
      return [field('date'), field('guests'), field('method'), bad];
    },
    booked: function () {
      var b = clone('.booked', catering, CATERING_URL);
      b.hidden = false;
      return [h('p', { class: 'field-error', text: 'We\'re already booked for catering that day.' }), b];
    },
    recap: function () {
      return [h('dl', { class: 'recap' }, [['Event date', 'Saturday, June 12, 2027'], ['Number of guests', '25']].map(function (r) {
        return h('div', null, [h('dt', { text: r[0] }), h('dd', { text: r[1] })]);
      }))];
    },
    'btn-line': function () { return [clone('a.btn-line')]; },
    jump: function () {
      var jump = clone('.menu-jump', menu, MENU_URL);
      var first = jump.querySelector('a');
      if (first) first.setAttribute('aria-current', 'true'); // the live page marks the category being read
      return [jump];
    },
    category: function () {
      var list = clone('.cat .cat-items', menu, MENU_URL);
      [].slice.call(list.querySelectorAll('.item')).slice(2).forEach(function (li) { li.remove(); });
      return [clone('.cat h2', menu, MENU_URL), clone('.cat .allergy', menu, MENU_URL), list];
    },
    bar: function () {
      var bar = clone('.bar');
      var mark = bar.querySelector('.wordmark');
      if (mark) { mark.setAttribute('href', HOME_URL); mark.setAttribute('aria-label', "Fala-feelin' Good, homepage"); }
      return [bar];
    }
  };

  function renderComponents() {
    document.querySelectorAll('[data-spec]').forEach(function (slot) {
      var build = specs[slot.getAttribute('data-spec')];
      if (!build) return;
      try { build().forEach(function (n) { slot.appendChild(n); }); }
      catch (e) { slot.appendChild(h('p', { class: 'sec-note', text: 'Could not build this specimen: ' + e.message })); }
    });
  }

  /* ---------- Type figures ---------- */

  function measureType() {
    document.querySelectorAll('[data-meta]').forEach(function (out) {
      var el = document.getElementById(out.getAttribute('data-meta'));
      if (!el) return;
      var cs = getComputedStyle(el);
      var fam = cs.fontFamily.split(',')[0].replace(/["']/g, '');
      var lh = cs.lineHeight === 'normal' ? 'normal' : (parseFloat(cs.lineHeight) / parseFloat(cs.fontSize)).toFixed(2);
      var ls = cs.letterSpacing === 'normal' ? '0' : (parseFloat(cs.letterSpacing) / parseFloat(cs.fontSize)).toFixed(3) + 'em';
      out.textContent = fam + ' ' + cs.fontWeight + ' · ' + Math.round(parseFloat(cs.fontSize)) + 'px / ' + lh + ' · ' + ls +
        (cs.textTransform === 'uppercase' ? ' · caps' : '');
    });
  }

  /* ---------- Live frames ---------- */

  function fitFrames() {
    document.querySelectorAll('.sg-frame-box').forEach(function (box) {
      var w = +box.getAttribute('data-w'), hgt = +box.getAttribute('data-h');
      var k = Math.min(1, box.clientWidth / w);
      var f = box.querySelector('iframe');
      f.style.width = w + 'px';
      f.style.height = hgt + 'px';
      f.style.transform = 'scale(' + k + ')';
      box.style.height = Math.round(hgt * k) + 'px';
    });
  }

  /* ---------- Go ---------- */

  function fail(what, err) {
    statusEl.textContent = 'Could not read ' + what + ' (' + err + '). Open this page through the site or the preview server, not as a file.';
  }

  fitFrames();
  if ('ResizeObserver' in window) new ResizeObserver(fitFrames).observe(document.body);
  else window.addEventListener('resize', fitFrames);

  Promise.all([
    fetch(CSS_URL, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw r.status; return r.text(); }),
    fetch(HOME_URL, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw r.status; return r.text(); }),
    fetch(MENU_URL, { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }, function () { return ''; }),
    fetch(CATERING_URL, { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }, function () { return ''; })
  ]).then(function (res) {
    renderTokens(parseRoot(res[0]));
    home = new DOMParser().parseFromString(res[1], 'text/html');
    home.querySelectorAll('[data-nav]').forEach(window.fillNav); // a parsed page doesn't run its scripts
    if (res[2]) menu = new DOMParser().parseFromString(res[2], 'text/html');
    if (res[3]) catering = new DOMParser().parseFromString(res[3], 'text/html');
    renderComponents();
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(measureType);
    statusEl.textContent = '';
  }).catch(function (e) { fail('the stylesheet or homepage', e); measureType(); });
})();
