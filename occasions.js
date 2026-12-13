/* ============================================================================
   مناسبات الموقع — البيانات والمنطق في ملف واحد.
   عدّل من المصفوفة اللي تحت بس.

   كل مناسبة:
     id     معرف ثابت (بيتخزن في localStorage عشان الإغلاق ميتكررش)
     type   official | religious | professional | seasonal
     from/to  تاريخ البداية والنهاية بصيغة YYYY-MM-DD (يوم واحد: نفس التاريخ)
     icon   إيموجي
     color  لون اختياري للشريط
     doodle هل ليها أيقونة تفاعلية في الهيرو
     hijri  true = نطاق مرن يوم قبل ويوم بعد (التواريخ الهجرية تقديرية)
     text   {ar:{title,msg}, en:{...}, ru:{...}} — msg اختياري

   التواريخ الهجرية تقديرية (حساب فلكي). راجع دار الإفتاء قبل كل مناسبة.
   ============================================================================ */
window.TAWASOL_OCCASIONS = {
  hijriPadDays: 1,
  winter: { from: '12-01', to: '02-28' },
  items: [
    /* ---------- رسمي مصري ---------- */
    { id: 'new-year', type: 'official', from: '2027-01-01', to: '2027-01-01', icon: '🎉', doodle: true,
      text: { ar: { title: 'رأس السنة الميلادية', msg: 'كل سنة وأنت بخير.' },
              en: { title: 'New Year', msg: 'Happy New Year.' },
              ru: { title: 'Новый год', msg: 'С Новым годом!' } } },

    { id: 'coptic-christmas', type: 'official', from: '2027-01-07', to: '2027-01-07', icon: '🕊️',
      text: { ar: { title: 'عيد الميلاد القبطي', msg: 'عيد ميلاد مجيد.' },
              en: { title: 'Coptic Christmas', msg: 'Merry Christmas.' },
              ru: { title: 'Коптское Рождество', msg: 'С Рождеством!' } } },

    { id: 'police-day', type: 'official', from: '2027-01-25', to: '2027-01-25', icon: '🇪🇬', doodle: true,
      text: { ar: { title: 'عيد الشرطة وثورة 25 يناير', msg: 'كل سنة ومصر بخير.' },
              en: { title: 'Police Day and January 25', msg: 'Wishing Egypt well.' },
              ru: { title: 'День полиции и революции 25 января', msg: 'Мира и благополучия Египту.' } } },

    { id: 'mothers-day', type: 'official', from: '2027-03-21', to: '2027-03-21', icon: '🌷', doodle: true,
      text: { ar: { title: 'عيد الأم', msg: 'كل سنة وكل أم بخير.' },
              en: { title: "Mother's Day", msg: 'Happy Mother\u2019s Day.' },
              ru: { title: 'День матери', msg: 'С Днём матери!' } } },

    { id: 'sinai-liberation', type: 'official', from: '2027-04-25', to: '2027-04-25', icon: '🇪🇬',
      text: { ar: { title: 'عيد تحرير سيناء' }, en: { title: 'Sinai Liberation Day' }, ru: { title: 'День освобождения Синая' } } },

    { id: 'labour-day', type: 'official', from: '2027-05-01', to: '2027-05-01', icon: '🛠️',
      text: { ar: { title: 'عيد العمال' }, en: { title: 'Labour Day' }, ru: { title: 'День труда' } } },

    { id: 'coptic-good-friday', type: 'official', from: '2027-04-30', to: '2027-04-30', icon: '🕯️',
      text: { ar: { title: 'الجمعة العظيمة القبطية' }, en: { title: 'Coptic Good Friday' }, ru: { title: 'Страстная пятница (коптская)' } } },

    { id: 'coptic-easter', type: 'official', from: '2027-05-02', to: '2027-05-02', icon: '🕊️', doodle: true,
      text: { ar: { title: 'عيد القيامة القبطي', msg: 'عيد قيامة مجيد.' },
              en: { title: 'Coptic Easter', msg: 'Happy Easter.' },
              ru: { title: 'Коптская Пасха', msg: 'С Пасхой!' } } },

    { id: 'sham-elneseem', type: 'official', from: '2027-05-03', to: '2027-05-03', icon: '🌿', doodle: true,
      text: { ar: { title: 'شم النسيم', msg: 'يوم سعيد مع الأهل.' },
              en: { title: 'Sham El-Nessim', msg: 'Have a lovely spring day.' },
              ru: { title: 'Шам эль-Несим', msg: 'Хорошего весеннего дня!' } } },

    { id: 'june-30', type: 'official', from: '2027-06-30', to: '2027-06-30', icon: '🇪🇬',
      text: { ar: { title: 'ثورة 30 يونيو' }, en: { title: 'June 30 Revolution' }, ru: { title: 'Революция 30 июня' } } },

    { id: 'july-23', type: 'official', from: '2027-07-23', to: '2027-07-23', icon: '🇪🇬',
      text: { ar: { title: 'ثورة 23 يوليو' }, en: { title: 'July 23 Revolution' }, ru: { title: 'Революция 23 июля' } } },

    { id: 'school-start', type: 'official', from: '2027-09-21', to: '2027-09-21', icon: '🎒',
      text: { ar: { title: 'بداية العام الدراسي', msg: 'عام دراسي موفق للجميع.' },
              en: { title: 'First day of school', msg: 'A good school year to everyone.' },
              ru: { title: 'Начало учебного года', msg: 'Удачного учебного года!' } } },

    { id: 'armed-forces', type: 'official', from: '2027-10-06', to: '2027-10-06', icon: '🇪🇬',
      text: { ar: { title: 'عيد القوات المسلحة' }, en: { title: 'Armed Forces Day' }, ru: { title: 'День Вооружённых сил' } } },

    /* ---------- ديني إسلامي (تقديري) ---------- */
    { id: 'ramadan', priority: 4, type: 'religious', from: '2027-02-08', to: '2027-02-10', icon: '🌙', doodle: true, hijri: true,
      bannerStart: ['2027-02-08', '2027-02-28'], bannerEnd: ['2027-02-10', '2027-03-09'],
      themeStart: '2027-02-08', themeEnd: '2027-03-09',
      text: { ar: { title: 'رمضان كريم', msg: 'كل عام وأنتم بخير.' },
              en: { title: 'Ramadan Kareem', msg: 'Wishing you a blessed month.' },
              ru: { title: 'Рамадан Карим', msg: 'Благословенного месяца!' } } },

    { id: 'eid-fitr', priority: 10, type: 'religious', from: '2027-03-10', to: '2027-03-12', icon: '🎈', doodle: true, hijri: true,
      text: { ar: { title: 'عيد الفطر المبارك', msg: 'عيد سعيد وكل عام وأنتم بخير.' },
              en: { title: 'Eid al-Fitr', msg: 'Eid Mubarak.' },
              ru: { title: 'Ид аль-Фитр', msg: 'Ид Мубарак!' } } },

    { id: 'arafah', priority: 5, type: 'religious', from: '2027-05-15', to: '2027-05-15', icon: '🕋', hijri: true,
      text: { ar: { title: 'يوم عرفة', msg: 'تقبّل الله من الحجاج.' },
              en: { title: 'Day of Arafah' }, ru: { title: 'День Арафа' } } },

    { id: 'eid-adha', priority: 10, type: 'religious', from: '2027-05-16', to: '2027-05-19', icon: '🐑', doodle: true, hijri: true,
      text: { ar: { title: 'عيد الأضحى المبارك', msg: 'عيد مبارك وكل عام وأنتم بخير.' },
              en: { title: 'Eid al-Adha', msg: 'Eid Mubarak.' },
              ru: { title: 'Ид аль-Адха', msg: 'Ид Мубарак!' } } },

    { id: 'hijri-new-year', type: 'religious', from: '2027-06-07', to: '2027-06-07', icon: '🌙', hijri: true,
      text: { ar: { title: 'رأس السنة الهجرية 1449' }, en: { title: 'Hijri New Year 1449' }, ru: { title: 'Новый 1449 год по хиджре' } } },

    { id: 'ashura', type: 'religious', from: '2027-06-16', to: '2027-06-16', icon: '🌙', hijri: true,
      text: { ar: { title: 'يوم عاشوراء' }, en: { title: 'Ashura' }, ru: { title: 'Ашура' } } },

    { id: 'mawlid', type: 'religious', from: '2027-08-15', to: '2027-08-15', icon: '🌙', doodle: true, hijri: true,
      text: { ar: { title: 'المولد النبوي الشريف', msg: 'كل عام وأنتم بخير.' },
              en: { title: "Prophet's Birthday", msg: 'Wishing you well.' },
              ru: { title: 'День рождения Пророка', msg: 'Всего доброго вам.' } } },

    /* ---------- مهني / توعية ---------- */
    { id: 'hearing-day', type: 'professional', from: '2027-03-03', to: '2027-03-03', icon: '👂', doodle: true,
      text: { ar: { title: 'اليوم العالمي للسمع', msg: 'سمع طفلك بيستاهل فحص. التقييم أول خطوة.' },
              en: { title: 'World Hearing Day', msg: "Your child's hearing deserves a check." },
              ru: { title: 'Всемирный день слуха', msg: 'Слух ребёнка стоит проверить.' } } },

    { id: 'down-syndrome-day', type: 'professional', from: '2027-03-21', to: '2027-03-21', icon: '💙',
      text: { ar: { title: 'اليوم العالمي لمتلازمة داون' }, en: { title: 'World Down Syndrome Day' }, ru: { title: 'Всемирный день людей с синдромом Дауна' } } },

    { id: 'autism-day', priority: 8, type: 'professional', from: '2027-04-02', to: '2027-04-02', icon: '💙', doodle: true,
      text: { ar: { title: 'اليوم العالمي للتوحد', msg: 'التشخيص المبكر بيفرق.' },
              en: { title: 'World Autism Awareness Day', msg: 'Early assessment makes a difference.' },
              ru: { title: 'Всемирный день информирования об аутизме', msg: 'Раннее обследование меняет многое.' } } },

    { id: 'autism-month', type: 'professional', from: '2027-04-01', to: '2027-04-03', icon: '💙',
      themeStart: '2027-04-01', themeEnd: '2027-04-30',
      text: { ar: { title: 'أبريل شهر التوعية بالتوحد' }, en: { title: 'April: Autism Awareness Month' }, ru: { title: 'Апрель — месяц осведомлённости об аутизме' } } },

    { id: 'voice-day', type: 'professional', from: '2027-04-16', to: '2027-04-16', icon: '🎤',
      text: { ar: { title: 'اليوم العالمي للصوت' }, en: { title: 'World Voice Day' }, ru: { title: 'Всемирный день голоса' } } },

    { id: 'dld-day', type: 'professional', from: '2027-10-15', to: '2027-10-15', icon: '💬',
      text: { ar: { title: 'يوم التوعية باضطراب اللغة النمائي' }, en: { title: 'DLD Awareness Day' }, ru: { title: 'День осведомлённости о нарушении развития языка (DLD)' } } },

    { id: 'stuttering-day', type: 'professional', from: '2027-10-22', to: '2027-10-22', icon: '💬', doodle: true,
      text: { ar: { title: 'اليوم العالمي للتأتأة', msg: 'التأتأة ليها حل، والتدخل المبكر بيساعد.' },
              en: { title: 'International Stuttering Awareness Day', msg: 'Stuttering has a path forward.' },
              ru: { title: 'Международный день осведомлённости о заикании', msg: 'Заикание можно корректировать.' } } }
  ],
  defaults: {
    official:     { ar: { msg: 'كل سنة ومصر بخير.' }, en: { msg: 'Wishing Egypt well.' }, ru: { msg: 'Мира и благополучия Египту.' } },
    religious:    { ar: { msg: 'كل عام وأنتم بخير.' }, en: { msg: 'Wishing you well.' }, ru: { msg: 'Всего доброго вам.' } },
    professional: { ar: { msg: 'لو عندك سؤال، التقييم هو أول خطوة.' }, en: { msg: 'If you have a question, an assessment is the first step.' }, ru: { msg: 'Если есть вопрос — обследование первый шаг.' } }
  }
};

/* ============================================================================
   المنطق — مش محتاج تعدّل فيه.
   ============================================================================ */
(function () {
  var D = window.TAWASOL_OCCASIONS;
  if (!D || !D.items) return;

  var lang = (document.documentElement.lang || 'ar').slice(0, 2);
  if (lang !== 'en' && lang !== 'ru') lang = 'ar';

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function shift(dateStr, days) {
    var p = dateStr.split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    d.setDate(d.getDate() + days);
    return ymd(d);
  }
  /* نوافذ الشريط: bannerStart/bannerEnd (مصفوفة أو نص)، وإلا from/to */
  function bannerRanges(it, noPad) {
    var rs = [];
    if (it.bannerStart) {
      var a = [].concat(it.bannerStart), b = [].concat(it.bannerEnd || it.bannerStart);
      for (var i = 0; i < a.length; i++) rs.push([a[i], b[i] || a[i]]);
    } else {
      rs.push([it.from, it.to || it.from]);
    }
    if (it.hijri && D.hijriPadDays && !noPad) {
      rs = rs.map(function (r) { return [shift(r[0], -D.hijriPadDays), shift(r[1], D.hijriPadDays)]; });
    }
    return rs;
  }
  /* نافذة اللمسة البصرية: themeStart/themeEnd */
  function themeRange(it) {
    if (!it.themeStart) return null;
    var a = it.themeStart, b = it.themeEnd || it.themeStart;
    if (it.hijri && D.hijriPadDays) { a = shift(a, -D.hijriPadDays); b = shift(b, D.hijriPadDays); }
    return [a, b];
  }
  function inRanges(rs, t) {
    for (var i = 0; i < rs.length; i++) if (t >= rs[i][0] && t <= rs[i][1]) return true;
    return false;
  }
  function active(items, today) {
    var out = [];
    for (var i = 0; i < items.length; i++) if (inRanges(bannerRanges(items[i]), today)) out.push(items[i]);
    return out;
  }
  /* لو أكتر من مناسبة في نفس اليوم: الأولوية، وبعدين الأقصر نطاقًا (الأدق) */
  function pick(list, today) {
    if (!list.length) return null;
    var best = null, bE = -1, bP = -1, bL = 1e9;
    for (var i = 0; i < list.length; i++) {
      var it = list[i], rs = bannerRanges(it), len = 0;
      for (var j = 0; j < rs.length; j++) {
        var a = new Date(rs[j][0]), b = new Date(rs[j][1]);
        len += Math.round((b - a) / 86400000) + 1;
      }
      var ex = inRanges(bannerRanges(it, true), today) ? 1 : 0;
      var pr = it.priority || 0;
      if (ex > bE || (ex === bE && (pr > bP || (pr === bP && len < bL)))) { best = it; bE = ex; bP = pr; bL = len; }
    }
    return best;
  }
  function themed(items, today) {
    var out = [];
    for (var i = 0; i < items.length; i++) {
      var r = themeRange(items[i]);
      if (r && today >= r[0] && today <= r[1]) out.push(items[i]);
    }
    return out;
  }
  function txt(it) {
    var t = (it.text && it.text[lang]) || (it.text && it.text.ar) || {};
    var def = (D.defaults[it.type] && D.defaults[it.type][lang]) || {};
    return { title: t.title || it.id, msg: t.msg || def.msg || '' };
  }
  function inWinter(today) {
    var md = today.slice(5);
    return md >= D.winter.from || md <= D.winter.to;
  }

  /* ---- اللمسة الموسمية: مناسبات طويلة ليها theme، والشتاء كخلفية ---- */
  function applySeasonFor(list, today) {
    var b = document.body;
    if (!b) return;
    var cl = b.classList, i;
    for (i = cl.length - 1; i >= 0; i--) {
      var c = cl[i];
      if (c.indexOf('season-') === 0) cl.remove(c);
    }
    var th = themed(D.items, today);
    for (i = 0; i < th.length; i++) cl.add('season-' + th[i].id);
    if (!th.length && (today.slice(5) >= D.winter.from || today.slice(5) <= D.winter.to)) cl.add('season-winter');
  }

  /* ---- الشريط ---- */
  var bar = null;
  function removeBar() { if (bar && bar.parentNode) bar.parentNode.removeChild(bar); bar = null; }
  function renderBar(list, today) {
    removeBar();
    var it = pick(list, today);
    if (!it) return;
    var key = 'taw:occ:' + it.id + ':' + today.slice(0, 4);
    try { if (localStorage.getItem(key)) return; } catch (e) {}
    var t = txt(it);
    bar = document.createElement('div');
    bar.className = 'occ-bar';
    if (it.color) bar.style.setProperty('--occ-color', it.color);
    bar.setAttribute('role', 'status');
    var inner = document.createElement('div');
    inner.className = 'occ-inner';
    var ico = document.createElement('span'); ico.className = 'occ-ico'; ico.setAttribute('aria-hidden', 'true'); ico.textContent = it.icon || '•';
    var tx = document.createElement('p'); tx.className = 'occ-txt';
    var strong = document.createElement('strong'); strong.textContent = t.title;
    tx.appendChild(strong);
    if (t.msg) { var sp = document.createElement('span'); sp.textContent = ' ' + t.msg; tx.appendChild(sp); }
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'occ-close'; btn.setAttribute('aria-label', lang === 'ar' ? 'إغلاق' : (lang === 'ru' ? 'Закрыть' : 'Close'));
    btn.innerHTML = '&#215;';
    btn.addEventListener('click', function () {
      try { localStorage.setItem(key, '1'); } catch (e) {}
      removeBar();
    });
    inner.appendChild(ico); inner.appendChild(tx); inner.appendChild(btn);
    bar.appendChild(inner);
    document.body.insertBefore(bar, document.body.firstChild);
  }

  /* ---- الدودل التفاعلي ---- */
  var doodle = null, pop = null, canvas = null, doodleWrap = null, scrim = null;
  function removeDoodle() {
    if (scrim && scrim.parentNode) scrim.parentNode.removeChild(scrim);
    if (pop && pop.parentNode) pop.parentNode.removeChild(pop);
    scrim = null;
    var n = doodleWrap || doodle;
    if (n && n.parentNode) n.parentNode.removeChild(n);
    doodle = null; pop = null; canvas = null; doodleWrap = null;
  }
  function confetti(cv) {
    if (!cv || !cv.getContext) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var ctx = cv.getContext('2d');
    var w = cv.width = cv.offsetWidth * 2, h = cv.height = cv.offsetHeight * 2;
    var colors = ['#C9A227', '#1E3C78', '#7FA8D9', '#E8D48B', '#F3F7FF'];
    var ps = [];
    for (var i = 0; i < 48; i++) {
      ps.push({ x: w / 2 + (Math.random() - 0.5) * 80, y: h * 0.42, vx: (Math.random() - 0.5) * 5.4,
                vy: -3.4 - Math.random() * 4.6, r: 3 + Math.random() * 4.5,
                c: colors[(Math.random() * colors.length) | 0], a: 1 });
    }
    var start = null;
    function frame(ts) {
      if (start === null) start = ts;
      var el = ts - start;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < ps.length; i++) {
        var p = ps[i];
        p.vy += 0.14; p.x += p.vx; p.y += p.vy; p.a = Math.max(0, 1 - el / 1800);
        ctx.globalAlpha = p.a; ctx.fillStyle = p.c;
        ctx.fillRect(p.x, p.y, p.r, p.r * 1.7);
      }
      if (el < 1800) requestAnimationFrame(frame); else ctx.clearRect(0, 0, w, h);
    }
    requestAnimationFrame(frame);
  }
  function closePop() {
    if (!pop) return;
    pop.classList.remove('is-open');
    if (scrim) scrim.classList.remove('is-open');
    if (doodle) { doodle.setAttribute('aria-expanded', 'false'); doodle.classList.remove('is-behind-sheet'); }
    if (window.twLayer) window.twLayer.drop(closePop);
  }
  function renderDoodle(list) {
    removeDoodle();
    var cand = [];
    for (var i = 0; i < list.length; i++) if (list[i].doodle) cand.push(list[i]);
    var it = pick(cand);
    if (!it) return;
    var hero = document.querySelector('.hero');
    if (!hero) return;
    var chips = hero.querySelector('.chips');
    var t = txt(it);
    doodle = document.createElement('button');
    doodle.type = 'button';
    doodle.className = 'occ-doodle';
    doodle.setAttribute('aria-expanded', 'false');
    doodle.setAttribute('aria-label', t.title);
    doodle.innerHTML = '<span aria-hidden="true">' + (it.icon || '✨') + '</span>';
    pop = document.createElement('div');
    pop.className = 'occ-pop';
    pop.setAttribute('role', 'dialog');
    var h = document.createElement('p'); h.className = 'occ-pop-title'; h.textContent = t.title;
    var m = document.createElement('p'); m.className = 'occ-pop-msg'; m.textContent = t.msg || '';
    var cl = document.createElement('button');
    cl.type = 'button'; cl.className = 'occ-pop-close';
    cl.setAttribute('aria-label', lang === 'ar' ? 'إغلاق' : (lang === 'ru' ? 'Закрыть' : 'Close'));
    cl.innerHTML = '&#215;';
    canvas = document.createElement('canvas');
    canvas.className = 'occ-confetti';
    pop.appendChild(canvas); pop.appendChild(h); pop.appendChild(m); pop.appendChild(cl);
    scrim = document.createElement('div');
    scrim.className = 'occ-scrim';
    scrim.addEventListener('click', closePop);
    doodle.addEventListener('click', function () {
      var open = pop.classList.toggle('is-open');
      if (scrim) scrim.classList.toggle('is-open', open);
      doodle.classList.toggle('is-behind-sheet', open);
      doodle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { confetti(canvas); if (window.twLayer) window.twLayer.push(closePop); }
      else if (window.twLayer) window.twLayer.drop(closePop);
    });
    cl.addEventListener('click', closePop);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePop(); });
    document.addEventListener('click', function (e) {
      if (pop && pop.classList.contains('is-open') && !pop.contains(e.target) && e.target !== doodle && !doodle.contains(e.target)) closePop();
    });
    if (chips) {
      doodleWrap = document.createElement('li');
      doodleWrap.className = 'occ-chip';
      doodleWrap.appendChild(doodle);
      chips.appendChild(doodleWrap);
    } else {
      doodle.className += ' occ-doodle--float';
      hero.appendChild(doodle);
    }
    document.body.appendChild(scrim);
    document.body.appendChild(pop);
  }

  function apply(dateStr) {
    var today = dateStr || ymd(new Date());
    var list = active(D.items, today);
    renderBar(list, today);
    renderDoodle(list);
    applySeasonFor(list, today);
  }

  window.tawasolOccasions = { data: D, today: ymd(new Date()), apply: apply };

  /* الشريط بيرسم فورًا (قبل أول رسم للصفحة) عشان مفيش قفزة في التصميم،
     والدودل بعد ما الهيرو يتقري. */
  var qp = (location.search.match(/[?&]occ=(\d{4}-\d{2}-\d{2})/) || [])[1];
  var first = qp || ymd(new Date());
  var firstList = active(D.items, first);
  if (document.body) renderBar(firstList, first);
  function later() {
    var l = active(D.items, first);
    renderDoodle(l);
    applySeasonFor(l, first);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', later);
  else later();
})();
