/* Fala-feelin' Good: live cart tracker.
 *
 * Real feed: set FEED_URL to an endpoint returning JSON like
 *   { "lat": 39.9536, "lng": -75.1618, "heading": 90,
 *     "status": "parked" | "moving" | "closed", "updatedAt": "2026-12-12T04:41:00Z",
 *     "next": { "lat": 39.9517, "lng": -75.1588 } }
 * "next" is optional; it is shown only if it lands on one of the usual stops (HOT_SPOTS).
 * Until then the page runs a demo feed over a sample street map;
 * add ?demo to the address to switch between its states by hand.
 * A closed feed may leave the position out.
 * Outside the hours below, the page reads as packed up whatever the feed says or stops saying,
 * so a cart that never reports "closed" can't leave its last spot up overnight.
 * A fix older than STALE_MS is shown as "signal lost", never as current.
 * Until the first fix arrives the page shows "loading", and "error" if it can't be had:
 * neither shows a cart, a spot or directions.
 */
(function () {
  'use strict';

  var FEED_URL = null;          // e.g. 'https://example.com/cart.json'
  var POLL_MS = 10000;
  var TIMEOUT_MS = 8000;        // give up on a slow request, then try again at the next poll
  var STALE_MS = 120000;        // 2 minutes without a fix = signal lost

  // Where the demo's directions go: a real public corner downtown. It is named, not given as
  // coordinates, because Google Maps labels bare coordinates with the nearest listing.
  var DEMO_CORNER = 'E+6th+St+%26+Trinity+St%2C+Austin%2C+TX+78701';
  var DEMO_SPOT = { lat: 30.26709, lng: -97.73934 }; // the same corner, for "How far am I?"

  // Sample map frame. World units map linearly onto this lat/lng box.
  var BOX = { latTop: 39.9580, latBottom: 39.9480, lngLeft: -75.1700, lngRight: -75.1520, w: 1040, h: 680 };

  var AVES = [
    { x: 120, name: '1st Ave' }, { x: 280, name: '2nd Ave' }, { x: 440, name: '3rd Ave' },
    { x: 600, name: '4th Ave' }, { x: 760, name: '5th Ave' }, { x: 920, name: '6th Ave' }
  ];
  var STS = [
    { y: 100, name: 'Harbor St' }, { y: 260, name: 'Elm St' },
    { y: 420, name: 'Grand St' }, { y: 580, name: 'Mill St' }
  ];
  var LANDMARKS = {
    '600,260': 'Corner by the 24-hour laundromat.',
    '760,420': 'Across from the bars on Grand.',
    '280,420': 'By the theater, as the late show lets out.',
    '280,580': 'Outside the bus depot.'
  };

  // Usual stops (sample): where the cart tends to set up. They are drawn the same
  // every night, whatever the cart is doing, so they say nothing about where it has been.
  // The next stop is always one of these.
  var HOT_SPOTS = [
    { x: 280, y: 420, near: 'by the Orpheum theater' },
    { x: 600, y: 260, near: 'by the 24-hour laundromat', under: '24h laundromat' },
    { x: 760, y: 420, near: 'across from the bars on Grand', under: 'bar row' },
    { x: 280, y: 580, near: 'outside the bus depot', under: 'bus depot' }
  ];
  // the usual stop at a point, or null if the point is not one
  function hotAt(x, y) {
    for (var i = 0; i < HOT_SPOTS.length; i++) {
      if (Math.hypot(HOT_SPOTS[i].x - x, HOT_SPOTS[i].y - y) < 14) return HOT_SPOTS[i];
    }
    return null;
  }

  var A = [600, 260], B = [760, 420];
  var PATH_AB = [A, [760, 260], B];
  var PATH_BA = [B, [760, 260], A];

  var $ = function (id) { return document.getElementById(id); };
  var drop = document.querySelector('.drop');
  var svg = $('map-svg');
  var world = $('world');
  var NS = 'http://www.w3.org/2000/svg';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- write only what changed ----------
  // render() runs every second and most seconds change nothing but "updated Ns ago". Writing the
  // same thing again still costs the phone work, so these three leave the page alone unless it's new.
  function setText(n, t) { if (n.textContent !== t) n.textContent = t; }
  function setAttr(n, k, v) { if (n.getAttribute(k) !== String(v)) n.setAttribute(k, v); }
  function setHidden(n, h) { if (n.hidden !== !!h) n.hidden = !!h; }

  // ---------- map ----------
  function el(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  var pin, pinInner, labels;
  var places = []; // the place names: { t, full, x, up: a second line goes above, not below }
  var names = []; // every street name on the map: { t: its text element, full: its words }
  // a mark from the map's <defs>, without its id
  function mark(id, parent) {
    var n = $(id).cloneNode(true);
    n.removeAttribute('id');
    parent.appendChild(n);
    return n;
  }

  function buildMap() {
    var xs = [-360, -200, -40].concat(AVES.map(function (a) { return a.x; }), [1080, 1240, 1400]);
    var ys = [-380, -220, -60].concat(STS.map(function (s) { return s.y; }), [740]);
    var g = el('g', {}, world);

    // water south of the grid
    el('rect', { x: -600, y: 760, width: 2400, height: 600, class: 'm-water' }, g);
    el('rect', { x: -600, y: 760, width: 2400, height: 600, fill: 'url(#water)' }, g);

    // blocks
    for (var i = 0; i < xs.length - 1; i++) {
      for (var j = 0; j < ys.length - 1; j++) {
        var x0 = xs[i] + 11, x1 = xs[i + 1] - 11, y0 = ys[j] + 11, y1 = ys[j + 1] - 11;
        if (y1 > 750) y1 = 750;
        var park = (xs[i] === 280 && ys[j] === 100);
        el('rect', { x: x0, y: y0, width: x1 - x0, height: y1 - y0, rx: 3, class: park ? 'm-park' : 'm-block' }, g);
        if (park) el('rect', { x: x0, y: y0, width: x1 - x0, height: y1 - y0, rx: 3, fill: 'url(#park)' }, g);
        else el('path', { d: 'M' + x0 + ' ' + (y0 + y1) / 2 + 'H' + x1, class: 'm-street-minor', 'stroke-width': 4 }, g);
      }
    }
    // streets
    xs.forEach(function (x) { el('path', { d: 'M' + x + ' -600V760', class: 'm-street', 'stroke-width': 20 }, g); });
    ys.forEach(function (y) { el('path', { d: 'M-600 ' + y + 'H1800', class: 'm-street', 'stroke-width': 20 }, g); });

    // street names sit on their own layer, knocked out of the streets under them;
    // aim() keeps them at one size on screen, whatever the zoom
    labels = el('g', { class: 'm-labels' });
    STS.forEach(function (s) {
      [200, 520, 840].forEach(function (x) {
        var t = el('text', { x: x, y: s.y, dy: '.35em', 'text-anchor': 'middle', class: 'm-label' }, labels);
        t.textContent = s.name;
        names.push({ t: t, full: s.name });
      });
    });
    AVES.forEach(function (a) {
      [180, 500].forEach(function (y) {
        var t = el('text', { x: a.x, y: y, dy: '.35em', 'text-anchor': 'middle', class: 'm-label', transform: 'rotate(-90 ' + a.x + ' ' + y + ')' }, labels);
        t.textContent = a.name;
        names.push({ t: t, full: a.name });
      });
    });
    var poi = {};
    [[300, 140, 'Pershing Square'], [612, 306, '24h laundromat'], [316, 406, 'Orpheum theater', true], [778, 466, 'bar row'], [298, 614, 'bus depot']]
      .forEach(function (p) {
        var t = el('text', { x: p[0], y: p[1], class: 'm-poi' }, g);
        t.textContent = p[2];
        places.push({ t: t, full: p[2], x: p[0], up: p[3] });
        poi[p[2]] = t;
      });

    // usual stops: hot spots, under the street names; their label sits in the block below-left,
    // or below-right when that side is cut off: see placeLabels()
    var hot = el('g', {}, world);
    HOT_SPOTS.forEach(function (p) {
      p.mark = mark('m-hot', hot);
      p.mark.setAttribute('transform', 'translate(' + p.x + ' ' + p.y + ')');
      p.label = el('text', { x: p.x - 16, y: p.y + 44, 'text-anchor': 'end', class: 'm-hot-label' }, labels);
      p.label.textContent = 'Usual stop';
      p.poi = poi[p.under];        // the place name in the block below-right, if there is one
      // the same stop in words, for anyone who can't see the map
      var li = document.createElement('li');
      li.textContent = describe(p.x, p.y, 0, false).cross + ', ' + p.near;
      $('stops').appendChild(li);
    });

    world.appendChild(labels);

    // the cart: a cart shape, the loudest thing on the map
    pin = el('g', { id: 'pin' }, world);
    pinInner = el('g', { id: 'pin-inner' }, pin);
    el('circle', { r: 30, class: 'm-pin-ring' }, pinInner);
    el('path', { d: 'M0 -48 L9 -36 L-9 -36 Z', class: 'm-pin-head', id: 'pin-head' }, pinInner);
    mark('m-cart', pinInner);
    var tag = el('g', { class: 'm-pin-tag', transform: 'translate(30 -52)' }, pinInner);
    el('rect', { x: 0, y: 0, width: 54, height: 24, rx: 2 }, tag);
    var tt = el('text', { x: 27, y: 18, 'text-anchor': 'middle' }, tag);
    tt.textContent = 'Cart';
  }

  // camera follows the cart
  var view = { w: 0, h: 0 };
  function sizeMap() {
    var r = svg.getBoundingClientRect();
    view.w = Math.max(1, r.width); view.h = Math.max(1, r.height);
    svg.setAttribute('viewBox', '0 0 ' + view.w + ' ' + view.h);
  }
  // frame the cart's current spot only. Packed up, or with no spot yet, the camera sits on a
  // neutral point so the map gives away nothing about where the cart is.
  var NEUTRAL = [520, 340];
  function noSpot(status) { return status === 'closed' || status === 'loading' || status === 'error'; }
  // street names: 14px on phones, 16px wide; place names 14px. All read from the type size tokens in css/site.css
  var rootStyle = getComputedStyle(document.documentElement);
  var LABEL = parseFloat(rootStyle.getPropertyValue('--t-14')), LABEL_WIDE = parseFloat(rootStyle.getPropertyValue('--t-16'));
  function aim(x, y) {
    var wide = window.innerWidth >= 1000;
    if (noSpot(drop.getAttribute('data-status'))) { x = NEUTRAL[0]; y = NEUTRAL[1]; }
    var x0 = x - 160, x1 = x + 160 + 64, y0 = y - 120 - 40, y1 = y + 120; // room for the CART tag
    var slide = document.querySelector('.slide');
    var left = wide && slide ? slide.getBoundingClientRect().right + 40 : 0;
    var aw = view.w - left, ah = view.h;
    var padX = wide ? 160 : 70, padY = wide ? 140 : 56;
    var s = Math.min(aw / (x1 - x0 + padX * 2), ah / (y1 - y0 + padY * 2));
    s = wide ? Math.max(1.1, Math.min(1.7, s)) : Math.max(.72, Math.min(1.1, s));
    var size = ((wide ? LABEL_WIDE : LABEL) / s).toFixed(2) + 'px'; // the same size on screen at any zoom
    if (size !== labels.style.fontSize) {
      labels.style.fontSize = size;
      places.forEach(function (p) { p.t.style.fontSize = (LABEL / s).toFixed(2) + 'px'; });
      trimNames();
    }
    var cx = left + aw / 2, cy = ah / 2;
    var mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    setAttr(world, 'transform', 'translate(' + (cx - mx * s).toFixed(1) + ' ' + (cy - my * s).toFixed(1) + ') scale(' + s.toFixed(3) + ')');
    camera = { s: s, x: cx - mx * s, edge: wide && slide ? left - 40 : 0 };
    placeLabels();
  }
  // A name longer than its block is shortened with an ellipsis, so it never runs over a cross
  // street's name or its own next copy. The card has the full name.
  var BLOCK = 134; // map units: the 160 between streets, less the crossings
  function trim(t, full, room) {
    t.textContent = full;
    for (var len = full.length; len > 3 && t.getComputedTextLength() > room;) {
      t.textContent = full.slice(0, --len).trim() + '…';
    }
  }
  // A place name too wide for its block takes two lines, broken at its last space.
  var PLACE = 110; // map units, from a place name's start to the next street
  function trimNames() {
    names.forEach(function (n) { trim(n.t, n.full, BLOCK); });
    places.forEach(function (p) {
      var cut = p.full.lastIndexOf(' ');
      p.t.textContent = p.full;
      if (cut < 0 || p.t.getComputedTextLength() <= PLACE) return trim(p.t, p.full, PLACE);
      p.t.textContent = '';
      trim(el('tspan', { x: p.x, dy: p.up ? '-1.15em' : 0 }, p.t), p.full.slice(0, cut), PLACE);
      trim(el('tspan', { x: p.x, dy: '1.15em' }, p.t), p.full.slice(cut + 1), PLACE);
    });
  }
  // A stop's label never shows cut in half by the card or the side of the screen: it moves to the
  // right of its stop, in place of the place name there, or goes if that side is covered too.
  var camera = null;
  function placeLabels() {
    HOT_SPOTS.forEach(function (p) {
      var len = p.label.getComputedTextLength() * camera.s;
      var flip = camera.x + (p.x - 16) * camera.s - len < camera.edge + 8;
      var gone = flip && camera.x + (p.x + 16) * camera.s < camera.edge + 8;
      setAttr(p.label, 'x', p.x + (flip ? 16 : -16));
      setAttr(p.label, 'text-anchor', flip ? 'start' : 'end');
      p.label.style.display = gone ? 'none' : '';
      if (p.poi) p.poi.style.display = flip && !gone ? 'none' : '';
    });
  }

  // ---------- geometry ----------
  function pathLen(p) { var L = 0; for (var i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; }
  function along(p, t) {
    var target = pathLen(p) * t, acc = 0;
    for (var i = 1; i < p.length; i++) {
      var d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
      if (acc + d >= target) {
        var f = d ? (target - acc) / d : 0;
        var dx = p[i][0] - p[i - 1][0], dy = p[i][1] - p[i - 1][1];
        return { x: p[i - 1][0] + dx * f, y: p[i - 1][1] + dy * f, heading: Math.atan2(dx, -dy) * 180 / Math.PI, seg: i };
      }
      acc += d;
    }
    var n = p.length - 1;
    return { x: p[n][0], y: p[n][1], heading: 0, seg: n };
  }
  function toLatLng(x, y) {
    return {
      lat: BOX.latTop + (BOX.latBottom - BOX.latTop) * (y / BOX.h),
      lng: BOX.lngLeft + (BOX.lngRight - BOX.lngLeft) * (x / BOX.w)
    };
  }
  function toXY(lat, lng) {
    return {
      x: (lng - BOX.lngLeft) / (BOX.lngRight - BOX.lngLeft) * BOX.w,
      y: (lat - BOX.latTop) / (BOX.latBottom - BOX.latTop) * BOX.h
    };
  }
  function nearest(list, key, v) {
    var best = list[0];
    list.forEach(function (o) { if (Math.abs(o[key] - v) < Math.abs(best[key] - v)) best = o; });
    return best;
  }
  function between(list, key, v) {
    for (var i = 0; i < list.length - 1; i++) if (v >= list[i][key] && v <= list[i + 1][key]) return [list[i], list[i + 1]];
    return null;
  }
  var DIRS = ['north', 'east', 'south', 'west'];
  function describe(x, y, heading, moving) {
    var ave = nearest(AVES, 'x', x), st = nearest(STS, 'y', y);
    var onAve = Math.abs(ave.x - x) < 14, onSt = Math.abs(st.y - y) < 14;
    var dir = DIRS[Math.round((((heading % 360) + 360) % 360) / 90) % 4];
    if (onAve && onSt) return { cross: st.name + ' & ' + ave.name, short: st.name + ' & ' + ave.name, landmark: LANDMARKS[ave.x + ',' + st.y] || '' };
    if (onSt) {
      var b = between(AVES, 'x', x);
      return {
        cross: moving ? st.name + ', heading ' + dir : st.name,
        short: st.name + (moving ? ', ' + dir + 'bound' : ''),
        landmark: b ? 'Between ' + b[0].name.replace(' Ave', '') + ' and ' + b[1].name + '.' : ''
      };
    }
    var c = between(STS, 'y', y);
    return {
      cross: moving ? ave.name + ', heading ' + dir : ave.name,
      short: ave.name + (moving ? ', ' + dir + 'bound' : ''),
      landmark: c ? 'Between ' + c[0].name.replace(' St', '') + ' and ' + c[1].name + '.' : ''
    };
  }

  // ---------- time and phases (sample hours) ----------
  // One entry per night, by the day it starts on (0 = Sunday); null = off. Minutes are counted
  // from 8pm, like the night strip. Keep these in step with the hours table in index.html.
  var FULL = { last: 390, lastAt: '2:30', close: 420, closeAt: '3am' };
  var SUN = { last: 270, lastAt: '12:30', close: 300, closeAt: '1am' };
  var NIGHTS = [SUN, null, null, FULL, FULL, FULL, FULL];
  // the night a time belongs to: 1am on Thursday is still Wednesday's
  function nightOf(d) {
    if (!FEED_URL) return FULL; // the demo always plays a full night, whatever today is
    return NIGHTS[new Date(d.getTime() - nightMin(d) * 60000).getDay()];
  }
  // from warming up (8:30pm) to closing; outside it the cart is packed up
  function isOut(d) { var t = nightOf(d), n = nightMin(d); return !!t && n >= 30 && n < t.close; }
  // 11:41pm: the same 12-hour style as the hours table
  function clockTime(d) { return (d.getHours() % 12 || 12) + ':' + String(d.getMinutes()).padStart(2, '0') + (d.getHours() < 12 ? 'am' : 'pm'); }
  function ago(ms) {
    var s = Math.max(0, Math.round(ms / 1000));
    if (s < 60) return s + 's ago';
    var m = Math.floor(s / 60);
    if (m < 60) return m + ' min ago';
    return Math.floor(m / 60) + 'h ' + (m % 60) + 'm ago';
  }
  // minutes since 8pm, for the night strip (8pm to 4am = 480 min)
  function nightMin(d) { var m = d.getHours() * 60 + d.getMinutes(); return (m - 20 * 60 + 1440) % 1440; }
  // the next night that hasn't opened yet at 9pm: { short: 'Wed', long: 'Wednesday' }
  function nextOpen(d) {
    for (var i = 0; i < 8; i++) {
      var o = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i, 21);
      if (o > d && NIGHTS[o.getDay()]) return { short: o.toLocaleDateString('en-US', { weekday: 'short' }), long: o.toLocaleDateString('en-US', { weekday: 'long' }) };
    }
  }
  function phaseOf(d, status) {
    if (status === 'closed' || !isOut(d)) return { name: 'Packed up', detail: 'back ' + nextOpen(d).long + ' at 9pm' };
    var n = nightMin(d), t = nightOf(d);
    if (n < 60) return { name: 'Warming up', detail: 'first plates at 9' };
    if (n < t.last) return { name: 'Serving', detail: 'last call at ' + t.lastAt };
    return { name: 'Last call', detail: 'closing at ' + t.closeAt };
  }

  // ---------- state ----------
  var state = {
    status: FEED_URL ? 'loading' : 'parked', x: A[0], y: A[1], heading: 90,
    next: hotAt(B[0], B[1]),     // a usual stop, or null
    fixAt: Date.now() - 6000,
    demo: 'live',
    failing: false               // the last request for a fix didn't work
  };
  var t0 = Date.now();
  var demoStart = new Date(); demoStart.setHours(23, 41, 0, 0);
  function clock() {
    if (FEED_URL) return new Date();
    return new Date(demoStart.getTime() + (Date.now() - t0));
  }

  // ---------- status change highlight ----------
  // A one-off wash behind the status lines when the status changes; none under reduced motion.
  var lastStatus = null;
  function flash(els) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    els.forEach(function (e) {
      if (!e) return;
      e.classList.remove('is-changed');
      void e.offsetWidth; // restart the fade if it is already running
      e.classList.add('is-changed');
      e.onanimationend = function () { e.classList.remove('is-changed'); };
    });
  }

  // ---------- said aloud ----------
  // The log line redraws every second, so it is not a live region. Real changes are said here
  // instead, once each, then cleared so nobody browsing the page later finds an old status.
  var saidTimer = null, lastSaid = null;
  function say(text) {
    clearTimeout(saidTimer);
    $('cart-said').textContent = text;
    saidTimer = setTimeout(function () { $('cart-said').textContent = ''; }, 10000);
  }

  // the whole news in one go: what changed, where the cart is, and what to do about it
  function spoken(status, d, back) {
    if (status === 'closed') return 'The cart is closed for the night. Back ' + back.long + ' at 9pm.';
    if (status === 'loading') return 'Finding the cart.';
    if (status === 'error') return "Can't find the cart yet. " + (navigator.onLine === false ? "You're offline. " : 'Check your signal. ') + 'There is a Try again button, and a list of its usual stops.';
    if (status === 'lost') return 'Signal lost. The cart was last seen ' + spot(d) + '.';
    if (status === 'moving') return 'The cart is on the move, ' + spot(d) + '.' + ($('next').hidden ? '' : ' Next: ' + $('next-text').textContent);
    return 'The cart is parked ' + spot(d) + '. ' + d.landmark;
  }
  function spot(d) { return (d.cross.indexOf('&') > -1 ? 'at ' : 'on ') + d.cross; }

  // ---------- long street names ----------
  // The cross-street keeps its full size unless a word is wider than the card or it runs past four
  // lines. Then it steps down, to half size at most, so the name reads whole and the action stays near.
  var fitted = '';
  function fitCross() {
    var c = $('drop-cross'), key = c.textContent + '|' + c.clientWidth;
    if (key === fitted) return;
    c.style.overflowWrap = 'normal'; // so a word that is too wide shows up as too wide
    for (var ten = 10; ten >= 5; ten--) {
      c.style.setProperty('--fit', ten / 10);
      var tops = {};
      [].forEach.call($('cross-text').getClientRects(), function (r) { tops[Math.round(r.top)] = 1; });
      if (c.scrollWidth <= c.clientWidth && Object.keys(tops).length <= 4) break;
    }
    c.style.overflowWrap = '';
    fitted = key;
  }
  if (document.fonts) document.fonts.ready.then(function () { fitted = ''; fitCross(); trimNames(); placeLabels(); });

  // ---------- render ----------
  var catchingUp = false; // back from a hidden tab, waiting for the first fresh spot
  var lastNext, lastAt, lastCross; // what the map label, the night marker and the headline last showed
  function render(opts) {
    opts = opts || {};
    var now = Date.now();
    var age = now - state.fixAt;
    var status = state.status;
    var c = clock();
    if (!noSpot(status) && age > STALE_MS) status = 'lost';
    if (!noSpot(status) && !isOut(c)) status = 'closed'; // the hours win: no live spot outside them
    var moving = status === 'moving';
    var waiting = status === 'loading', failed = status === 'error', unknown = waiting || failed;
    var d = describe(state.x, state.y, state.heading, moving);
    var ph = phaseOf(c, status), back = nextOpen(c);
    var fixClock = new Date(c.getTime() - age);

    setAttr(drop, 'data-status', status);
    setAttr($('status-mark'), 'data-status', status);
    setAttr($('dock-mark'), 'data-status', status);
    if (lastStatus !== null && status !== lastStatus) flash([$('log-line'), $('dock-mark').parentNode]);
    lastStatus = status;

    var words = { parked: 'parked', moving: 'on the move', lost: 'signal lost', closed: 'packed up', loading: 'finding the cart…', error: 'no live location' }[status];
    setHidden($('log-clock'), unknown); // no fix, so no time of one
    setHidden($('log-line').querySelector('.log-sep'), waiting);
    setText($('log-clock'), unknown ? '' : clockTime(fixClock));
    setText($('log-state'), words);
    setText($('log-age'), waiting ? '' : failed ? 'still trying' : status === 'lost' ? 'last fix ' + ago(age) : 'updated ' + ago(age));

    var pre = $('cross-pre');
    if (status === 'closed') {
      setHidden(pre, true);
      setText($('cross-text'), 'Closed for the night');
      setText($('open-now'), 'closed now');
      setText($('landmark'), 'Back ' + back.long + ' at 9pm. The map goes live when the cart does.');
    } else if (unknown) {
      setHidden(pre, true);
      setText($('cross-text'), waiting ? 'Finding the cart' : "Can't find the cart yet");
      setText($('open-now'), 'open late'); // don't claim open or closed without hearing from the cart
      setText($('landmark'), waiting ? 'Getting its live spot. This can take a few seconds.'
        : navigator.onLine === false ? "You're offline. The live spot will load once you're connected again."
        : "The live spot didn't load. Check your signal, or try again. The map still shows its usual stops.");
    } else {
      setHidden(pre, status !== 'lost' && status !== 'moving');
      setText(pre, status === 'lost' ? 'Last seen ' : status === 'moving' ? 'On the move: ' : '');
      setText($('cross-text'), d.cross);
      setText($('open-now'), ph.name === 'Warming up' ? 'opening at 9pm' : 'open now');
      setText($('landmark'), status === 'lost' && state.failing
        ? "Live updates aren't loading. Check your signal. This is where it was " + ago(age) + '.'
        : status === 'lost' ? 'The GPS went quiet ' + ago(age) + '. It was here; it may still be.'
        : moving ? (d.landmark ? d.landmark + ' ' : '') + 'It posts a new spot when it parks.'
        : d.landmark || (ph.name === 'Warming up' ? 'Parked and warming up.' : 'Parked and serving.'));
    }
    if ($('drop-cross').textContent !== lastCross) { lastCross = $('drop-cross').textContent; fitCross(); }
    // the button is about to go, pressed or not: whoever is on it reads the spot instead
    var landed = !failed && document.activeElement === $('retry') ||
      noSpot(status) && document.activeElement === $('far-btn');
    if (landed) $('drop-cross').focus({ preventScroll: true });
    setHidden($('retry'), !failed);
    farUpdate(status);
    setHidden($('map-note'), !unknown);
    setText($('map-note-text'), waiting ? 'Finding the cart…' : 'No live location');
    // next stop: only while parked or moving during service, only a usual stop, never
    // where it is now. Packed up (or lost) the line is emptied, not just hidden.
    var nx = state.next;
    var showNext = (status === 'parked' || moving) && ph.name === 'Serving' &&
      nx && hotAt(nx.x, nx.y) === nx && !(nx.x === state.x && nx.y === state.y);
    setText($('next-text'), showNext ? describe(nx.x, nx.y, 0, false).cross + ', ' + nx.near + '.' : '');
    setHidden($('next'), !showNext);
    // on the map, whenever the card shows it (parked or moving during service):
    // that usual stop turns teal and reads "Next location"
    var nextOnMap = showNext ? nx : null, relabel = nextOnMap !== lastNext;
    lastNext = nextOnMap;
    HOT_SPOTS.forEach(function (p) {
      var on = p === nextOnMap;
      p.mark.classList.toggle('is-next', on);
      p.label.classList.toggle('is-next', on);
      setText(p.label, on ? 'Next location' : 'Usual stop');
    });

    // say it aloud when the status changes, or the cart turns up parked somewhere new. On the
    // move it is said once, as it sets off, not at every street it passes. The first status is on
    // the page already, and focus landing on the spot reads it out, so neither is said again.
    var news = status + (status === 'parked' ? ' ' + d.cross : '');
    // Back on the page after a while away, the fresh spot is on its way: say that one, not the old.
    if (landed) say('');
    else if (!catchingUp && lastSaid !== null && news !== lastSaid) say(spoken(status, d, back));
    if (!catchingUp) lastSaid = news;

    setText($('phase-name'), ph.name);
    setText($('phase-detail'), unknown ? 'going by its usual hours' : ph.detail);

    // the action
    var ll = toLatLng(state.x, state.y);
    var to = FEED_URL ? ll.lat.toFixed(5) + ',' + ll.lng.toFixed(5) : DEMO_CORNER;
    var href = 'https://www.google.com/maps/dir/?api=1&destination=' + to + '&travelmode=walking';
    var finds = [$('find')].concat([].slice.call(document.querySelectorAll('[data-find]')));
    finds.forEach(function (a) {
      var docked = a.classList.contains('find-dock'); // setupDock() sets the dock's own tabindex
      setHidden(a.querySelector('[data-find-tab]'), noSpot(status)); // off, it opens nothing
      if (noSpot(status)) {
        // still a stop for the keyboard, so turning off never drops the focus of someone on it
        if (!docked) setAttr(a, 'tabindex', '0');
        setAttr(a, 'role', 'link');
        setAttr(a, 'aria-disabled', 'true');
        a.removeAttribute('href');
        setText(a.querySelector('.find-label'), waiting ? 'Finding the cart…' : failed ? 'No live spot yet' : 'Back ' + back.short + ' at 9pm');
      } else {
        a.removeAttribute('aria-disabled');
        setAttr(a, 'href', href);
        setAttr(a, 'target', '_blank');
        setAttr(a, 'rel', 'noopener');
        a.removeAttribute('role');
        if (!docked) a.removeAttribute('tabindex');
        setText(a.querySelector('.find-label'), 'Find the cart tonight');
      }
    });
    setHidden($('find-note'), !FEED_URL && !noSpot(status)); // the demo has no note here: its directions go to a sample corner, not a real cart
    setText($('find-note'), !FEED_URL && !noSpot(status) ? ''
      : status === 'closed' ? 'Nothing to find right now. Check back ' + back.long + ' after 8:30pm.'
      : unknown ? 'Directions open here as soon as its live spot loads.'
      : status === 'lost' ? 'Directions go to where it was last seen, ' + ago(age) + '.'
      : moving ? 'Directions go to where it is right now, and update when you tap again.'
      : 'Opens walking directions to where the cart is right now.');
    setText($('dock-text'), status === 'closed' ? 'Packed up · back ' + back.short + ' 9pm'
      : unknown ? words.charAt(0).toUpperCase() + words.slice(1)
      : words.charAt(0).toUpperCase() + words.slice(1) + ' · ' + d.short);

    // map
    if (noSpot(status)) {
      pin.removeAttribute('transform'); // no position left in the page
    } else {
      setAttr(pin, 'transform', 'translate(' + state.x.toFixed(1) + ' ' + state.y.toFixed(1) + ')');
      setAttr($('pin-head'), 'transform', 'rotate(' + state.heading.toFixed(0) + ')');
    }
    if (!opts.keepCamera) aim(state.x, state.y);
    else if (relabel) placeLabels(); // a label just changed its words

    // night strip: it runs 8pm to 4am, so the now marker shows only then
    var n = nightMin(c);
    setHidden($('night-now'), n > 480);
    var at = Math.min(100, n / 480 * 100).toFixed(2);
    if (at !== lastAt) $('night-now').style.setProperty('--at', lastAt = at);
    setText($('night-now-t'), clockTime(c));

  }

  // ---------- demo feed ----------
  // live demo loop: parked at A, roll to B, parked at B, roll back.
  var LOOP = [
    { kind: 'parked', at: A, secs: 30 },
    { kind: 'moving', path: PATH_AB, secs: 24 },
    { kind: 'parked', at: B, secs: 36 },
    { kind: 'moving', path: PATH_BA, secs: 24 }
  ];
  var loopIdx = 0, loopStart = Date.now();
  var demoTimer = null;

  function demoTick() {
    var now = Date.now();
    if (state.demo === 'live') {
      var step = LOOP[loopIdx];
      var el = (now - loopStart) / 1000;
      if (el >= step.secs) {
        loopIdx = (loopIdx + 1) % LOOP.length; loopStart = now; step = LOOP[loopIdx]; el = 0;
      }
      if (step.kind === 'parked') {
        state.status = 'parked'; state.x = step.at[0]; state.y = step.at[1];
        var after = LOOP[(loopIdx + 1) % LOOP.length].path; // the next leg's end
        state.next = hotAt(after[after.length - 1][0], after[after.length - 1][1]);
      } else {
        var pt = along(step.path, Math.min(1, (el + 3) / step.secs));
        state.status = 'moving'; state.x = pt.x; state.y = pt.y; state.heading = pt.heading;
        state.next = hotAt(step.path[step.path.length - 1][0], step.path[step.path.length - 1][1]);
      }
      state.fixAt = now;
    } else if (state.demo === 'moving') {
      var e = ((now - loopStart) / 1000) % 24;
      var p2 = along(PATH_AB, Math.min(1, (e + 3) / 24));
      state.status = 'moving'; state.x = p2.x; state.y = p2.y; state.heading = p2.heading; state.fixAt = now;
    } else if (state.demo === 'parked') {
      state.fixAt = now - 4000;
    }
    render();
  }

  function setDemo(mode) {
    state.demo = mode;
    loopIdx = 0; loopStart = Date.now();
    state.x = A[0]; state.y = A[1]; state.heading = 90;
    state.next = hotAt(B[0], B[1]);
    if (mode === 'live' || mode === 'parked') { state.status = 'parked'; state.fixAt = Date.now() - 6000; }
    if (mode === 'moving') { state.status = 'moving'; state.fixAt = Date.now(); }
    if (mode === 'lost') { state.status = 'parked'; state.fixAt = Date.now() - STALE_MS - 14000; }
    if (mode === 'loading' || mode === 'error') state.status = mode;
    if (mode === 'closed') { state.status = 'closed'; state.fixAt = Date.now() - 41 * 60000; }
    document.documentElement.classList.add('no-anim');
    render();
    requestAnimationFrame(function () { requestAnimationFrame(function () { document.documentElement.classList.remove('no-anim'); }); });
  }

  // ---------- real feed ----------
  var asking = null; // the request under way, so Try again waits for its answer instead of doing nothing
  function poll() {
    if (asking) return asking;
    var stop = new AbortController(), timer = setTimeout(function () { stop.abort(); }, TIMEOUT_MS);
    asking = fetch(FEED_URL, { cache: 'no-store', signal: stop.signal }).then(function (r) {
      if (!r.ok) throw new Error('feed ' + r.status);
      return r.json();
    }).then(function (f) {
      // a fix without a time or a place is no fix: never show it as current
      if (isNaN(Date.parse(f.updatedAt))) throw new Error('feed: no time');
      if (f.status !== 'closed') {
        if (typeof f.lat !== 'number' || typeof f.lng !== 'number') throw new Error('feed: no place');
        var p = toXY(f.lat, f.lng);
        state.x = p.x; state.y = p.y;
      }
      state.heading = typeof f.heading === 'number' ? f.heading : state.heading;
      state.status = f.status === 'moving' || f.status === 'closed' ? f.status : 'parked';
      var np = f.next && typeof f.next.lat === 'number' ? toXY(f.next.lat, f.next.lng) : null;
      state.next = np ? hotAt(np.x, np.y) : null; // anything off the usual stops is dropped
      state.fixAt = Date.parse(f.updatedAt);
      state.failing = false;
    }).catch(function () {
      // before the first fix there is nothing to show; after it, the last one ages into "signal lost"
      state.failing = true;
      if (state.status === 'loading') state.status = 'error';
    }).then(function () {
      clearTimeout(timer);
      asking = null;
      catchingUp = false;
      render();
    });
    return asking;
  }

  // ---------- try again ----------
  var retry = $('retry');
  retry.addEventListener('click', function () {
    if (retry.getAttribute('aria-disabled') === 'true') return;
    if (!FEED_URL) { demoSelect.value = 'live'; setDemo('live'); $('drop-cross').focus({ preventScroll: true }); return; }
    retry.setAttribute('aria-disabled', 'true');
    $('retry-label').textContent = 'Trying…';
    say('Trying again.');
    poll().then(function () {
      if (state.status === 'error') say("Still can't find the cart. " + (navigator.onLine === false ? "You're offline." : 'Check your signal, then try again.'));
      retry.removeAttribute('aria-disabled');
      $('retry-label').textContent = 'Try again';
      // render() moves focus off the button; this is for Safari, where a click never focused it
      if (retry.hidden && document.activeElement === document.body) $('drop-cross').focus({ preventScroll: true });
    });
  });

  // ---------- how far am I? ----------
  // Asked for only when the button is pressed, never on load. The visitor's position is used once,
  // inside farAnswer(), to work out the words on the page. Privacy: never send it, store it, log it,
  // or put it (or a distance) in a link, and never keep it in a variable that outlives that call.
  var WALK = 80;      // metres a minute, an easy pace
  var STREETS = 1.3;  // streets are longer than the straight line
  var FAR_OPTS = { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 };
  var farAsk = 0;     // which press is being answered; a newer one, or the cart going, drops it
  var farFor = null;  // what the answer on the page is about: the cart's spot, and whether it was lost
  var farStatus = null;

  function cartSpot() { return FEED_URL ? toLatLng(state.x, state.y) : DEMO_SPOT; }
  // metres between two points, straight over the ground
  function metres(a, b) {
    var r = Math.PI / 180, s1 = Math.sin((b.lat - a.lat) * r / 2), s2 = Math.sin((b.lng - a.lng) * r / 2);
    var h = s1 * s1 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * s2 * s2;
    return 12742000 * Math.asin(Math.min(1, Math.sqrt(h)));
  }
  function miles(m) {
    var n = m / 1609.34;
    if (n < .1) return 'under 0.1 miles';
    n = n < 10 ? Math.round(n * 10) / 10 : Math.round(n);
    return n.toLocaleString('en-US') + (n === 1 ? ' mile' : ' miles');
  }
  // rough is the device's own guess at how far off it may be, in metres
  function farWords(straight, rough) {
    if (rough > 300 && rough > straight / 2) return 'Your device only gave a rough location, so we can\'t tell how far you are. ' + FAR_ELSE;
    var walk = straight * STREETS, min = Math.max(1, Math.round(walk / WALK));
    var to = !FEED_URL ? ' to the sample spot' : farStatus === 'lost' ? ' to where it was last seen' : farStatus === 'moving' ? ' to where it is right now' : '';
    if (min > 60) return 'About ' + miles(straight) + ' away' + (FEED_URL ? '' : ' from the sample spot') + '. That\'s too far to walk.';
    if (min > 20) min = Math.round(min / 5) * 5;
    return 'About ' + min + ' min walk' + to + ' (' + miles(walk) + ').';
  }
  var FAR_ELSE = 'Find the cart tonight still gives you directions.';
  function farDone(ask, words) {
    if (ask !== farAsk) return;
    var spot = cartSpot();
    farFor = { lat: spot.lat, lng: spot.lng, lost: farStatus === 'lost' };
    $('far-btn').removeAttribute('aria-disabled');
    $('far-said').textContent = words;
  }
  function farClear() { farFor = null; setText($('far-said'), ''); }
  // called by render(): there only while the cart has a spot, and an answer goes once the cart has
  // moved on from the spot it was about
  function farUpdate(status) {
    farStatus = status;
    if (noSpot(status)) {
      farAsk++;
      farClear();
      $('far-btn').removeAttribute('aria-disabled');
    } else if (farFor && (farFor.lost !== (status === 'lost') || metres(farFor, cartSpot()) > 100)) farClear();
    setHidden($('far'), noSpot(status));
  }
  $('far-btn').addEventListener('click', function () {
    var btn = $('far-btn');
    if (btn.getAttribute('aria-disabled') === 'true') return;
    var ask = ++farAsk;
    var cant = 'We couldn\'t get your location. ' + FAR_ELSE;
    farFor = null;
    // browsers only share a location on a secure (https) page
    if (!navigator.geolocation || !window.isSecureContext) { farDone(ask, cant); return; }
    btn.setAttribute('aria-disabled', 'true');
    $('far-said').textContent = 'Finding you…';
    // a permission question left unanswered may never report back: let them press again
    setTimeout(function () {
      if (ask === farAsk && btn.getAttribute('aria-disabled') === 'true') { btn.removeAttribute('aria-disabled'); farClear(); }
    }, 30000);
    try {
      navigator.geolocation.getCurrentPosition(function farAnswer(p) {
        var m = metres({ lat: p.coords.latitude, lng: p.coords.longitude }, cartSpot());
        farDone(ask, isFinite(m) ? farWords(m, p.coords.accuracy) : cant);
      }, function (e) {
        farDone(ask, e.code === 1 ? 'No problem, we won\'t use your location. ' + FAR_ELSE : cant);
      }, FAR_OPTS);
    } catch (e) { farDone(ask, cant); }
  });

  // ---------- dock ----------
  function setupDock() {
    var dock = $('dock'), heroFind = $('find'), footFind = document.querySelector('.find-foot');
    if (!('IntersectionObserver' in window)) return;
    var heroGone = false, footIn = false;
    function upd() {
      var show = heroGone && !footIn;
      // never leave the keyboard on a hidden link: move to the same action, now on screen
      if (!show && dock.contains(document.activeElement)) (heroGone ? footFind : heroFind).focus({ preventScroll: true });
      dock.classList.toggle('is-shown', show);
      dock.setAttribute('aria-hidden', String(!show));
      dock.querySelector('a').tabIndex = show ? 0 : -1;
    }
    new IntersectionObserver(function (es) { heroGone = !es[0].isIntersecting && es[0].boundingClientRect.top < 0; upd(); }).observe(heroFind);
    new IntersectionObserver(function (es) { footIn = es[0].isIntersecting; upd(); }).observe(footFind);
  }

  // Nothing runs while the page is in a background tab or the phone is locked: no redraws, and no
  // asking the feed for a spot nobody is looking at.
  function whenSeen(fn) { return function () { if (!document.hidden) fn(); }; }

  // ---------- boot ----------
  buildMap();
  sizeMap();
  document.documentElement.classList.add('no-anim');
  render();
  requestAnimationFrame(function () {
    document.documentElement.classList.remove('no-anim');
    drop.classList.remove('is-posting');
    drop.classList.add('is-posted');
  });
  window.addEventListener('resize', function () { fitCross(); sizeMap(); aim(state.x, state.y); });
  // on wide screens the map is as tall as the card, so new words in the card resize it too: the
  // drawing follows, or it would stretch
  if ('ResizeObserver' in window) new ResizeObserver(function () {
    var r = svg.getBoundingClientRect();
    if (Math.abs(r.width - view.w) < 1 && Math.abs(r.height - view.h) < 1) return;
    sizeMap(); aim(state.x, state.y);
  }).observe(svg);

  var demoSelect = $('demo-state');
  demoSelect.value = state.demo; // undo any value the browser restored on reload
  demoSelect.addEventListener('change', function () { setDemo(demoSelect.value); });

  if (FEED_URL) {
    poll(); setInterval(whenSeen(poll), POLL_MS);
    window.addEventListener('online', whenSeen(poll));
  } else {
    $('demo').hidden = location.search !== '?demo';
    demoTimer = setInterval(whenSeen(demoTick), 3000);
  }
  setInterval(whenSeen(function () { render({ keepCamera: true }); }), 1000);
  // back in view: right away, what is true now (old enough, that's "signal lost"; past closing, no spot
  // at all), then the fresh spot
  document.addEventListener('visibilitychange', whenSeen(function () {
    if (!FEED_URL) { demoTick(); return; }
    catchingUp = true;
    render();
    poll();
  }));
  setupDock();
})();
