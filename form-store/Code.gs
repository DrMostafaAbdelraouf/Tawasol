/**
 * مراكز تواصل — حفظ طلبات الموقع (فورم الحجز + فورم التدريب) في Google Sheet خاص.
 * الشيت بيتعمل تلقائيًا جوه حساب صاحب السكربت، ومحدش بيشوفه غيره.
 *
 * التركيب مرة واحدة (٤ دقايق):
 *  1) افتح https://script.google.com من حساب جوجل اللي عايز الشيت يبقى فيه.
 *  2) New project.
 *  3) امسح الكود اللي موجود، والصق الكود ده كله مكانه، واحفظ (Ctrl+S).
 *  4) Deploy > New deployment > اختر النوع Web app:
 *       - Execute as: Me
 *       - Who has access: Anyone
 *     اضغط Deploy > Authorize access > اختار الحساب > Advanced > Go to project (unsafe) > Allow.
 *  5) انسخ رابط الـ Web app (بينتهي بـ /exec) وحطه في ميتا form-store في صفحات الموقع.
 *
 * أول طلب جديد بيعمل شيت اسمه «طلبات موقع تواصل» في الدرايف، وبيبعت إيميل فيه رابطه.
 */

var SHEET_NAME = 'طلبات موقع تواصل';   // اسم الشيت اللي بيتعمل
var NOTIFY = true;                     // إيميل تنبيه لكل طلب جديد (على إيميل صاحب الحساب)
var PROP_KEY = 'TAWASOL_SHEET_ID';     // مكان تخزين معرّف الشيت

var TABS = {
  booking: {
    name: 'حجز',
    cols: ['الوقت', 'النوع', 'الاسم', 'الموبايل', 'السن', 'نوع الحجز', 'الفرع', 'الدولة', 'الرسالة', 'اللغة', 'الصفحة']
  },
  training: {
    name: 'تدريب',
    cols: ['الوقت', 'النوع', 'الاسم', 'الموبايل', 'محل الإقامة', 'المؤهل الدراسي', 'سنة التخرج', 'الصفة', 'التخصص', 'طريقة التدريب', 'اللغة', 'الصفحة']
  }
};

function doGet() {
  return ContentService.createTextOutput('ok');
}

function doPost(e) {
  var p = readParams_(e);
  if (String(p['bot-field'] || '').trim()) return ContentService.createTextOutput('skip');

  var kind = (p.form === 'training') ? 'training' : 'booking';
  var ss = spreadsheet_();
  var tz = ss.getSpreadsheetTimeZone() || 'Africa/Cairo';
  var tab = ss.getSheetByName(TABS[kind].name) || ss.insertSheet(TABS[kind].name);
  var head = header_(tab, TABS[kind].cols);

  var vals = (kind === 'booking')
    ? {'الوقت': stamp_(tz), 'النوع': 'حجز', 'الاسم': p.name, 'الموبايل': p.phone, 'السن': p.age,
       'نوع الحجز': p.bookingType, 'الفرع': p.branch, 'الدولة': country_(p), 'الرسالة': p.message,
       'اللغة': p.lang, 'الصفحة': p.page}
    : {'الوقت': stamp_(tz), 'النوع': 'تدريب', 'الاسم': p.name, 'الموبايل': p.phone, 'محل الإقامة': p.residence,
       'المؤهل الدراسي': p.qualification, 'سنة التخرج': p.gradYear, 'الصفة': p.role, 'التخصص': p.specialty,
       'طريقة التدريب': p.trainingMode, 'اللغة': p.lang, 'الصفحة': p.page};
  var row = head.map(function(h){ return vals[h] === undefined || vals[h] === null ? '' : vals[h]; });

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    tab.appendRow(row);
  } finally {
    lock.releaseLock();
  }

  if (NOTIFY) notify_(kind, head, row);
  return ContentService.createTextOutput('ok');
}

function readParams_(e) {
  var out = {};
  if (e && e.parameter) {
    for (var k in e.parameter) out[k] = e.parameter[k];
  }
  if (e && e.postData && e.postData.contents) {
    try {
      var j = JSON.parse(e.postData.contents);
      for (var k2 in j) out[k2] = j[k2];
    } catch (err) {}
  }
  return out;
}

function spreadsheet_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty(PROP_KEY);
  if (id) {
    try { return SpreadsheetApp.openById(id); } catch (err) { props.deleteProperty(PROP_KEY); }
  }
  var ss = SpreadsheetApp.create(SHEET_NAME);
  ss.setSpreadsheetTimeZone('Africa/Cairo');
  props.setProperty(PROP_KEY, ss.getId());
  ss.getSheets()[0].setName(TABS.booking.name);
  try {
    MailApp.sendEmail(Session.getEffectiveUser().getEmail(),
      'تم إنشاء شيت طلبات موقع تواصل', ss.getUrl());
  } catch (err) {}
  return ss;
}

function header_(tab, cols) {
  if (tab.getLastRow() === 0) {
    tab.appendRow(cols);
    tab.getRange(1, 1, 1, cols.length).setFontWeight('bold').setBackground('#1E3C78').setFontColor('#FFFFFF');
    tab.setFrozenRows(1);
  } else {
    // الشيت موجود بالفعل: نضيف أي عمود ناقص في آخر الشيت، من غير ما نلمس البيانات القديمة
    var lastCol = tab.getLastColumn();
    var head0 = lastCol > 0
      ? tab.getRange(1, 1, 1, lastCol).getValues()[0].map(function(v){ return String(v).trim(); })
      : [];
    var missing = cols.filter(function(c){ return head0.indexOf(c) === -1; });
    if (missing.length) {
      tab.getRange(1, head0.length + 1, 1, missing.length).setValues([missing]);
      tab.getRange(1, head0.length + 1, 1, missing.length)
        .setFontWeight('bold').setBackground('#1E3C78').setFontColor('#FFFFFF');
    }
  }
  var last = tab.getLastColumn();
  var head = tab.getRange(1, 1, 1, last).getValues()[0].map(function(v){ return String(v).trim(); });
  var phone = head.indexOf('الموبايل') + 1;
  if (phone > 0 && tab.getMaxRows() > 1) {
    tab.getRange(2, phone, tab.getMaxRows() - 1, 1).setNumberFormat('@');  // الموبايل يفضل نص بصفر في الأول
  }
  tab.autoResizeColumns(1, head.length);
  return head;
}

function stamp_(tz) {
  return Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm');
}

function country_(p) {
  var c = String(p.country || '').trim();
  if (c === 'دولة أخرى' || c === 'دولة تانية' || c === 'خارج مصر') {
    c = String(p.countryOther || '').trim() || 'دولة أخرى';
  }
  return c;
}

function notify_(kind, cols, row) {
  try {
    var email = Session.getEffectiveUser().getEmail();
    if (!email) return;
    var lines = [];
    for (var i = 0; i < cols.length; i++) {
      if (String(row[i] || '').trim()) lines.push(cols[i] + ': ' + row[i]);
    }
    var subject = (kind === 'booking' ? 'طلب حجز جديد' : 'طلب تدريب جديد') + ' — ' + (row[2] || '');
    MailApp.sendEmail(email, subject, lines.join('\n'));
  } catch (err) {}
}
