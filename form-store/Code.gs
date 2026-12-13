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
  header_(tab, TABS[kind].cols);

  var row = (kind === 'booking')
    ? [stamp_(tz), 'حجز', p.name, p.phone, p.age, p.bookingType, p.branch, country_(p), p.message, p.lang, p.page]
    : [stamp_(tz), 'تدريب', p.name, p.phone, p.residence, p.qualification, p.gradYear, p.role, p.specialty, p.trainingMode, p.lang, p.page];

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    tab.appendRow(row);
  } finally {
    lock.releaseLock();
  }

  if (NOTIFY) notify_(kind, row);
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
  if (tab.getLastRow() > 0) return;
  tab.appendRow(cols);
  tab.getRange(1, 1, 1, cols.length).setFontWeight('bold').setBackground('#1E3C78').setFontColor('#FFFFFF');
  tab.setFrozenRows(1);
  var phone = cols.indexOf('الموبايل') + 1;
  if (phone > 0 && tab.getMaxRows() > 1) {
    tab.getRange(2, phone, tab.getMaxRows() - 1, 1).setNumberFormat('@');  // الموبايل يفضل نص بصفر في الأول
  }
  tab.autoResizeColumns(1, cols.length);
}

function stamp_(tz) {
  return Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm');
}

function country_(p) {
  var c = p.country || '';
  if (c === 'دولة أخرى') c = String(p.countryOther || '').trim() || 'دولة أخرى';
  return c;
}

function notify_(kind, row) {
  try {
    var email = Session.getEffectiveUser().getEmail();
    if (!email) return;
    var cols = TABS[kind].cols;
    var lines = [];
    for (var i = 0; i < cols.length; i++) {
      if (String(row[i] || '').trim()) lines.push(cols[i] + ': ' + row[i]);
    }
    var subject = (kind === 'booking' ? 'طلب حجز جديد' : 'طلب تدريب جديد') + ' — ' + (row[2] || '');
    MailApp.sendEmail(email, subject, lines.join('\n'));
  } catch (err) {}
}
