// Cohort dot grid: a field of pebble dots with an ochre elliptical cluster.
// Configure per element with data-rows, data-cx, data-cy, data-rx, data-ry.
document.querySelectorAll('.cohort-grid').forEach(function (grid) {
  var d = grid.dataset;
  var rows = +d.rows, cols = 24;
  var cx = +d.cx, cy = +d.cy, rx = +d.rx, ry = +d.ry;
  var frag = document.createDocumentFragment();
  for (var r = 0; r < rows; r++) {
    for (var c = 0; c < cols; c++) {
      var dot = document.createElement('span');
      if (Math.pow((c - cx) / rx, 2) + Math.pow((r - cy) / ry, 2) <= 1) dot.className = 'on';
      frag.appendChild(dot);
    }
  }
  grid.appendChild(frag);
});

// Scroll reveal: fade sections in once as they enter the viewport.
// Without IntersectionObserver, or with reduced motion, show everything at once.
(function () {
  var items = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(function (el) { io.observe(el); });
})();

// Portrait: fade in once decoded, so it never pops in half-loaded.
document.querySelectorAll('.portrait').forEach(function (img) {
  function done() { img.classList.add('is-loaded'); }
  if (img.complete) done(); else { img.addEventListener('load', done); img.addEventListener('error', done); }
});

// Chart tooltips: show the value of the hovered or focused bar.
document.querySelectorAll('[data-chart]').forEach(function (chart) {
  var tip = chart.querySelector('.chart-tip');
  if (!tip) return;
  function show(col) {
    var bar = col.querySelector('.bar');
    var c = chart.getBoundingClientRect(), b = bar.getBoundingClientRect();
    tip.textContent = col.getAttribute('data-tip');
    tip.style.left = (b.left - c.left + b.width / 2) + 'px';
    tip.style.top = (b.top - c.top) + 'px';
    tip.classList.add('is-on');
  }
  function hide() { tip.classList.remove('is-on'); }
  chart.querySelectorAll('.col').forEach(function (col) {
    col.addEventListener('mouseenter', function () { show(col); });
    col.addEventListener('focus', function () { show(col); });
    col.addEventListener('mouseleave', hide);
    col.addEventListener('blur', hide);
  });
});
