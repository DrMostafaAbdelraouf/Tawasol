/* زرار الواتساب العايم: بيختفي وهو على الهيرو عشان ما يعدّيش على أزراره أو كلامه،
   وبيختفي كمان وهو على كارت الفورم عشان ما يغطيش أي خانة أو سهم فيها،
   وعلى سيكشن صور المركز عشان ما يغطيش الصور،
   وعلى بلوك المسار (جوه مصر / بره مصر) عشان ما يغطيش زراير الاختيار،
   وبيرجع أول ما تنزل تحت. لو الجافاسكريبت مشتغلش، الزرار بيفضل ظاهر عادي. */
(function () {
  var fab = document.querySelector('.wa-fab');
  if (!fab) return;
  var hero = document.querySelector('.hero');
  var forms = [].slice.call(document.querySelectorAll('.form-card, #bookStart, #curGate, #gallery, #center'));
  /* سطر «لا يوجد دفع على الموقع» والملاحظات: الزرار يختفي وهو فوقهم بالظبط */
  function coversNote() {
    var notes = [].slice.call(document.querySelectorAll('.pnote, .price-note'));
    var f = fab.getBoundingClientRect();
    for (var i = 0; i < notes.length; i++) {
      var r = notes[i].getBoundingClientRect();
      if (r.bottom > f.top - 10 && r.top < f.bottom + 10 && r.right > f.left - 10 && r.left < f.right + 10) return true;
    }
    return false;
  }
  function coversForm() {
    var vh = window.innerHeight || 0;
    for (var i = 0; i < forms.length; i++) {
      var r = forms[i].getBoundingClientRect();
      if (r.top < vh - 60 && r.bottom > 60) return true;
    }
    return false;
  }
  function update() {
    var visible = false;
    if (hero) { var r = hero.getBoundingClientRect(); visible = r.bottom > 0 && r.top < (window.innerHeight || 0); }
    if (visible || coversForm() || coversNote()) { fab.classList.add('is-hidden'); }
    else { fab.classList.remove('is-hidden'); }
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('orientationchange', update);
  window.addEventListener('load', update);
  update();
})();
