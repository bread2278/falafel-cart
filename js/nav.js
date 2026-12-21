/* The main navigation: the one list of links, used by every page.
   Each page has <nav class="nav" data-nav="home|menu|catering"> with this script right after it,
   so the links are there before the page first paints. The value is the page it sits on.
   home: where the link goes on the homepage itself, where most of these are sections. */
(function () {
  'use strict';

  var LINKS = [
    { text: 'Find the cart', href: 'index.html', home: '#top', page: 'home' },
    { text: 'Menu', href: 'menu.html', home: '#menu', page: 'menu' },
    { text: 'Hours', href: 'index.html#hours', home: '#hours' },
    { text: 'Catering', href: 'catering.html', page: 'catering' }
  ];

  window.fillNav = function (nav) {
    var here = nav.getAttribute('data-nav');
    nav.textContent = '';
    LINKS.forEach(function (l) {
      var a = nav.ownerDocument.createElement('a');
      a.setAttribute('href', (here === 'home' && l.home) || l.href);
      a.textContent = l.text;
      if (l.page === here) a.setAttribute('aria-current', 'page');
      nav.appendChild(a);
    });
  };
  document.querySelectorAll('[data-nav]').forEach(window.fillNav);
})();
