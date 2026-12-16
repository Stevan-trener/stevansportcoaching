/* js/galerie.js: mreža slika + lightbox, samo za galerie.html i sr/galerija.html.
   Učitava se s defer, nakon home.js. Ne ovisi ni o čemu drugom. */
(function () {
  var dlg = document.querySelector('.g-box');
  var items = Array.prototype.slice.call(document.querySelectorAll('.g-item'));
  if (!dlg || !items.length || typeof dlg.showModal !== 'function') return;

  var img = dlg.querySelector('.g-box__img');
  var cap = dlg.querySelector('.g-box__cap');
  var count = dlg.querySelector('.g-box__count');
  var current = 0;
  var lastFocus = null;

  function show(i) {
    current = (i + items.length) % items.length;
    var btn = items[current];
    var thumb = btn.querySelector('img');
    img.src = btn.getAttribute('data-gross');
    img.alt = thumb ? thumb.alt : '';
    cap.textContent = thumb ? thumb.alt : '';
    count.textContent = (current + 1) + ' / ' + items.length;
  }

  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    dlg.showModal();
    document.documentElement.style.overflow = 'hidden';
  }

  function close() {
    dlg.close();
  }

  dlg.addEventListener('close', function () {
    document.documentElement.style.overflow = '';
    img.removeAttribute('src');
    if (lastFocus) lastFocus.focus();
  });

  items.forEach(function (btn, i) {
    btn.addEventListener('click', function () { open(i); });
  });

  dlg.querySelector('.g-box__close').addEventListener('click', close);
  dlg.querySelector('.g-box__prev').addEventListener('click', function () { show(current - 1); });
  dlg.querySelector('.g-box__next').addEventListener('click', function () { show(current + 1); });

  dlg.addEventListener('click', function (e) {
    if (e.target === dlg) close();
  });

  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
  });

  /* Prelazak prstom na mobitelu */
  var startX = null;
  dlg.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    startX = null;
  });
})();
