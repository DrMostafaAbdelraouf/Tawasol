/* اسم الهيدر: يصغّر نفسه بالحساب لو مش داخل في المساحة المتاحة — من غير قص ولا تراكب */
(function(){
  var strong = document.querySelector('.brand-text strong');
  if(!strong) return;

  var MIN = 14.5;

  function fit(){
    strong.style.fontSize = '';
    strong.style.whiteSpace = '';
    for(var i = 0; i < 8; i++){
      var cw = strong.clientWidth, sw = strong.scrollWidth;
      if(!cw || sw <= cw + 1) break;
      var cur = parseFloat(getComputedStyle(strong).fontSize) || 16;
      var next = Math.floor(cur * (cw / sw) * 98) / 100;
      if(next >= cur) break;
      if(next < MIN){
        /* وصلنا للحد الأدنى: نسيب الاسم يلفّ سطرين بدل ما يصغّر أكتر */
        strong.style.fontSize = MIN + 'px';
        strong.style.whiteSpace = 'normal';
        break;
      }
      strong.style.fontSize = next + 'px';
    }
  }

  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', fit);
  window.addEventListener('load', fit);
  if(document.fonts && document.fonts.ready){ document.fonts.ready.then(fit); }
})();
