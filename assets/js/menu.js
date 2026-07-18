document.addEventListener('DOMContentLoaded', function () {
  var knap = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  if (!knap || !menu) return;
  knap.addEventListener('click', function () {
    var aaben = menu.classList.toggle('open');
    knap.setAttribute('aria-expanded', aaben ? 'true' : 'false');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      menu.classList.remove('open');
      knap.setAttribute('aria-expanded', 'false');
    }
  });
});
