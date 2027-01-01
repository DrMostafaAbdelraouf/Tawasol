/* ============================================================================
   مناسبات الموقع — البيانات والمنطق في ملف واحد.
   عدّل من المصفوفة اللي تحت بس.

   كل مناسبة:
     id     معرف ثابت (بيتخزن في localStorage عشان الإغلاق ميتكررش)
     type   official | religious | professional | seasonal
     from/to  MM-DD لو المناسبة ثابتة كل سنة (بتتكرر لوحدها من غير تدخل)،
              أو YYYY-MM-DD لو تاريخها بيتحرك (هجري/فصحى) وبيتحدّث سنويًا
     rule   'easter' = عيد القيامة القبطي بيتحسب لوحده، وoffset أيام قبله أو بعده
     hijriMd [شهر, يوم] هجري — للتحويل الحسابي الاحتياطي
     days   عدد أيام المناسبة (الافتراضي يوم واحد)
     icon   إيموجي
     color  لون اختياري للشريط
     doodle هل ليها أيقونة تفاعلية في الهيرو
     hijri  true = المناسبة هجرية: تاريخها من جدول hijriDates تحت (تقديري)
     text   {ar:{title,msg}, en:{...}, ru:{...}} — msg اختياري

   التواريخ الهجرية تقديرية (حساب فلكي). راجع دار الإفتاء قبل كل مناسبة.
   ============================================================================ */
window.TAWASOL_OCCASIONS = {
  /* كل مناسبة بتتعيّد ٣ أيام: الشريط بيظهر يوم قبل ويوم بعد (على كل المناسبات) */
  padDays: 1,
  /* الكارت المقفول بيرجع تاني بعد كام يوم على نفس الجهاز (مش بيتخفي للأبد) */
  dismissDays: 1,

  /* ===== التواريخ الهجرية — تقديرية =====
     الأرقام دي من تقويم أم القرى المنشور، واللي بتعتمده السعودية رسميًا.
     في مصر ممكن تكون يوم قبل أو بعد حسب إعلان دار الإفتاء ورؤية الهلال.
     الشريط بيظهر يوم قبل ويوم بعد، فالفرق بيستوعبه العرض.
     ⚠️ راجع الجدول سنويًا وضيف السنين الجديدة (٢٠٣١ وطالع).
     أي سنة مش موجودة هنا بيتحسب لها تاريخ تقديري تلقائي (تحويل حسابي ±يوم/يومين). */
  hijriDates: {
    2027: { ramadan: '2027-02-08', 'eid-fitr': '2027-03-10', arafah: '2027-05-15', 'eid-adha': '2027-05-16', 'hijri-new-year': '2027-06-07', ashura: '2027-06-16', mawlid: '2027-08-15' },
    2028: { ramadan: '2028-01-28', 'eid-fitr': '2028-02-27', arafah: '2028-05-04', 'eid-adha': '2028-05-05', 'hijri-new-year': '2028-05-25', ashura: '2028-06-03', mawlid: '2028-08-03' },
    2029: { ramadan: '2029-01-16', 'eid-fitr': '2029-02-15', arafah: '2029-04-23', 'eid-adha': '2029-04-24', 'hijri-new-year': '2029-05-15', ashura: '2029-05-24', mawlid: '2029-07-24' },
    2030: { ramadan: ['2030-01-06', '2030-12-26'], 'eid-fitr': '2030-02-05', arafah: '2030-04-12', 'eid-adha': '2030-04-13', 'hijri-new-year': '2030-05-04', ashura: '2030-05-13', mawlid: '2030-07-13' }
  },
  winter: { from: '12-01', to: '02-28' },
  /* ===== أولويات الشريط =====
     لو أكتر من مناسبة في نفس اليوم، الأعلى priority هو اللي يظهر.
     السلم: ١٠٠ عيد كبير (الفطر/الأضحى) ← ٩٠ رمضان وعرفة ← ٨٠ الأعياد الرسمية
     (رأس السنة الميلادية والهجرية، الميلاد القبطي، القيامة، الجمعة العظيمة، شم النسيم)
     ← ٦٠ مناسبة مهنية/توعوية ← ٠ مناسبة عامة (الأم، الشرطة، ثورات…).
     يعني المناسبة المهنية بتكسب يومها على المناسبة العامة، والعيد الكبير بيكسب
     على الاتنين. عدّل الرقم على المناسبة نفسها لو عايز ترتيب مختلف. */
  items: [
    /* ---------- رسمي مصري ---------- */
    { id: 'new-year', priority: 80, type: 'official', from: '01-01', to: '01-01', icon: '🎉', doodle: true,
      text: { ar: { title: 'رأس السنة الميلادية', msg: 'كل سنة وأنت بخير.' },
              en: { title: 'New Year', msg: 'Happy New Year.' },
              ru: { title: 'Новый год', msg: 'С Новым годом!' } } },

    { id: 'coptic-christmas', priority: 80, type: 'official', from: '01-07', to: '01-07', icon: '🕊️',
      text: { ar: { title: 'عيد الميلاد القبطي', msg: 'عيد ميلاد مجيد.' },
              en: { title: 'Coptic Christmas', msg: 'Merry Christmas.' },
              ru: { title: 'Коптское Рождество', msg: 'С Рождеством!' } } },

    { id: 'police-day', type: 'official', from: '01-25', to: '01-25', icon: '🇪🇬', doodle: true,
      text: { ar: { title: 'عيد الشرطة وثورة 25 يناير', msg: 'كل سنة ومصر بخير.' },
              en: { title: 'Police Day and January 25', msg: 'Wishing Egypt well.' },
              ru: { title: 'День полиции и революции 25 января', msg: 'Мира и благополучия Египту.' } } },

    { id: 'mothers-day', type: 'official', from: '03-21', to: '03-21', icon: '🌷', doodle: true,
      text: { ar: { title: 'عيد الأم', msg: 'كل سنة وكل أم بخير.' },
              en: { title: "Mother's Day", msg: 'Happy Mother\u2019s Day.' },
              ru: { title: 'День матери', msg: 'С Днём матери!' } } },

    { id: 'sinai-liberation', type: 'official', from: '04-25', to: '04-25', icon: '🇪🇬',
      text: { ar: { title: 'عيد تحرير سيناء' }, en: { title: 'Sinai Liberation Day' }, ru: { title: 'День освобождения Синая' } } },

    { id: 'labour-day', type: 'official', from: '05-01', to: '05-01', icon: '🛠️',
      text: { ar: { title: 'عيد العمال' }, en: { title: 'Labour Day' }, ru: { title: 'День труда' } } },

    { id: 'coptic-good-friday', priority: 80, type: 'official', rule: 'easter', offset: -2, icon: '🕯️',
      text: { ar: { title: 'الجمعة العظيمة القبطية' }, en: { title: 'Coptic Good Friday' }, ru: { title: 'Страстная пятница (коптская)' } } },

    { id: 'coptic-easter', priority: 80, type: 'official', rule: 'easter', icon: '🕊️', doodle: true,
      text: { ar: { title: 'عيد القيامة القبطي', msg: 'عيد قيامة مجيد.' },
              en: { title: 'Coptic Easter', msg: 'Happy Easter.' },
              ru: { title: 'Коптская Пасха', msg: 'С Пасхой!' } } },

    { id: 'sham-elneseem', priority: 80, type: 'official', rule: 'easter', offset: 1, icon: '🌿', doodle: true,
      text: { ar: { title: 'شم النسيم', msg: 'يوم سعيد مع الأهل.' },
              en: { title: 'Sham El-Nessim', msg: 'Have a lovely spring day.' },
              ru: { title: 'Шам эль-Несим', msg: 'Хорошего весеннего дня!' } } },

    { id: 'june-30', type: 'official', from: '06-30', to: '06-30', icon: '🇪🇬',
      text: { ar: { title: 'ثورة 30 يونيو' }, en: { title: 'June 30 Revolution' }, ru: { title: 'Революция 30 июня' } } },

    { id: 'july-23', type: 'official', from: '07-23', to: '07-23', icon: '🇪🇬',
      text: { ar: { title: 'ثورة 23 يوليو' }, en: { title: 'July 23 Revolution' }, ru: { title: 'Революция 23 июля' } } },

    { id: 'school-start', type: 'official', from: '09-21', to: '09-21', icon: '🎒',
      text: { ar: { title: 'بداية العام الدراسي', msg: 'عام دراسي موفق للجميع.' },
              en: { title: 'First day of school', msg: 'A good school year to everyone.' },
              ru: { title: 'Начало учебного года', msg: 'Удачного учебного года!' } } },

    { id: 'armed-forces', type: 'official', from: '10-06', to: '10-06', icon: '🇪🇬',
      text: { ar: { title: 'عيد القوات المسلحة' }, en: { title: 'Armed Forces Day' }, ru: { title: 'День Вооружённых сил' } } },

    /* ---------- ديني إسلامي (تقديري) ---------- */
    { id: 'ramadan', priority: 90, type: 'religious', icon: '🌙', doodle: true, hijri: true, hijriMd: [9, 1],
      bannerOffsets: [[0, 2], [20, 29]],
      themeOffsets: [0, 29],
      text: { ar: { title: 'رمضان كريم', msg: 'كل عام وأنتم بخير.' },
              en: { title: 'Ramadan Kareem', msg: 'Wishing you a blessed month.' },
              ru: { title: 'Рамадан Карим', msg: 'Благословенного месяца!' } } },

    { id: 'eid-fitr', priority: 100, type: 'religious', icon: '🎈', doodle: true, hijri: true, hijriMd: [10, 1], days: 3,
      text: { ar: { title: 'عيد الفطر المبارك', msg: 'عيد سعيد وكل عام وأنتم بخير.' },
              en: { title: 'Eid al-Fitr', msg: 'Eid Mubarak.' },
              ru: { title: 'Ид аль-Фитр', msg: 'Ид Мубарак!' } } },

    { id: 'arafah', priority: 90, type: 'religious', icon: '🕋', hijri: true, hijriMd: [12, 9],
      text: { ar: { title: 'يوم عرفة', msg: 'تقبّل الله من الحجاج.' },
              en: { title: 'Day of Arafah' }, ru: { title: 'День Арафа' } } },

    { id: 'eid-adha', priority: 100, type: 'religious', icon: '🐑', doodle: true, hijri: true, hijriMd: [12, 10], days: 4,
      text: { ar: { title: 'عيد الأضحى المبارك', msg: 'عيد مبارك وكل عام وأنتم بخير.' },
              en: { title: 'Eid al-Adha', msg: 'Eid Mubarak.' },
              ru: { title: 'Ид аль-Адха', msg: 'Ид Мубарак!' } } },

    { id: 'hijri-new-year', priority: 80, type: 'religious', icon: '🌙', hijri: true, hijriMd: [1, 1],
      text: { ar: { title: 'رأس السنة الهجرية' }, en: { title: 'Hijri New Year' }, ru: { title: 'Новый год по хиджре' } } },

    { id: 'ashura', type: 'religious', icon: '🌙', hijri: true, hijriMd: [1, 10],
      text: { ar: { title: 'يوم عاشوراء' }, en: { title: 'Ashura' }, ru: { title: 'Ашура' } } },

    { id: 'mawlid', type: 'religious', icon: '🌙', doodle: true, hijri: true, hijriMd: [3, 12],
      text: { ar: { title: 'المولد النبوي الشريف', msg: 'كل عام وأنتم بخير.' },
              en: { title: "Prophet's Birthday", msg: 'Wishing you well.' },
              ru: { title: 'День рождения Пророка', msg: 'Всего доброго вам.' } } },

    /* ---------- مهني / توعية ---------- */
    { id: 'hearing-day', priority: 60, type: 'professional', from: '03-03', to: '03-03', icon: '👂', doodle: true,
      text: { ar: { title: 'اليوم العالمي للسمع', msg: 'سمع طفلك بيستاهل فحص. التقييم أول خطوة.' },
              en: { title: 'World Hearing Day', msg: "Your child's hearing deserves a check." },
              ru: { title: 'Всемирный день слуха', msg: 'Слух ребёнка стоит проверить.' } } },

    { id: 'down-syndrome-day', priority: 60, type: 'professional', from: '03-21', to: '03-21', icon: '💙',
      text: { ar: { title: 'اليوم العالمي لمتلازمة داون' }, en: { title: 'World Down Syndrome Day' }, ru: { title: 'Всемирный день людей с синдромом Дауна' } } },

    { id: 'autism-day', priority: 60, type: 'professional', from: '04-02', to: '04-02', icon: '💙', doodle: true,
      text: { ar: { title: 'اليوم العالمي للتوحد', msg: 'التشخيص المبكر بيفرق.' },
              en: { title: 'World Autism Awareness Day', msg: 'Early assessment makes a difference.' },
              ru: { title: 'Всемирный день информирования об аутизме', msg: 'Раннее обследование меняет многое.' } } },

    { id: 'autism-month', priority: 60, type: 'professional', from: '04-01', to: '04-03', icon: '💙',
      themeStart: '04-01', themeEnd: '04-30',
      text: { ar: { title: 'أبريل شهر التوعية بالتوحد' }, en: { title: 'April: Autism Awareness Month' }, ru: { title: 'Апрель — месяц осведомлённости об аутизме' } } },

    { id: 'voice-day', priority: 60, type: 'professional', from: '04-16', to: '04-16', icon: '🎤',
      text: { ar: { title: 'اليوم العالمي للصوت' }, en: { title: 'World Voice Day' }, ru: { title: 'Всемирный день голоса' } } },

    { id: 'dld-day', priority: 60, type: 'professional', from: '10-15', to: '10-15', icon: '💬',
      text: { ar: { title: 'يوم التوعية باضطراب اللغة النمائي' }, en: { title: 'DLD Awareness Day' }, ru: { title: 'День осведомлённости о нарушении развития языка (DLD)' } } },

    { id: 'stuttering-day', priority: 60, type: 'professional', from: '10-22', to: '10-22', icon: '💬', doodle: true,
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
  var MD = /^(\d{2})-(\d{2})$/;
  function isMD(s) { return MD.test(s); }
  function inYear(s, y) { return isMD(s) ? y + '-' + s : s; }
  /* عيد القيامة القبطي = نفس حساب الأرثوذكسي (التقويم اليولياني + ١٣ يوم) */
  function orthodoxEaster(y) {
    var a = y % 4, b = y % 7, c = y % 19;
    var d = (19 * c + 15) % 30;
    var e = (2 * a + 4 * b - d + 34) % 7;
    var m = Math.floor((d + e + 114) / 31), day = ((d + e + 114) % 31) + 1;
    var dt = new Date(y, m - 1, day);
    dt.setDate(dt.getDate() + 13);
    return ymd(dt);
  }
  /* ---- تحويل هجري حسابي (تبويبي) — احتياطي للسنين اللي مش في الجدول ---- */
  function jdnFromHijri(hy, hm, hd) {
    return hd + Math.ceil(29.5 * (hm - 1)) + (hy - 1) * 354 + Math.floor((3 + 11 * hy) / 30) + 1948439 - 1;
  }
  function dateFromJDN(jdn) {
    var a = jdn + 32044, b = Math.floor((4 * a + 3) / 146097), c = a - Math.floor(146097 * b / 4);
    var d = Math.floor((4 * c + 3) / 1461), e = c - Math.floor(1461 * d / 4), f = Math.floor((5 * e + 2) / 153);
    return new Date(100 * b + d - 4800 + Math.floor(f / 10), f + 3 - 12 * Math.floor(f / 10),
                    e - Math.floor((153 * f + 2) / 5) + 1);
  }
  /* بدايات المناسبة الهجرية في سنة ميلادية معيّنة (ممكن تكون بدايتين: سنتين هجريتين في سنة ميلادية واحدة) */
  function hijriStarts(it, gy) {
    var t = D.hijriDates && D.hijriDates[gy] && D.hijriDates[gy][it.id];
    if (t) return [].concat(t);
    if (!it.hijriMd) return [];
    var out = [], approx = Math.floor((gy - 622) * 33 / 32), hy, d;
    for (hy = approx - 2; hy <= approx + 2; hy++) {
      d = dateFromJDN(jdnFromHijri(hy, it.hijriMd[0], it.hijriMd[1]));
      if (d.getFullYear() === gy) out.push(ymd(d));
    }
    return out;
  }
  /* نطاق المناسبة كتواريخ ميلادية كاملة.
     MM-DD بيتحسب لسنة اليوم والسنين اللي حواليها، عشان التمديد ±يوم
     يعدّي رأس السنة صح (٣١ ديسمبر ↔ ١ يناير). */
  function rangesFor(it, today) {
    var y = +today.slice(0, 4), ys = [y - 1, y, y + 1], out = [], res = [], k, i, j, s0;
    if (it.rule === 'easter') {
      for (k = 0; k < ys.length; k++) {
        var dt = shift(orthodoxEaster(ys[k]), it.offset || 0);
        res.push([dt, dt]);
      }
      return res;
    }
    if (it.hijri) {
      for (k = 0; k < ys.length; k++) {
        var starts = hijriStarts(it, ys[k]);
        for (i = 0; i < starts.length; i++) {
          s0 = starts[i];
          if (it.bannerOffsets) {
            for (j = 0; j < it.bannerOffsets.length; j++) {
              res.push([shift(s0, it.bannerOffsets[j][0]), shift(s0, it.bannerOffsets[j][1])]);
            }
          } else {
            res.push([s0, shift(s0, (it.days || 1) - 1)]);
          }
        }
      }
      return res;
    }
    if (it.bannerStart) {
      var A = [].concat(it.bannerStart), B = [].concat(it.bannerEnd || it.bannerStart);
      for (i = 0; i < A.length; i++) out.push([A[i], B[i] || A[i]]);
    } else {
      out.push([it.from, it.to || it.from]);
    }
    for (i = 0; i < out.length; i++) {
      var a0 = out[i][0], b0 = out[i][1];
      if (isMD(a0) || isMD(b0)) {
        for (k = 0; k < ys.length; k++) res.push([inYear(a0, ys[k]), inYear(b0, ys[k])]);
      } else {
        res.push([a0, b0]);
      }
    }
    return res;
  }
  /* نوافذ الشريط (+ التمديد يوم قبل ويوم بعد).
     noPad = النطاق الأساسي بالظبط، بيستخدم في ترتيب الأولوية. */
  function bannerRanges(it, noPad, today) {
    today = today || ymd(new Date());
    var rs = rangesFor(it, today), p = D.padDays || 0;
    if (p && !noPad) {
      rs = rs.map(function (r) { return [shift(r[0], -p), shift(r[1], p)]; });
    }
    return rs;
  }
  /* نوافذ اللمسة البصرية: themeOffsets (هجري) أو themeStart/themeEnd */
  function themeRanges(it, today) {
    var t = today || ymd(new Date()), y = +t.slice(0, 4), ys = [y - 1, y, y + 1], out = [], k, i;
    if (it.themeOffsets) {
      var p = D.padDays || 0;
      for (k = 0; k < ys.length; k++) {
        var st = hijriStarts(it, ys[k]);
        for (i = 0; i < st.length; i++) {
          out.push([shift(st[i], it.themeOffsets[0] - p), shift(st[i], it.themeOffsets[1] + p)]);
        }
      }
      return out;
    }
    if (!it.themeStart) return [];
    var a = inYear(it.themeStart, y), b = inYear(it.themeEnd || it.themeStart, y);
    if (it.hijri && D.padDays) { a = shift(a, -D.padDays); b = shift(b, D.padDays); }
    return [[a, b]];
  }
  function inRanges(rs, t) {
    for (var i = 0; i < rs.length; i++) if (t >= rs[i][0] && t <= rs[i][1]) return true;
    return false;
  }
  function active(items, today) {
    var out = [];
    for (var i = 0; i < items.length; i++) if (inRanges(bannerRanges(items[i], false, today), today)) out.push(items[i]);
    return out;
  }
  /* لو أكتر من مناسبة في نفس اليوم: الأولوية، وبعدين الأقصر نطاقًا (الأدق) */
  function pick(list, today) {
    if (!list.length) return null;
    var best = null, bE = -1, bP = -1, bL = 1e9;
    for (var i = 0; i < list.length; i++) {
      var it = list[i], rs = bannerRanges(it, false, today), len = 1e9;
      for (var j = 0; j < rs.length; j++) {
        if (today >= rs[j][0] && today <= rs[j][1]) {
          var a = new Date(rs[j][0]), b = new Date(rs[j][1]);
          var L = Math.round((b - a) / 86400000) + 1;
          if (L < len) len = L;
        }
      }
      var ex = inRanges(bannerRanges(it, true, today), today) ? 1 : 0;
      var pr = it.priority || 0;
      if (ex > bE || (ex === bE && (pr > bP || (pr === bP && len < bL)))) { best = it; bE = ex; bP = pr; bL = len; }
    }
    return best;
  }
  function themed(items, today) {
    var out = [];
    for (var i = 0; i < items.length; i++) {
      if (inRanges(themeRanges(items[i], today), today)) out.push(items[i]);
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

  /* ---- كارت المناسبة ---- */
  /* خريطة المناسبة → صفحة التفاصيل. كل اللينكات دي متأكد إنها بترد 200. */
  var LINKS = {
    'autism-day': '/articles/al-tawahud.html',
    'autism-month': '/articles/al-tawahud.html',
    'down-syndrome-day': '/articles/down-wa-altakhatub.html',
    'stuttering-day': '/articles/al-talathum.html',
    'voice-day': '/articles/ikhtilalat-alsawt.html',
    'hearing-day': '/articles/taakhur-alkalam.html',
    'dld-day': '/online.html'
  };
  var T_DETAIL = { ar: 'تفاصيل', en: 'Details', ru: 'Подробнее' };
  var T_CLOSE = { ar: 'إغلاق', en: 'Close', ru: 'Закрыть' };
  /* المقالات عربي بس، فالنسخ الإنجليزية والروسية بتروح لصفحة الخدمة بلغتها */
  function detailHref(it) {
    var ar = lang === 'ar';
    if (LINKS[it.id]) return ar ? LINKS[it.id] : (lang === 'en' ? '/online-en.html' : '/online-ru.html');
    return ar ? '/booking.html' : (lang === 'en' ? '/booking-en.html' : '/booking-ru.html');
  }
  /* الإغلاق بيتحفظ بوقت، وبيقفل الكارت لفترة محدودة (dismissDays) مش للأبد.
     القيمة القديمة '1' (من غير وقت) بتعتبر منتهية، فالكارت بيرجع يظهر. */
  function seenRecently(key) {
    var v = null;
    try { v = localStorage.getItem(key); } catch (e) { return false; }
    if (!v) return false;
    var t = parseInt(v, 10);
    if (!t || isNaN(t)) return false;
    return (Date.now() - t) < (D.dismissDays || 1) * 86400000;
  }
  /* أيقونات SVG بدل الإيموجي: الإيموجي بيتحول لمربع فاضي على أجهزة كتير */
  var SVG_OCC = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v2.6M12 18.4V21M3 12h2.6M18.4 12H21M5.6 5.6l1.9 1.9M16.5 16.5l1.9 1.9M18.4 5.6l-1.9 1.9M7.5 16.5l-1.9 1.9"/><circle cx="12" cy="12" r="3.2"/></svg>';
  var SVG_DOODLE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2.4l1.85 5.4 5.4 1.85-5.4 1.85L12 16.9l-1.85-5.4L4.75 9.65l5.4-1.85z"/><circle cx="18.6" cy="17.4" r="1.9"/><circle cx="5.6" cy="18.2" r="1.4"/></svg>';
  var bar = null, outsideH = null;
  function removeBar() {
    if (outsideH) { document.removeEventListener('click', outsideH, true); outsideH = null; }
    if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
    bar = null;
  }
  function renderCard(list, today) {
    removeBar();
    var it = pick(list, today);
    if (!it) return;
    var key = 'taw:occ:' + it.id + ':' + today.slice(0, 4);
    if (seenRecently(key)) return;
    var t = txt(it);
    function close() {
      try { localStorage.setItem(key, String(Date.now())); } catch (e) {}
      removeBar();
    }
    bar = document.createElement('aside');
    bar.className = 'occ-card occ-bar';
    bar.setAttribute('role', 'status');
    var ico = document.createElement('span');
    ico.className = 'occ-card-ico'; ico.setAttribute('aria-hidden', 'true'); ico.innerHTML = SVG_OCC;
    var body = document.createElement('div'); body.className = 'occ-card-body';
    var ti = document.createElement('p'); ti.className = 'occ-card-title'; ti.textContent = t.title;
    body.appendChild(ti);
    if (t.msg) { var ms = document.createElement('p'); ms.className = 'occ-card-msg'; ms.textContent = t.msg; body.appendChild(ms); }
    var cl = document.createElement('button');
    cl.type = 'button'; cl.className = 'occ-card-close';
    cl.setAttribute('aria-label', T_CLOSE[lang] || 'Close');
    cl.innerHTML = '&#215;';
    cl.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); close(); });
    var btn = document.createElement('a');
    btn.className = 'occ-card-btn'; btn.href = detailHref(it); btn.textContent = T_DETAIL[lang] || 'Details';
    bar.appendChild(ico); bar.appendChild(body); bar.appendChild(cl); bar.appendChild(btn);
    document.body.insertBefore(bar, document.body.firstChild);
    /* الضغط بره الكارت بيقفله، من غير طبقة تعطّل الصفحة */
    outsideH = function (e) { if (bar && !bar.contains(e.target)) close(); };
    setTimeout(function () { if (outsideH) document.addEventListener('click', outsideH, true); }, 0);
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
  function renderDoodle(list, today) {
    removeDoodle();
    var cand = [];
    for (var i = 0; i < list.length; i++) if (list[i].doodle) cand.push(list[i]);
    var it = pick(cand, today);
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
    doodle.innerHTML = SVG_DOODLE;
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
    renderCard(list, today);
    renderDoodle(list, today);
    applySeasonFor(list, today);
  }

  window.tawasolOccasions = { data: D, today: ymd(new Date()), apply: apply };

  /* الشريط بيرسم فورًا (قبل أول رسم للصفحة) عشان مفيش قفزة في التصميم،
     والدودل بعد ما الهيرو يتقري. */
  var qp = (location.search.match(/[?&]occ=(\d{4}-\d{2}-\d{2})/) || [])[1];
  var first = qp || ymd(new Date());
  var firstList = active(D.items, first);
  if (document.body) renderCard(firstList, first);
  function later() {
    var l = active(D.items, first);
    renderDoodle(l, first);
    applySeasonFor(l, first);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', later);
  else later();
})();
