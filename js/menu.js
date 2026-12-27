/* The Full Menu page: the pinned wordmark, the category bar and the phone dock. */
(function () {
  var bar = document.querySelector('.bar'), home = document.getElementById('menu-home');
  if (!bar || !home || !('IntersectionObserver' in window)) { document.documentElement.classList.remove('js'); return; }
  var link = home.querySelector('a');
  function pin(show) {
    // never leave the keyboard on a hidden link: move to the top bar's wordmark, now on screen
    if (!show && document.activeElement === link) bar.querySelector('.wordmark').focus({ preventScroll: true });
    document.documentElement.classList.toggle('home-pinned', show);
    home.setAttribute('aria-hidden', String(!show));
    link.tabIndex = show ? 0 : -1;
  }
  new IntersectionObserver(function (e) { pin(!e[0].isIntersecting); }).observe(bar);
})();
// category bar: mark the category being read, or the one just picked until the visitor scrolls on
(function () {
  var links = [].slice.call(document.querySelectorAll('.menu-jump a')), picked = null, queued = false;
  var cats = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function update() {
    queued = false;
    var at = picked;
    if (!at) {
      cats.forEach(function (c) { if (c.querySelector('h2').getBoundingClientRect().top < innerHeight * .4) at = c; });
      if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) at = cats[cats.length - 1];
    }
    links.forEach(function (a, i) {
      if (cats[i] === at) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  function pick(hash) { picked = cats[links.findIndex(function (a) { return a.getAttribute('href') === hash; })] || null; queue(); }
  links.forEach(function (a) { a.addEventListener('click', function () { pick(a.getAttribute('href')); }); });
  ['wheel', 'touchmove', 'keydown', 'pointerdown'].forEach(function (type) {
    addEventListener(type, function () { picked = null; }, { passive: true });
  });
  addEventListener('hashchange', function () { pick(location.hash); });
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  pick(location.hash);
})();
// phone dock: the next step stays on screen, except while the footer's own Find action is in view
(function () {
  var dock = document.getElementById('dock'), foot = document.querySelector('.find-foot');
  if (!dock || !foot || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (e) {
    var show = !e[0].isIntersecting;
    // never leave the keyboard on a hidden link: move to the footer's action, now on screen
    if (!show && dock.contains(document.activeElement)) foot.focus({ preventScroll: true });
    dock.classList.toggle('is-shown', show);
    dock.setAttribute('aria-hidden', String(!show));
    dock.querySelector('a').tabIndex = show ? 0 : -1;
  }).observe(foot);
})();
