/* Open off-site links in a new tab, safely. */
(function () {
  'use strict';
  document.querySelectorAll('a[href^="http"]').forEach(function (a) {
    if (a.hostname === window.location.hostname) return;
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener noreferrer');
  });
})();

/* Before/after comparison: the range input sets the divider position. */
(function () {
  'use strict';
  document.querySelectorAll('.compare').forEach(function (box) {
    var range = box.querySelector('.compare__range');
    var before = box.querySelector('.compare__tag--before');
    var after = box.querySelector('.compare__tag--after');
    var hint = box.closest('figure') && box.closest('figure').querySelector('.compare__hint');
    if (!range) return;

    function update() {
      var v = Number(range.value);
      box.style.setProperty('--pos', v + '%');
      range.setAttribute('aria-valuetext', v + '% ' + (before ? before.textContent : 'before'));
      if (before) before.classList.toggle('is-covered', v < 22);
      if (after) after.classList.toggle('is-covered', v > 78);
    }

    range.addEventListener('input', update);
    update();
    if (hint) hint.hidden = false;
  });
})();
