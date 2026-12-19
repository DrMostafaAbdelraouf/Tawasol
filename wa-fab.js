/* زرار الواتساب العايم: بيختفي وهو على الهيرو عشان ما يعدّيش على أزراره أو كلامه،
   وبيرجع أول ما تنزل تحت الهيرو. لو الجافاسكريبت مشتغلش، الزرار بيفضل ظاهر عادي. */
(function () {
  var fab = document.querySelector('.wa-fab');
  var hero = document.querySelector('.hero');
  if (!fab || !hero) return;
  function update() {
    var r = hero.getBoundingClientRect();
    var visible = r.bottom > 0 && r.top < (window.innerHeight || 0);
    if (visible) { fab.classList.add('is-hidden'); }
    else { fab.classList.remove('is-hidden'); }
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('orientationchange', update);
  window.addEventListener('load', update);
  update();
})();
