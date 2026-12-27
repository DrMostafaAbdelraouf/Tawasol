/* الاستشارة الدولية: قائمة دول بالبحث + كود الدولة كبادئة ثابتة + فرق التوقيت بالـIntl */
(function(){
  var form = document.getElementById('bookForm');
  var cs = document.getElementById('country');
  var box = document.getElementById('ocPicker');
  var input = document.getElementById('ocInput');
  var list = document.getElementById('ocList');
  var dialEl = document.getElementById('dialCode');
  var phone = document.getElementById('fphone');
  var errEl = document.getElementById('phoneErr');
  var timeWrap = document.getElementById('ocTime');
  var yoursEl = document.getElementById('ocYours');
  var oursEl = document.getElementById('ocOurs');
  var replyEl = document.getElementById('ocReply');
  if(!form || !cs || !box || !input || !list || !dialEl || !phone) return;

  var LANG = (document.documentElement.getAttribute('lang') || 'ar').toLowerCase().slice(0,2);
  if(!/^(ar|en|ru)$/.test(LANG)) LANG = 'ar';
  var LOC = LANG === 'ar' ? 'ar-EG' : (LANG === 'ru' ? 'ru-RU' : 'en-GB');
  var T = {
    ar: {empty:'مفيش دولة بالاسم ده',
         reply:'يعني بنرد عليك من {a} لـ {b} بتوقيتك.', need:'اختار الدولة الأول.',
         len:'الرقم ناقص — المتوقع {n} رقم بعد كود الدولة.', range:'الرقم ناقص — المتوقع من {a} لـ {b} رقم بعد كود الدولة.'},
    en: {empty:'No country matches',
         reply:'So we reply between {a} and {b} your time.', need:'Choose your country first.',
         len:'Number looks incomplete — expected {n} digits after the country code.', range:'Number looks incomplete — expected {a} to {b} digits after the country code.'},
    ru: {empty:'Страна не найдена',
         reply:'Мы отвечаем с {a} до {b} по вашему времени.', need:'Сначала выберите страну.',
         len:'Номер неполный — ожидается {n} цифр после кода страны.', range:'Номер неполный — ожидается от {a} до {b} цифр после кода страны.'}
  }[LANG];

  var POP = ['SA','AE','KW','QA','OM','BH','US','CA','GB','DE','FR','AU','TR'];
  var LEN = {SA:[9,9],AE:[9,9],KW:[8,8],QA:[8,8],OM:[8,8],BH:[8,8],JO:[9,9],EG:[10,10],US:[10,10],CA:[10,10],
             GB:[10,10],DE:[10,11],FR:[9,9],AU:[9,9],TR:[10,10],IN:[10,10],PK:[10,10],NG:[10,10],ID:[10,12],
             MY:[9,10],PH:[10,10],RU:[10,10],IT:[9,10],ES:[9,9],NL:[9,9],BE:[9,9],SE:[9,9],NO:[8,8],DK:[8,8],
             FI:[9,10],IE:[9,9],NZ:[8,10],ZA:[9,9],BR:[10,11],MX:[10,10],AR:[10,10],CL:[9,9],CO:[10,10],
             PE:[9,9],JP:[10,10],KR:[9,10],CN:[11,11],SG:[8,8],TH:[9,9],VN:[9,10],BD:[10,10],LK:[9,9],NP:[10,10]};

  function name(r){ return LANG === 'ar' ? r[1] : (LANG === 'ru' ? r[3] : r[2]); }
  function offMin(tz, d){
    try{
      var p = new Intl.DateTimeFormat('en-US',{timeZone:tz,hour12:false,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'})
        .formatToParts(d).reduce(function(a,x){a[x.type]=x.value;return a;},{});
      var asUTC = Date.UTC(+p.year,+p.month-1,+p.day,(+p.hour)%24,+p.minute,+p.second);
      return Math.round((asUTC - Math.floor(d.getTime()/1000)*1000)/60000);
    }catch(e){ return null; }
  }
  /* البادج: أرقام لاتينية، ١٢ ساعة، AM/PM — مهما كانت لغة الصفحة */
  function clock(tz, d){
    try{ return new Intl.DateTimeFormat('en-US',{timeZone:tz,hour:'2-digit',minute:'2-digit',hour12:true}).format(d).replace(/\s+/g,' ').trim(); }
    catch(e){ return ''; }
  }
  /* سطر الرد: نفس نظام البادج — ١٢ ساعة، أرقام لاتينية، AM/PM */
  function hhmm(min){
    min = ((min % 1440) + 1440) % 1440;
    var h = Math.floor(min/60), m = min%60;
    var h12 = h % 12; if(h12 === 0) h12 = 12;
    return (h12<10?'0':'')+h12+':'+(m<10?'0':'')+m+(h<12?' AM':' PM');
  }

  var rows = (window.TW_COUNTRIES || []).map(function(r){
    return {iso:r[0], ar:r[1], en:r[2], ru:r[3], dial:r[4], tz:r[5], label:name(r), key:(r[1]+' '+r[2]+' '+r[3]+' '+r[4]).toLowerCase()};
  });
  rows.sort(function(a,b){
    var pa = POP.indexOf(a.iso), pb = POP.indexOf(b.iso);
    if(pa >= 0 && pb >= 0) return pa - pb;
    if(pa >= 0) return -1;
    if(pb >= 0) return 1;
    return a.label.localeCompare(b.label, LANG);
  });

  var current = null, active = -1, shown = [];

  function render(q){
    q = String(q||'').trim().toLowerCase();
    shown = q ? rows.filter(function(r){ return r.key.indexOf(q) >= 0 || r.dial.indexOf(q.replace(/^\+/,'')) === 0; }) : rows.slice();
    list.innerHTML = '';
    if(!shown.length){
      var li = document.createElement('li'); li.className = 'oc-empty'; li.textContent = T.empty; list.appendChild(li); return;
    }
    shown.forEach(function(r,i){
      var li = document.createElement('li');
      li.className = 'oc-item'; li.setAttribute('role','option'); li.setAttribute('data-i', i);
      li.innerHTML = '<span class="oc-n">'+r.label+'</span><span class="oc-d" dir="ltr">'+r.dial+'</span>';
      list.appendChild(li);
    });
  }
  function open(q){
    render(typeof q === 'string' ? q : (input.value === (current ? current.label : '') ? '' : input.value));
    list.hidden = false; input.setAttribute('aria-expanded','true');
  }
  function close(){ list.hidden = true; input.setAttribute('aria-expanded','false'); active = -1; }

  function setPhoneLen(){
    if(!current) return;
    var l = LEN[current.iso];
    phone.setAttribute('maxlength','15');
    phone.placeholder = l ? new Array(l[1]+1).join('0') : '';
  }
  function times(){
    if(!current || !current.tz) return;
    var now = new Date();                                   /* لحظة واحدة للبادجين */
    var mine = clock(current.tz, now), egypt = clock('Africa/Cairo', now);
    if(yoursEl) yoursEl.textContent = mine;
    if(oursEl) oursEl.textContent = egypt;
    var a = offMin(current.tz, now), b = offMin('Africa/Cairo', now);
    if(replyEl && a != null && b != null){
      var diff = a - b;
      if(Math.abs(diff) >= 240){
        replyEl.textContent = T.reply.replace('{a}', hhmm(600 + diff)).replace('{b}', hhmm(1200 + diff));
        replyEl.hidden = false;
      } else { replyEl.hidden = true; }
    }
    if(timeWrap) timeWrap.hidden = false;
  }

  function pick(r){
    current = r;
    input.value = r.label;
    close();
    dialEl.textContent = r.dial;
    dialEl.hidden = false;
    if(cs){
      var found = false;
      for(var i=0;i<cs.options.length;i++){ if(cs.options[i].value === r.ar){ cs.selectedIndex = i; found = true; break; } }
      if(!found){ var o = document.createElement('option'); o.value = r.ar; o.textContent = r.label; cs.appendChild(o); cs.value = r.ar; }
      cs.dispatchEvent(new Event('change', {bubbles:true}));
    }
    phone.value = phone.value.replace(/\D+/g,'');
    phone.classList.remove('bad');
    if(errEl){ errEl.hidden = true; errEl.textContent = ''; }
    window.ocPicked = true;
    var eg=document.getElementById('egTime'); if(eg){ eg.hidden = true; }
    setPhoneLen(); times();
  }

  input.addEventListener('focus', function(){ input.select && input.select(); open(); });
  input.addEventListener('input', function(){
    current = null; window.ocPicked = false; dialEl.textContent = '+'; dialEl.hidden = true; active = -1;
    input.classList.remove('bad');
    if(errEl){ errEl.hidden = true; errEl.textContent = ''; }
    open(input.value);
  });
  input.addEventListener('keydown', function(e){
    if(e.key === 'ArrowDown' || e.key === 'ArrowUp'){
      e.preventDefault(); if(list.hidden) open();
      if(!shown.length) return;
      active = (active + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length;
      [].forEach.call(list.children, function(li,i){ li.classList.toggle('on', i === active); });
    } else if(e.key === 'Enter'){
      if(!list.hidden && active >= 0){ e.preventDefault(); pick(shown[active]); }
      else if(!list.hidden && shown.length === 1){ e.preventDefault(); pick(shown[0]); }
    } else if(e.key === 'Escape'){ close(); }
  });
  list.addEventListener('mousedown', function(e){ e.preventDefault(); });
  list.addEventListener('click', function(e){
    var li = e.target.closest('.oc-item'); if(!li) return;
    var r = shown[+li.getAttribute('data-i')]; if(r) pick(r);
  });
  document.addEventListener('click', function(e){ if(!box.contains(e.target) && e.target !== input) close(); });

  phone.addEventListener('input', function(){
    var clean = phone.value.replace(/[^\d]/g,'');
    if(clean !== phone.value) phone.value = clean;
    phone.classList.remove('bad'); if(errEl){ errEl.hidden = true; errEl.textContent = ''; }
  });

  form.addEventListener('submit', function(ev){
    var digits = phone.value.replace(/\D+/g,'');
    if(!current){
      ev.preventDefault(); ev.stopImmediatePropagation();
      input.classList.add('bad'); input.focus();
      if(errEl){ errEl.hidden = false; errEl.textContent = T.need; }
      return;
    }
    var l = LEN[current.iso] || [6,14];
    var ok = digits.length >= l[0] && digits.length <= l[1];
    if(!ok){
      ev.preventDefault(); ev.stopImmediatePropagation();
      phone.classList.add('bad'); phone.focus();
      if(errEl){
        errEl.hidden = false;
        errEl.textContent = (l[0] === l[1]) ? T.len.replace('{n}', l[0]) : T.range.replace('{a}', l[0]).replace('{b}', l[1]);
      }
      return;
    }
    phone.value = current.dial + ' ' + digits;
    setTimeout(function(){ phone.value = digits; }, 1200);
  }, true);

  setInterval(function(){ if(current && !timeWrap.hidden) times(); }, 60000);
})();
