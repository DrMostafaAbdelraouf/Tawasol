/* شريط «بتتواصل من بره مصر؟»: لو توقيت المتصفح مش القاهرة، الشريط يبقى ذهبي وأول حاجة في الصفحة */
(function(){
  var s = document.getElementById('xegStrip');
  if(!s) return;
  var tz = '';
  try{ tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || ''); }catch(e){}
  if(!tz || tz === 'Africa/Cairo') return;
  s.classList.add('xeg-hot');
  var host = document.querySelector('.booking-band') || document.querySelector('main') || document.body.firstElementChild;
  if(host && host.parentNode){
    host.parentNode.insertBefore(s, host);
    s.classList.add('xeg-moved');
  }
})();
