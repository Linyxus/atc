/* Review helper shared by the direction pages: a small pill to move between
   options. Not part of any design. Hidden with ?shot (used for thumbnails). */
(function () {
  if (/[?&]shot\b/.test(location.search)) return;
  var pages = [
    ['a-tower.html', 'A', 'Tower'],
    ['b-proceedings.html', 'B', 'Proceedings'],
    ['c-helvetia.html', 'C', 'Helvetia'],
    ['d-repl.html', 'D', 'REPL'],
    ['e-schematic.html', 'E', 'Schematic'],
    ['f-dossier.html', 'F', 'Dossier'],
    ['g-beacon.html', 'G', 'Beacon'],
    ['h-manifesto.html', 'H', 'Manifesto']
  ];
  var here = location.pathname.split('/').pop();
  var i = 0;
  for (var k = 0; k < pages.length; k++) if (pages[k][0] === here) i = k;
  var prev = pages[(i + pages.length - 1) % pages.length];
  var next = pages[(i + 1) % pages.length];
  var el = document.createElement('div');
  el.setAttribute('style',
    'position:fixed;right:16px;bottom:' + (window.__reviewBottom || 16) + 'px;z-index:99999;display:flex;gap:2px;align-items:center;' +
    'font:500 12px/1 ui-sans-serif,system-ui,sans-serif;background:#111;color:#fff;border-radius:999px;' +
    'padding:4px;box-shadow:0 6px 24px rgba(0,0,0,.35);letter-spacing:0');
  function a(href, text, title) {
    return '<a href="' + href + '" title="' + title + '" style="color:#fff;text-decoration:none;padding:8px 12px;border-radius:999px">' + text + '</a>';
  }
  el.innerHTML =
    a('index.html#' + pages[i][1].toLowerCase(), '← Overview', 'Back to the overview') +
    a(prev[0], '‹', prev[1] + ' · ' + prev[2]) +
    '<span style="padding:8px 6px;color:#bbb">' + pages[i][1] + ' · ' + pages[i][2] + ' <span style="color:#777">(' + (i + 1) + '/' + pages.length + ')</span></span>' +
    a(next[0], '›', next[1] + ' · ' + next[2]);
  document.body.appendChild(el);
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === '[') location.href = prev[0];
    if (e.key === ']') location.href = next[0];
  });
})();
