/* مصدر واحد لسنة حقوق النشر: بيتحسب من ساعة الجهاز، مش مكتوب في الصفحات. */
(function () {
  var y = new Date().getFullYear();
  var nodes = document.querySelectorAll('[data-year]');
  for (var i = 0; i < nodes.length; i++) nodes[i].textContent = y;
})();
