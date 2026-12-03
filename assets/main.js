(function () {
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }
  var drops = document.querySelectorAll('.has-drop');
  Array.prototype.forEach.call(drops, function (d) {
    var b = d.querySelector('.dropbtn');
    if (!b) return;
    b.addEventListener('click', function () {
      var open = d.classList.toggle('open');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    Array.prototype.forEach.call(drops, function (d) { d.classList.remove('open'); });
    if (menu) menu.classList.remove('open');
  });
})();
