/* زرار الواتساب العايم: بيختفي وهو فوق الهيرو عشان ما يعدّيش على أزراره،
   وبيرجع أول ما تنزل تحت الهيرو. لو الجافاسكريبت مشتغلش، الزرار بيفضل ظاهر عادي. */
(function () {
  var fab = document.querySelector('.wa-fab');
  if (!fab) return;
  var hero = document.querySelector('.hero');
  if (!hero || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { fab.classList.toggle('is-hidden', e.isIntersecting); });
  }).observe(hero);
})();
