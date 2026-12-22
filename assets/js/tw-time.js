/* سطر الموعد في رسالة واتساب: بيحوّل وقت العميل لتوقيت مصر مع مراعاة التوقيت الصيفي */
(function(){
  var EG = 'Africa/Cairo';
  var LOC = {ar:'ar-EG', en:'en-GB', ru:'ru-RU'};
  var L = {
    ar: {eg:'بتوقيت مصر', self:'بتوقيتك', unknown:'(توقيتك مش محدد)',
         full:function(t,n){ return t + ' بتوقيت ' + n; },
         lab:function(n){ return 'بتوقيت ' + n; }},
    en: {eg:'Egypt time', self:'your time', unknown:'(time zone not specified)',
         full:function(t,n){ return t + ' ' + n + ' time'; },
         lab:function(n){ return n + ' time'; }},
    ru: {eg:'по времени Египта', self:'ваше время', unknown:'(часовой пояс не указан)',
         full:function(t,n){ return 'у клиента ' + t + ', ' + n; },
         lab:function(n){ return 'у клиента, ' + n; }}
  };
  function clean(s){ return String(s).replace(/[\u200e\u200f]/g, ''); }
  function offMin(tz, d){
    try{
      var p = new Intl.DateTimeFormat('en-US', {timeZone:tz, hour12:false, year:'numeric', month:'2-digit',
        day:'2-digit', hour:'2-digit', minute:'2-digit', second:'2-digit'})
        .formatToParts(d).reduce(function(a,x){ a[x.type]=x.value; return a; }, {});
      var asUTC = Date.UTC(+p.year, +p.month-1, +p.day, (+p.hour)%24, +p.minute, +p.second);
      return Math.round((asUTC - Math.floor(d.getTime()/1000)*1000)/60000);
    }catch(e){ return 0; }
  }
  function wallToUtc(dateStr, timeStr, tz){
    var dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr || '');
    var tm = /^(\d{1,2}):(\d{2})/.exec(timeStr || '');
    if(!dm || !tm) return null;
    var guess = Date.UTC(+dm[1], +dm[2]-1, +dm[3], +tm[1], +tm[2]);
    var o1 = offMin(tz, new Date(guess));
    var t = guess - o1*60000;
    var o2 = offMin(tz, new Date(t));
    if(o2 !== o1) t = guess - o2*60000;
    return t;
  }
  function time(tz, ms, lang){
    return clean(new Intl.DateTimeFormat(LOC[lang]||LOC.ar, {hour:'numeric', minute:'2-digit',
      hour12:(lang!=='ru'), timeZone:tz}).format(new Date(ms)));
  }
  function date(tz, ms, lang){
    return clean(new Intl.DateTimeFormat(LOC[lang]||LOC.ar, {day:'2-digit', month:'2-digit',
      year:'numeric', timeZone:tz}).format(new Date(ms)));
  }
  function dateOnly(dateStr, lang){
    var ms = wallToUtc(dateStr, '12:00', EG);
    if(ms === null) return dateStr;
    return date(EG, ms, lang);
  }

  function wallTime(dateStr, timeStr, lang){
    var dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr || '');
    var tm = /^(\d{1,2}):(\d{2})/.exec(timeStr || '');
    if(!tm) return timeStr || '';
    return time('UTC', Date.UTC(dm ? +dm[1] : 2000, dm ? +dm[2]-1 : 0, dm ? +dm[3] : 1, +tm[1], +tm[2]), lang);
  }
  function wallDate(dateStr, lang){
    var dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr || '');
    if(!dm) return dateStr || '';
    return date('UTC', Date.UTC(+dm[1], +dm[2]-1, +dm[3], 12, 0), lang);
  }
  function line(dateStr, timeStr, clientTz, clientName, lang, label){
    lang = L[lang] ? lang : 'ar';
    var d = (dateStr||'').trim(), t = (timeStr||'').trim();
    if(!d && !t) return '';
    if(d && !t) return label + ': ' + dateOnly(d, lang);
    if(!d){
      var tm2 = /^(\d{1,2}):(\d{2})/.exec(t);
      var shown = tm2 ? time('UTC', Date.UTC(2000,0,1,+tm2[1],+tm2[2]), lang) : t;
      return label + ': ' + shown + ' ' + (clientTz && clientTz !== EG && clientName ? L[lang].lab(clientName) : L[lang].eg);
    }
    if(!clientTz || clientTz === EG || !clientName){
      var msEg = wallToUtc(d, t, EG);
      if(msEg === null) return label + ': ' + d + ' ' + t;
      return label + ': ' + date(EG, msEg, lang) + ' ' + time(EG, msEg, lang);
    }
    var ms = wallToUtc(d, t, clientTz);
    if(ms === null) return label + ': ' + d + ' ' + t + ' ' + L[lang].lab(clientName);
    var egD = date(EG, ms, lang), egT = time(EG, ms, lang);
    var clD = date(clientTz, ms, lang), clT = time(clientTz, ms, lang);
    var head = label + ': ' + egD + ' ' + egT + ' ' + L[lang].eg;
    var tail = (clD === egD) ? clT : (clD + ' ' + clT);
    return head + ' (' + L[lang].full(tail, clientName) + ')';
  }

  /* نفس السطر لكن بفرق ساعات معروف (زي حقل «توقيتك» في صفحة الأونلاين) */
  function lineOffset(dateStr, timeStr, offsetMin, clientName, lang, label){
    lang = L[lang] ? lang : 'ar';
    var d = (dateStr||'').trim(), t = (timeStr||'').trim();
    if(!d && !t) return '';
    var wD = wallDate(d, lang), wT = wallTime(d, t, lang);
    if(d && !t) return label + ': ' + wD;
    if(!d) return label + ': ' + wT + ' ' + (offsetMin ? (clientName ? L[lang].lab(clientName) : L[lang].self) : L[lang].eg);
    if(offsetMin === null || offsetMin === undefined || isNaN(offsetMin)){
      return label + ': ' + wD + ' ' + wT + ' ' + L[lang].unknown;
    }
    if(!offsetMin) return label + ': ' + wD + ' ' + wT;
    var msEgWall = wallToUtc(d, t, EG);
    if(msEgWall === null) return label + ': ' + wD + ' ' + wT;
    var ms = msEgWall - offsetMin*60000;
    var egD = date(EG, ms, lang), egT = time(EG, ms, lang);
    var head = label + ': ' + egD + ' ' + egT + ' ' + L[lang].eg;
    var tail = (egD === wD) ? wT : (wD + ' ' + wT);
    var inner = clientName ? L[lang].full(tail, clientName) : (tail + ' ' + L[lang].self);
    return head + ' (' + inner + ')';
  }

  window.TWTime = {line: line, lineOffset: lineOffset};
})();
