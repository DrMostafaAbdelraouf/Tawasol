/* اختيار الدولة: بحث فوري بالعربي والإنجليزي وكود الاتصال، وفرق التوقيت عن مصر محسوب بالـIntl (بيراعي التوقيت الصيفي) */
(function(){
  var root = document.querySelector('[data-cp]');
  if(!root || !window.TW_COUNTRIES) return;
  var lang = root.getAttribute('data-lang') || 'ar';
  var input = root.querySelector('.cp-input');
  var hidden = root.querySelector('input[type="hidden"]');
  var list = root.querySelector('.cp-list');
  var phone = document.querySelector('#booking-form input[name="phone"]');
  if(!input || !hidden || !list) return;

  var T = {
    ar: {empty:'مفيش دولة بالاسم ده', pick:'اختار الدولة من القائمة', same:'نفس توقيت مصر',
         ahead:'أسبق من مصر ب', behind:'متأخر عن مصر ب', h1:'ساعة', h2:'ساعتين', hn:' ساعات',
         m:' دقيقة', and:' و', arDigits:true},
    en: {empty:'No country matches', pick:'Choose a country from the list', same:'same time as Egypt',
         ahead:'ahead of Egypt by ', behind:'behind Egypt by ', h1:'1h', h2:'2h', hn:' h', m:' m', and:' ', arDigits:false},
    ru: {empty:'Страна не найдена', pick:'Выберите страну из списка', same:'время как в Египте',
         ahead:'впереди Египта на ', behind:'отстаёт от Египта на ', h1:'1 ч', h2:'2 ч', hn:' ч', m:' мин', and:' ', arDigits:false}
  }[lang] || null;
  if(!T) return;

  var ARD = '٠١٢٣٤٥٦٧٨٩';
  function num(n){ return T.arDigits ? String(n).replace(/[0-9]/g, function(c){ return ARD[+c]; }) : String(n); }

  function offMin(tz, d){
    try{
      var p = new Intl.DateTimeFormat('en-US', {timeZone:tz, hour12:false, year:'numeric', month:'2-digit',
        day:'2-digit', hour:'2-digit', minute:'2-digit', second:'2-digit'})
        .formatToParts(d).reduce(function(a,x){ a[x.type]=x.value; return a; }, {});
      var asUTC = Date.UTC(+p.year, +p.month-1, +p.day, (+p.hour)%24, +p.minute, +p.second);
      return Math.round((asUTC - Math.floor(d.getTime()/1000)*1000)/60000);
    }catch(e){ return null; }
  }
  function utcText(min){
    if(min==null) return '';
    var s = min<0 ? '-' : '+', a = Math.abs(min);
    var h = Math.floor(a/60), m = a%60;
    return 'UTC' + s + h + (m ? ':' + (m<10?'0':'') + m : '');
  }
  function relText(diff){
    if(diff==null) return '';
    if(diff===0) return T.same;
    var a = Math.abs(diff), h = Math.floor(a/60), m = a%60, dur = '';
    if(h===1) dur = T.h1; else if(h===2) dur = T.h2; else if(h>2) dur = num(h) + T.hn;
    if(m) dur += (dur ? T.and : '') + num(m) + T.m;
    var pre = diff>0 ? T.ahead : T.behind;
    if(T.arDigits && dur && ARD.indexOf(dur.charAt(0)) !== -1) pre = pre.slice(0,-1) + 'بـ';
    return pre + dur;
  }

  var now = new Date();
  var EG = offMin('Africa/Cairo', now);
  var NAME = function(r){ return lang==='ar' ? r[1] : (lang==='ru' ? r[3] : r[2]); };
  var rows = window.TW_COUNTRIES.map(function(r){
    var off = offMin(r[5], now);
    return {iso:r[0], name:NAME(r), alt:(lang==='en' ? r[1] : r[2]), dial:r[4], tz:r[5],
            off:off, utc:utcText(off), rel:(off==null||EG==null) ? '' : relText(off-EG),
            key:(r[1]+' '+r[2]+' '+r[3]+' '+r[4]).toLowerCase()};
  }).sort(function(a,b){ return a.name.localeCompare(b.name, lang==='ar'?'ar':lang); });

  var frag = document.createDocumentFragment();
  rows.forEach(function(r,i){
    var li = document.createElement('li');
    li.className = 'cp-opt'; li.id = 'cp-opt-' + i; li.setAttribute('role','option');
    li.setAttribute('aria-selected','false');
    var n = document.createElement('span'); n.className='cp-name'; n.textContent = r.name;
    li.appendChild(n);
    if(r.alt){
      var e = document.createElement('span'); e.className='cp-en'; e.dir='ltr'; e.textContent = r.alt;
      li.appendChild(e);
    }
    var m = document.createElement('span'); m.className='cp-meta';
    var d = document.createElement('b'); d.dir='ltr'; d.textContent = r.dial; m.appendChild(d);
    if(r.utc){
      var u = document.createElement('span'); u.dir='ltr'; u.textContent = r.utc; m.appendChild(u);
    }
    if(r.rel){
      var rel = document.createElement('span'); rel.className='cp-rel'; rel.textContent = r.rel; m.appendChild(rel);
    }
    li.appendChild(m);
    li.addEventListener('mousedown', function(ev){ ev.preventDefault(); });
    li.addEventListener('click', function(ev){ ev.preventDefault(); pick(i); });
    li._row = r;
    frag.appendChild(li);
  });
  list.appendChild(frag);
  var opts = Array.prototype.slice.call(list.children);

  var visible = opts.slice(), active = -1, required = false, open = false, selected = null;

  function norm(s){
    return String(s||'').toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g,'')
      .replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/[ىي]/g,'ي')
      .replace(/[^0-9a-z\u0400-\u04FF\u0600-\u06FF+]/g,'');
  }
  var lockY = 0, locked = false;
  function lockScroll(){
    if(locked) return;
    lockY = window.pageYOffset || document.documentElement.scrollTop || 0;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    locked = true;
  }
  function unlockScroll(){
    if(!locked) return;
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    locked = false;
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    if(Math.abs(y - lockY) > 1){ try{ window.scrollTo(0, lockY); }catch(e){} }
  }
  function openList(){
    if(open) return;
    lockScroll();
    list.hidden = false; open = true;
    input.setAttribute('aria-expanded','true');
    var r = input.getBoundingClientRect(), need = 300;
    var below = window.innerHeight - r.bottom, above = r.top;
    list.classList.toggle('cp-up', below < need && above > below);
  }
  function closeList(){
    if(!open) return;
    list.hidden = true; open = false;
    input.setAttribute('aria-expanded','false');
    input.removeAttribute('aria-activedescendant');
    active = -1;
    unlockScroll();
  }
  function setActive(i){
    if(active >= 0 && visible[active]) visible[active].classList.remove('cp-active');
    active = i;
    if(active >= 0 && visible[active]){
      visible[active].classList.add('cp-active');
      input.setAttribute('aria-activedescendant', visible[active].id);
      var el = visible[active], top = el.offsetTop, bot = top + el.offsetHeight;
      if(top < list.scrollTop) list.scrollTop = top - 4;
      else if(bot > list.scrollTop + list.clientHeight) list.scrollTop = bot - list.clientHeight + 4;
    } else {
      input.removeAttribute('aria-activedescendant');
    }
  }
  function filter(){
    var q = norm(input.value);
    var empty = list.querySelector('.cp-empty');
    if(empty) empty.parentNode.removeChild(empty);
    var hits = [];
    opts.forEach(function(li){
      var r = li._row, s = -1;
      if(!q){ s = 0; }
      else if(norm(r.name).indexOf(q) === 0){ s = 0; }
      else if(r.alt && norm(r.alt).indexOf(q) === 0){ s = 1; }
      else if(norm(r.name).indexOf(q) > -1){ s = 2; }
      else if(r.alt && norm(r.alt).indexOf(q) > -1){ s = 3; }
      else if(norm(r.dial).indexOf(q) > -1){ s = 4; }
      li.hidden = s < 0;
      if(s >= 0) hits.push({li:li, s:s});
    });
    hits.sort(function(a,b){ return a.s - b.s; });
    hits.forEach(function(h){ list.appendChild(h.li); });
    visible = hits.map(function(h){ return h.li; });
    if(!visible.length){
      var p = document.createElement('li');
      p.className = 'cp-empty'; p.setAttribute('role','presentation'); p.textContent = T.empty;
      list.appendChild(p);
    }
    setActive(visible.length ? 0 : -1);
    list.scrollTop = 0;
  }
  function validity(){
    if(required && input.value.trim() && input.value.trim() !== hidden.value){
      input.setCustomValidity(T.pick);
    } else if(required && !input.value.trim()){
      input.setCustomValidity(T.pick);
    } else {
      input.setCustomValidity('');
    }
  }
  function pick(i){
    var li = opts[i] || visible[i];
    if(!li) return;
    var r = li._row;
    selected = r;
    hidden.value = r.name;
    input.value = r.name;
    opts.forEach(function(o){ o.setAttribute('aria-selected', o===li ? 'true' : 'false'); });
    input.setCustomValidity('');
    closeList();
    try{ document.dispatchEvent(new CustomEvent('tw-country')); }catch(e){}
    if(phone){
      var cur = phone.value.trim();
      if(r.dial === '+20'){
        if(phone.getAttribute('data-cp-auto')){ phone.value = ''; phone.removeAttribute('data-cp-auto'); }
      } else if(!cur || phone.getAttribute('data-cp-auto')){
        phone.value = r.dial + ' ';
        phone.setAttribute('data-cp-auto','1');
      }
    }
  }

  input.addEventListener('focus', function(){ filter(); openList(); });
  input.addEventListener('input', function(){ filter(); openList(); validity(); });
  input.addEventListener('keydown', function(e){
    var k = e.key;
    if(k === 'ArrowDown' || k === 'ArrowUp'){
      e.preventDefault();
      if(!open){ filter(); openList(); return; }
      if(!visible.length) return;
      var i = active + (k === 'ArrowDown' ? 1 : -1);
      if(i < 0) i = visible.length - 1;
      if(i >= visible.length) i = 0;
      setActive(i);
    } else if(k === 'Enter'){
      if(open && active >= 0){ e.preventDefault(); var el = visible[active]; if(el) el.click(); }
    } else if(k === 'Escape'){
      if(open){ e.preventDefault(); closeList(); }
    } else if(k === 'Tab'){
      closeList();
    }
  });
  list.addEventListener('mousedown', function(e){ e.preventDefault(); });
  /* أول ضغطة برّه القايمة بتقفل بس — مش بتنفّذ حاجة تانية ومش بتنقل الصفحة */
  function outside(e){
    if(!open) return;
    if(root.contains(e.target)) return;
    e.preventDefault();
    e.stopPropagation();
    closeList();
  }
  document.addEventListener('touchstart', outside, {capture:true, passive:false});
  document.addEventListener('mousedown', outside, {capture:true});
  document.addEventListener('click', outside, {capture:true});

  window.TWCountry = {
    setRequired: function(on){ required = !!on; if(!on){ input.setCustomValidity(''); } else { validity(); } },
    reset: function(){
      hidden.value = ''; input.value = ''; input.setCustomValidity(''); selected = null;
      opts.forEach(function(o){ o.setAttribute('aria-selected','false'); });
      closeList();
      try{ document.dispatchEvent(new CustomEvent('tw-country')); }catch(e){}
      if(phone && phone.getAttribute('data-cp-auto')){ phone.value=''; phone.removeAttribute('data-cp-auto'); }
    },
    value: function(){ return hidden.value; },
    iso: function(){ return selected ? selected.iso : ''; },
    tz: function(){ return selected ? selected.tz : ''; },
    name: function(){ return selected ? selected.name : ''; }
  };
})();
