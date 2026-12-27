/* مصدر واحد لكلام بلوكات الدكتور والمركز في صفحة الخارج
   البلوكين مضغوطين: صورة + سطرين + «التفاصيل» بتفتح الباقي في نفس المكان */
window.TW_BLOCKS = {
  doctor: {
    eyebrow: 'عن الدكتور',
    name: 'د. مصطفى عبدالرؤوف عزوز',
    lead: [
      'يتعامل مع الأطفال والبالغين: تأخر الكلام، والتلعثم، واضطرابات اللغة، والحالات بعد الجلطة أو الإصابة العصبية.',
      'ويشرف على فريق متخصص داخل مراكز تواصل: تخاطب وتعديل سلوك وتنمية مهارات وتكامل حسي.'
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
      { src: 'assets/img/room-kids-2.jpg', alt: 'غرفة جلسات الأطفال في المركز' },
      { src: 'assets/img/room-kids-1.jpg', alt: 'غرفة جلسات الأطفال' },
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
          '</div>' +
        '</details>' +
      '</div>' +
    '</div>';
  }

  function centerHTML(d) {
    return '<div class="ov-block ov-block--center">' +
      '<figure class="ov-block-photo ov-block-photo--wide"><a href="center.html"><img src="' + d.photos[0].src + '" alt="' + esc(d.photos[0].alt) + '" loading="lazy" width="800" height="600"></a></figure>' +
      '<div class="ov-block-copy">' +
        '<span class="eyebrow">' + esc(d.eyebrow) + '</span>' +
        '<h2 class="sec-h">' + esc(d.title) + '</h2>' +
        paras(d.lead, 'ov-lead') +
        '<details class="ov-more"><summary>التفاصيل</summary>' +
          '<div class="ov-more-body">' +
            '<div class="ov-grid6">' + d.photos.map(function (p) {
              return '<figure class="ov-shot"><a href="center.html"><img src="' + p.src + '" alt="' + esc(p.alt) + '" loading="lazy" width="800" height="600"></a></figure>';
            }).join('') + '</div>' +
            '<p class="ov-lead ov-lead--last">' + esc(d.line) + '</p>' +
            '<p><a class="btn btn-ghost-dark btn-sm" href="center.html">المركز من الداخل — كل صور المركز</a></p>' +
          '</div>' +
        '</details>' +
        '<div class="ov-center-cta"><a class="btn btn-gold" href="' + d.cta.href + '">' + esc(d.cta.label) + '</a></div>' +
      '</div>' +
    '</div>';
  }

  function render() {
    var m = { doctor: doctorHTML, center: centerHTML };
    Object.keys(m).forEach(function (k) {
      var host = document.querySelector('[data-block="' + k + '"]');
      if (host && window.TW_BLOCKS[k]) host.innerHTML = m[k](window.TW_BLOCKS[k]);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
