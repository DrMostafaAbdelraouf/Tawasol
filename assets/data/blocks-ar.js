/* مصدر واحد لكلام بلوكات الدكتور والمركز في صفحة الخارج
   البلوكين مضغوطين: صورة + سطرين + «التفاصيل» بتفتح الباقي في نفس المكان */
window.TW_BLOCKS = {
  doctor: {
    eyebrow: 'عن الدكتور',
    name: 'د. مصطفى عبدالرؤوف عزوز',
    lead: [
      'يتعامل مع الأطفال والبالغين: تأخر الكلام، والتلعثم، واضطرابات اللغة، والحالات بعد الجلطة أو الإصابة العصبية.',
      'ومالك مراكز تواصل، ويشرف على فريقها المتخصص: تخاطب وتعديل سلوك وتنمية مهارات وتكامل حسي.'
    ],
    more: [
      'يبدأ العمل بتقييم يحدد نوع الاضطراب ودرجته، وعلى نتيجته تُبنى خطة العلاج.',
      'التقييم ٣٠ دقيقة: تُحدَّد فيها المشكلة، وتنتهي بخطة علاج تُنفَّذ مع الأسرة من المنزل خطوة بخطوة.',
      'الحجز والمواعيد والرد على واتساب مع الفريق المساعد. التقييم والجلسات ومتابعة الخطة العلاجية معه شخصياً.',
      '«أشرح للأسرة ما يحدث بالضبط، وأعطيها خطوات تنفّذها في البيت — من غير كلام كبير.»'
    ],
    creds: [
      'دكتوراه — اضطرابات التخاطب، جامعة بني سويف',
      'استشاري — مجموعة تواصل والمستشفيات العسكرية',
      'في المجال منذ 2014',
      'فروع: قنا · دشنا · قوص','زيارات بموعد في القاهرة والغردقة'
    ],
    moreLink: { href: 'about.html', label: 'مزيد عن الدكتور' },
    photo: { jpg: 'assets/img/doctor-hero.jpg', webp: 'assets/img/doctor-hero.jpg', alt: 'د. مصطفى عبدالرؤوف عزوز' }
  },
  center: {
    eyebrow: 'المركز',
    title: 'المركز من الداخل',
    lead: [
      'جلسات أونلاين تُدار من مركز تواصل بقنا، وفيه غرف مجهزة للتقييم والجلسات.',
      'هذه صور حقيقية من المركز — المكان الذي تُبنى منه الخطة التي تعمل عليها أونلاين.'
    ],
    line: 'الفريق المساعد في الحجز والمواعيد يعمل من نفس المركز، والتقييم والجلسات مع د. مصطفى نفسه.',
    photos: [
      { src: 'assets/img/room-learning-1.jpg', alt: 'غرفة تنمية المهارات' },
      { src: 'assets/img/room-assessment-1.jpg', alt: 'غرفة التقييم' },
      { src: 'assets/img/room-sensory-1.jpg', alt: 'غرفة التكامل الحسي' },
      { src: 'assets/img/room-meeting-1.jpg', alt: 'قاعة الاجتماعات والتدريب' }
    ],
    cta: { href: '#bookStart', label: 'احجز تقييم أونلاين' }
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
        '<details class="ov-more"><summary>التفاصيل</summary>' +
          '<div class="ov-more-body">' +
            paras(d.more, 'ov-lead') +
            '<ul class="ov-creds">' + d.creds.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' +
            '<p class="ov-more-link"><a href="' + d.moreLink.href + '">' + esc(d.moreLink.label) + '</a></p>' +
          '</div>' +
        '</details>' +
      '</div>' +
    '</div>';
  }

  function centerHTML(d) {
    return '<div class="ov-block ov-block--center">' +
      '<div class="ov-block-copy">' +
        '<span class="eyebrow">' + esc(d.eyebrow) + '</span>' +
        '<h2 class="sec-h">' + esc(d.title) + '</h2>' +
        paras(d.lead, 'ov-lead') +
        '<div class="ov-grid6">' + d.photos.map(function (p) {
          return '<figure class="ov-shot"><a href="center.html"><img src="' + p.src + '" alt="' + esc(p.alt) + '" loading="lazy" width="800" height="600"></a></figure>';
        }).join('') + '</div>' +
        '<p class="ov-lead ov-lead--last">' + esc(d.line) + '</p>' +
        '<p><a class="btn btn-ghost-dark btn-sm" href="center.html">المركز من الداخل — كل صور المركز</a></p>' +
        '<div class="ov-center-cta"><a class="btn btn-gold" href="' + d.cta.href + '">' + esc(d.cta.label) + '</a></div>' +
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
    var m = { doctor: doctorHTML, center: centerHTML };
    Object.keys(m).forEach(function (k) {
      var host = document.querySelector('[data-block="' + k + '"]');
      if (host && window.TW_BLOCKS[k]) host.innerHTML = m[k](window.TW_BLOCKS[k]);
    });
    wireMore();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
