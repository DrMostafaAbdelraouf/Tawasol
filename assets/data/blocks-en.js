/* Doctor block, English overseas page (mirrors assets/data/blocks-ar.js) */
window.TW_BLOCKS = {
  doctor: {
    eyebrow: 'About the doctor',
    name: 'Dr. Mostafa Abdelraouf Azoz',
    lead: [
      'Works with children and adults: speech delay, stuttering, language disorders, and cases after a stroke or neurological injury.',
      'He owns Tawasol Centers and supervises their specialized team: speech therapy, behavior modification, skills development and sensory integration.'
    ],
    more: [
      'Work starts with an assessment that identifies the type and severity of the disorder, and the treatment plan is built on its result.',
      'The assessment takes 30 minutes: the problem is identified, and it ends with a treatment plan carried out with the family at home, step by step.',
      'Booking, scheduling and WhatsApp replies are with the assistant team. The assessment, sessions and follow-up of the treatment plan are with him personally.',
      '\u201cI explain to the family exactly what is happening, and give them steps to apply at home \u2014 without jargon.\u201d'
    ],
    creds: [
      'PhD \u2014 Speech-Language Disorders, Beni-Suef University',
      'Consultant \u2014 Tawasol Group and the Military Hospitals',
      'In this field since 2014',
      'Branches: Qena \u00b7 Dishna \u00b7 Qus',
      'Visits by appointment in Cairo and Hurghada'
    ],
    moreLabel: 'Details',
    moreLink: { href: 'about-en.html', label: 'More about Dr. Mostafa' },
    photo: { jpg: 'assets/img/doctor-about.jpg', webp: 'assets/img/doctor-about.webp', alt: 'Dr. Mostafa Abdelraouf Azoz' }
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
