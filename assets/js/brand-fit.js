/* اسم الهيدر: يصغّر نفسه بالحساب لو مش داخل في المساحة المتاحة — من غير قص ولا تراكب */
(function(){
  var strong = document.querySelector('.brand-text strong');
  if(!strong) return;

  function fit(){
    strong.style.fontSize = '';
    for(var i = 0; i < 8; i++){
      var cw = strong.clientWidth, sw = strong.scrollWidth;
      if(!cw || sw <= cw + 1) break;
      var cur = parseFloat(getComputedStyle(strong).fontSize) || 16;
      var next = Math.max(11, Math.floor(cur * (cw / sw) * 98) / 100);
      if(next >= cur) break;
      strong.style.fontSize = next + 'px';
    }
  }

  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', fit);
  window.addEventListener('load', fit);
  if(document.fonts && document.fonts.ready){ document.fonts.ready.then(fit); }
})();
