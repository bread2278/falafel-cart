/* Catering request form.
   - Each field is checked when the visitor leaves it; the fix shows right under it and
     clears as soon as the value is right.
   - Sending posts to the form's data-endpoint. While that is empty the form is a demo:
     it sends nothing and says so.
   - The details stay on the page: never in the address, never in storage. */
(function () {
  'use strict';

  var form = document.getElementById('request');
  var sent = document.getElementById('sent');
  if (!form || !sent) return;

  var el = form.elements;
  var endpoint = form.getAttribute('data-endpoint');
  var sendBtn = form.querySelector('[type="submit"]');
  var sendLabel = document.getElementById('send-label');
  var sendError = document.getElementById('e-send');
  var sending = false;

  if (endpoint) document.querySelectorAll('[data-demo]').forEach(function (n) { n.hidden = true; });

  function two(n) { return (n < 10 ? '0' : '') + n; }
  function today() { var d = new Date(); return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); }
  function clock() { var d = new Date(); return two(d.getHours()) + ':' + two(d.getMinutes()); }
  function val(name) { return el[name].value.trim(); }
  el.date.min = today();

  /* ---------- Said aloud ---------- */

  // One message at a time for screen readers. The errors on the page are not live regions, or an
  // empty form would read out every one of them at once. Emptied first, so the same words said
  // twice are still heard twice; the wait lets a focus move be read before the message. Cleared
  // after a while, so nobody reading down the form later finds an old message.
  var formSaid = document.getElementById('form-said'), sayTimer = null;
  function sayAloud(text) {
    clearTimeout(sayTimer);
    formSaid.textContent = '';
    if (!text) return;
    sayTimer = setTimeout(function () {
      formSaid.textContent = text;
      sayTimer = setTimeout(function () { formSaid.textContent = ''; }, 10000);
    }, 150);
  }

  /* ---------- Fully booked dates ---------- */

  function iso(d) { return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); }
  function day(s, plus) { var p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2] + (plus || 0)); }
  function say(s) {
    var d = day(s), o = { weekday: 'long', month: 'long', day: 'numeric' };
    if (d.getFullYear() !== new Date().getFullYear()) o.year = 'numeric';
    return d.toLocaleDateString('en-US', o);
  }
  var booked = (form.getAttribute('data-booked') || '').split(/\s+/).filter(Boolean);
  if (!endpoint) {
    // demo: the first Saturday at least a week away, so there is always one to test
    var sat = day(today(), 7);
    sat.setDate(sat.getDate() + (6 - sat.getDay()));
    booked.push(iso(sat));
    document.getElementById('booked-demo').textContent = ' To see a fully booked date, choose ' + say(iso(sat)) + '.';
  }
  function isBooked(s) { return booked.indexOf(s) > -1; }
  function nextOpen(s) { do { s = iso(day(s, 1)); } while (isBooked(s)); return s; }

  var full = document.getElementById('booked');
  var fullNext = document.getElementById('booked-next');
  function showBooked(on) {
    full.hidden = !on;
    if (on) fullNext.firstElementChild.textContent = 'Use ' + say(nextOpen(val('date')));
  }
  // a full date brings up two ways on, below the error: say so along with it
  function waysOn() {
    return full.hidden ? '' : ' Next on the page: a button to use ' + say(nextOpen(val('date'))) + ', and a link to call us.';
  }
  fullNext.addEventListener('click', function () {
    el.date.value = nextOpen(val('date'));
    check('date');
    if (shown.time) check('time');
    el.date.focus(); // the button is gone: land on the date it set
  });

  /* ---------- Checks: each returns '' or how to fix it ---------- */

  var checks = {
    date: function () {
      if (el.date.validity.badInput) return 'Finish the date: it needs a month, a day and a year.';
      if (!val('date')) return 'Choose the date of your event.';
      if (val('date').length > 10) return 'Check the year: it should have four digits.';
      if (val('date') < today()) return 'That date has passed. Choose today or a later date.';
      if (isBooked(val('date'))) return 'We\'re already booked for catering that day.';
      return '';
    },
    time: function () {
      if (el.time.validity.badInput) return 'Finish the time: it needs an hour and minutes.';
      if (!val('time')) return 'Choose the time your event starts.';
      if (val('date') === today() && val('time') <= clock()) return 'That time has passed today. Choose a later time or date.';
      return '';
    },
    guests: function () {
      var v = val('guests'), n = Number(v);
      if (!v || n % 1) return 'Enter the number of guests as a whole number, like 25.';
      if (n < 1) return 'Enter at least 1 guest.';
      if (n > 999) return 'Enter 999 guests or fewer.';
      return '';
    },
    method: function () { return val('method') ? '' : 'Choose pickup or delivery.'; },
    name: function () { return val('name') ? '' : 'Enter your name, so we know who to ask for.'; },
    email: function () {
      var v = val('email');
      if (!v) return '';
      if (v.indexOf('@') < 0) return 'Add the @ and what comes after it, like name@example.com.';
      if (/\s/.test(v)) return 'Take the space out of the email address.';
      if (!/^[^@.]+(\.[^@.]+)*@[^@.-]+(-+[^@.-]+)*(\.[^@.-]+(-+[^@.-]+)*)+$/.test(v)) return 'Check the email address. It should look like name@example.com.';
      return '';
    },
    phone: function () {
      var v = val('phone'), digits = v.replace(/\D/g, '').length;
      if (!v) return '';
      if (/[^\d\s().+\-]/.test(v)) return 'Use only numbers in the phone number, like 555-010-0123.';
      if (digits < (v[0] === '+' ? 7 : 10)) return 'Add the missing digits. Include the area code, like 555-010-0123.';
      if (digits > 15) return 'Check the phone number: it has too many digits.';
      return '';
    },
    contact: function () { return val('email') || val('phone') ? '' : 'Enter an email or a phone number, so we can reply.'; }
  };
  var order = ['date', 'time', 'guests', 'method', 'name', 'email', 'phone', 'contact'];
  var shown = {};

  function mark(node, bad) { if (bad) node.setAttribute('aria-invalid', 'true'); else node.removeAttribute('aria-invalid'); }

  function show(name, msg) {
    var out = document.getElementById('e-' + name);
    if (out.textContent !== msg) out.textContent = msg;
    shown[name] = msg;
    if (name === 'date') showBooked(!!msg && isBooked(val('date')));
    if (name === 'method') mark(form.querySelector('[data-field="method"]'), msg);
    else if (name === 'email' || name === 'phone' || name === 'contact') {
      mark(el.email, shown.email || shown.contact);
      mark(el.phone, shown.phone || shown.contact);
    } else mark(el[name], msg);
  }
  function check(name) { var msg = checks[name](); show(name, msg); return !msg; }
  // check some fields and say what is newly wrong with them
  function checkAloud(names) {
    var news = names.filter(function (name) { var was = shown[name]; return !check(name) && shown[name] !== was; });
    if (news.length) sayAloud(news.map(function (name) { return shown[name] + (name === 'date' ? waysOn() : ''); }).join(' '));
  }

  /* ---------- Check on leaving a field ---------- */

  // A message pushes the rest of the form down. If it appeared between press and release, the
  // visitor's tap on the next thing would miss, so checks wait until the press is over.
  var pressed = false, waiting = [];
  function flush() { var names = waiting; waiting = []; checkAloud(names); }
  document.addEventListener('pointerdown', function () { pressed = true; }, true);
  ['pointerup', 'pointercancel'].forEach(function (type) {
    document.addEventListener(type, function () { pressed = false; setTimeout(flush, 0); }, true);
  });

  form.addEventListener('focusout', function (e) {
    if (!document.hasFocus()) return; // switched app or tab: not done with the field yet
    for (var f = e.target.closest('.field'); f; f = f.parentElement.closest('.field')) {
      if (f.contains(e.relatedTarget)) break;
      waiting.push(f.getAttribute('data-field'));
    }
    if (!pressed) setTimeout(flush, 0);
  });

  // While a message is up, clear or update it as the visitor fixes the field.
  function recheck(e) {
    var name = e.target.name;
    if (!name) return;
    var again = [];
    if (shown[name] || (name === 'date' && isBooked(val('date')))) again.push(name); // a full date says so right away
    if (name === 'date' && shown.time) again.push('time');
    if (shown.contact && (name === 'email' || name === 'phone')) again.push('contact');
    checkAloud(again);
    if (name === 'guests') limits();
  }
  form.addEventListener('input', recheck);
  form.addEventListener('change', recheck);

  /* ---------- Stepper ---------- */

  var steps = form.querySelectorAll('[data-step]');
  var said = document.getElementById('guests-said');
  function limits() {
    var n = Number(val('guests'));
    steps.forEach(function (b) {
      b.setAttribute('aria-disabled', String(b.getAttribute('data-step') < 0 ? n <= 1 : n >= 999));
    });
  }
  steps.forEach(function (b) {
    b.addEventListener('click', function () {
      var by = Number(b.getAttribute('data-step')), size = Math.abs(by), n = Number(val('guests')) || 0;
      // land on the next multiple of five, so 23 goes to 25 or 20
      n = by > 0 ? (Math.floor(n / size) + 1) * size : (Math.ceil(n / size) - 1) * size;
      n = Math.max(1, Math.min(999, n));
      el.guests.value = n;
      said.textContent = n + (n === 1 ? ' guest' : ' guests');
      check('guests');
      limits();
    });
  });

  /* ---------- Send ---------- */

  function busy(on) {
    sending = on;
    sendBtn.setAttribute('aria-disabled', String(on));
    sendLabel.textContent = on ? 'Sending…' : 'Send request';
  }

  function post() {
    if (!endpoint) return Promise.resolve(); // demo: nothing leaves the page
    var stop = new AbortController(), timer = setTimeout(function () { stop.abort(); }, 20000);
    return fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }, signal: stop.signal })
      .then(function (r) { clearTimeout(timer); if (!r.ok) throw new Error(r.status); },
            function (err) { clearTimeout(timer); throw err; });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (sending) return;
    waiting = [];
    sendError.textContent = '';
    var wrong = order.filter(function (name) { return !check(name); }), bad = wrong[0];
    if (bad) {
      // focus reads out the first field and its error; the count says how many there are in all
      (bad === 'method' ? el.method[0] : bad === 'contact' ? el.email : el[bad]).focus();
      sayAloud((wrong.length === 1 ? '1 thing to fix.' : wrong.length + ' things to fix.') + (bad === 'date' ? waysOn() : ''));
      return;
    }
    var rows = recap(); // what is being sent, even if a field changes meanwhile
    busy(true);
    sayAloud('Sending your request.');
    post().then(function () { sayAloud(''); confirmSent(rows); }, function () {
      sayAloud(''); // the error below is an alert: it speaks for itself
      sendError.textContent = "Your request didn't send. Check your signal, then tap Send request again. Everything you entered is still here.";
    }).then(function () { busy(false); });
  });

  /* ---------- Confirmation ---------- */

  function recap() {
    var d = val('date').split('-').map(Number), t = val('time').split(':').map(Number);
    var when = new Date(d[0], d[1] - 1, d[2], t[0], t[1]);
    var n = Number(val('guests'));
    return [
      ['Event date', when.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })],
      ['Start time', when.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })],
      ['Number of guests', String(n)],
      ['Pickup or delivery', val('method')],
      ['Name', val('name')],
      ['Email', val('email')],
      ['Phone', val('phone')]
    ].filter(function (r) { return r[1]; });
  }

  // the skip link goes to whichever is showing: the form or the confirmation
  var skip = document.querySelector('.skip'), skipText = skip.textContent;
  function skipTo(node, text) { skip.setAttribute('href', '#' + node.id); skip.textContent = text; }

  function confirmSent(rows) {
    var list = document.getElementById('recap');
    list.textContent = '';
    rows.forEach(function (r) {
      var div = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = r[0]; dd.textContent = r[1];
      div.appendChild(dt); div.appendChild(dd); list.appendChild(div);
    });
    var has = {};
    rows.forEach(function (r) { has[r[0]] = r[1]; });
    var how = has.Email && has.Phone ? 'by email or phone' : has.Email ? 'by email' : 'by phone';
    document.getElementById('sent-next').textContent = "Here's what you asked for. We'll reply " + how + ' to confirm' +
      (has['Pickup or delivery'] === 'Delivery' ? ' and get the delivery address' : '') + '. Nothing is booked until then.';
    form.hidden = true;
    sent.hidden = false;
    skipTo(sent, 'Skip to the confirmation');
    var head = document.getElementById('sent-h');
    head.focus({ preventScroll: true });
    head.scrollIntoView({ block: 'start', behavior: 'instant' }); // site.css also turns smooth scroll off on this page
  }

  document.getElementById('again').addEventListener('click', function () {
    form.reset();
    order.forEach(function (name) { show(name, ''); });
    limits();
    sent.hidden = true;
    form.hidden = false;
    skipTo(form, skipText);
    el.date.focus();
  });

  limits();
})();
