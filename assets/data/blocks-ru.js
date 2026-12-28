/* Блок о докторе, русская страница для зарубежных пациентов (как assets/data/blocks-ar.js) */
window.TW_BLOCKS = {
  doctor: {
    eyebrow: 'О докторе',
    name: 'Д-р Мустафа Абдельрауф Азоз',
    lead: [
      'Работает с детьми и взрослыми: задержка речи, заикание, нарушения языка и состояния после инсульта или неврологической травмы.',
      'Владелец центров «Тавасуль» и руководит их специализированной командой: логопедия, коррекция поведения, развитие навыков и сенсорная интеграция.'
    ],
    more: [
      'Работа начинается с обследования, которое определяет тип и степень нарушения; на его основе строится план занятий.',
      'Обследование длится 30 минут: на нём определяем проблему и завершаем планом занятий, который проходим с семьёй дома, шаг за шагом.',
      'Запись, расписание и ответы в WhatsApp — с командой ассистентов. Обследование, занятия и контроль плана — с ним лично.',
      '«Я объясняю семье, что именно происходит, и даю шаги, которые можно делать дома, — без сложных слов.»'
    ],
    creds: [
      'PhD — нарушения речи и языка, университет Бени-Суэйф',
      'Консультант — группа «Тавасуль» и военные госпитали',
      'В этой области с 2014 года',
      'Филиалы: Кена · Дишна · Кус',
      'Приёмы по записи в Каире и Хургаде'
    ],
    moreLabel: 'Подробнее',
    moreLink: { href: 'about-ru.html', label: 'Подробнее о докторе' },
    photo: { jpg: 'assets/img/doctor-about.jpg', webp: 'assets/img/doctor-about.webp', alt: 'Д-р Мустафа Абдельрауф Азоз' }
  }
};

(function () {
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function paras(list, cls) { return list.map(function (l) { return '<p class="' + cls + '">' + esc(l) + '</p>'; }).join(''); }

  function doctorHTML(d) {
    return '<div class="ov-block">' +
      '<figure class="ov-block-photo"><picture>' +
        '<source srcset="' + d.photo.webp + '" type="image/webp">' +
        '<img src="' + d.photo.jpg + '" width="1024" height="1280" alt="' + esc(d.photo.alt) + '" loading="lazy">' +
      '</picture></figure>' +
      '<div class="ov-block-copy">' +
        '<span class="eyebrow">' + esc(d.eyebrow) + '</span>' +
        '<h2 class="sec-h">' + esc(d.name) + '</h2>' +
        paras(d.lead, 'ov-lead') +
        '<details class="ov-more"><summary>' + esc(d.moreLabel) + '</summary>' +
          '<div class="ov-more-body">' +
            paras(d.more, 'ov-lead') +
            '<ul class="ov-creds">' + d.creds.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' +
            '<p class="ov-more-link"><a href="' + d.moreLink.href + '">' + esc(d.moreLink.label) + '</a></p>' +
          '</div>' +
        '</details>' +
      '</div>' +
    '</div>';
  }

  /* الأكورديون بيتسجل في الـhash (#details): الرجوع بـback يرجّعه مفتوح في نفس المكان */
  function wireMore() {
    var el = document.querySelector('#doctor details.ov-more');
    if (!el) return;
    var H = '#details';
    function sync(on) {
      try {
        if (on) { if (location.hash !== H) history.replaceState(history.state, '', H); }
        else if (location.hash === H) history.replaceState(history.state, '', location.pathname + location.search);
      } catch (e) {}
    }
    el.addEventListener('toggle', function () { sync(el.open); });
    if (location.hash === H) {
      el.open = true;
      window.addEventListener('load', function () {
        setTimeout(function () {
          if (window.pageYOffset < 2) el.scrollIntoView({ block: 'center', behavior: 'instant' });
        }, 60);
      });
    }
  }

  function render() {
    var host = document.querySelector('[data-block="doctor"]');
    if (host && window.TW_BLOCKS.doctor) host.innerHTML = doctorHTML(window.TW_BLOCKS.doctor);
    wireMore();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
