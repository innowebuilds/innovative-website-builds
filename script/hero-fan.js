/* Hero option A: fan of client-site cards. Rotates the front card every few
   seconds and tilts the fan toward the cursor. Still for reduced motion. */
(function () {
  var fan = document.querySelector('.hero-fan');
  if (!fan) return;
  var cards = Array.prototype.slice.call(fan.querySelectorAll('.fan-card'));
  var n = cards.length, front = Math.floor(n / 2);
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function layout() {
    cards.forEach(function (c, i) {
      var pos = ((i - front + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
      c.style.setProperty('--pos', pos);
      c.style.setProperty('--abs', Math.abs(pos));
      if (pos === 0) c.setAttribute('data-front', ''); else c.removeAttribute('data-front');
    });
  }
  layout();
  if (reduce) return;
  var paused = false, visible = true;
  fan.addEventListener('pointerenter', function () { paused = true; });
  fan.addEventListener('pointerleave', function () {
    paused = false;
    cards.forEach(function (c) { c.style.setProperty('--rx', 0); c.style.setProperty('--ry', 0); });
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(fan);
  }
  setInterval(function () {
    if (paused || !visible || document.hidden) return;
    front = (front + 1) % n;
    layout();
  }, 3200);
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    fan.addEventListener('pointermove', function (e) {
      var r = fan.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      cards.forEach(function (c) { c.style.setProperty('--ry', (px * 14).toFixed(2)); c.style.setProperty('--rx', (-py * 10).toFixed(2)); });
    });
  }
})();
