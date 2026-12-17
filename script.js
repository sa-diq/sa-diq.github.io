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
