// Touch swipe support for #myCarousel (Bootstrap 3's carousel JS only
// reacts to clicks on the arrow controls / indicators, no built-in swipe).
(function () {
  var carousel = document.getElementById('myCarousel');
  if (!carousel) return;

  var startX = 0;
  var startY = 0;
  var tracking = false;
  var SWIPE_THRESHOLD = 40;

  carousel.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    tracking = true;
  }, { passive: true });

  carousel.addEventListener('touchend', function (e) {
    if (!tracking) return;
    tracking = false;
    var dx = e.changedTouches[0].clientX - startX;
    var dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy)) return;
    if (window.jQuery) {
      window.jQuery(carousel).carousel(dx < 0 ? 'next' : 'prev');
    }
  }, { passive: true });
})();
