/* قسم «فيديوهات»: بيقرا videos.json اللي GitHub Action بيكتبه من فيد قناة اليوتيوب.
   لو الملف مش موجود أو لسه مفيهوش فيديوهات، القسم بيفضل مخفي خالص.
   الـ iframe بتاع يوتيوب مبيتحمّلش غير لما حد يدوس على كارت. */
(function () {
  var sec = document.getElementById('videos');
  if (!sec) return;
  var grid = document.getElementById('vidGrid');
  var player = document.getElementById('vidPlayer');
  var frame = document.getElementById('vpFrame');
  var vpLink = document.getElementById('vpLink');
  var closeBtn = player ? player.querySelector('.vp-close') : null;
  if (!grid) return;

  var lang = (document.documentElement.lang || 'ar').slice(0, 2).toLowerCase();
  var TEXT = {
    ar: { fallback: 'فيديو من القناة', locale: 'ar-EG', close: 'إغلاق الفيديو' },
    en: { fallback: 'Video from the channel', locale: 'en-GB', close: 'Close video' },
    ru: { fallback: 'Видео с канала', locale: 'ru-RU', close: 'Закрыть видео' }
  };
  var T = TEXT[lang] || TEXT.ar;

  /* عناوين زي «🩵🩵» ملهاش كلام، فبنحط بدالها اسم عام */
  function hasWords(s) {
    return /[A-Za-z0-9\u0600-\u06FF\u0400-\u04FF]/.test(s || '');
  }
  function titleOf(v) {
    return hasWords(v.title) ? v.title : T.fallback;
  }
  function dateOf(v) {
    if (!v.published) return '';
    var d = new Date(v.published);
    if (isNaN(d.getTime())) return '';
    try {
      return new Intl.DateTimeFormat(T.locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
    } catch (e) {
      return v.published.slice(0, 10);
    }
  }

  /* ===== مشغّل الفيديو (بيتسجّل مع twLayer عشان زر الرجوع يقفله) ===== */
  var lastFocus = null;

  function openPlayer(v) {
    if (!player || !frame) {
      window.open(v.url, '_blank', 'noopener');
      return;
    }
    lastFocus = document.activeElement;
    frame.innerHTML = '';
    var ifr = document.createElement('iframe');
    ifr.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) + '?autoplay=1&rel=0&playsinline=1';
    ifr.title = titleOf(v);
    ifr.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
    ifr.setAttribute('allowfullscreen', '');
    ifr.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    frame.appendChild(ifr);
    if (vpLink) vpLink.href = v.url;
    player.hidden = false;
    player.setAttribute('aria-label', titleOf(v));
    document.body.classList.add('vp-open');
    if (window.twLayer) window.twLayer.push(closePlayer);
    if (closeBtn) closeBtn.focus();
  }

  function closePlayer() {
    if (!player || player.hidden) return;
    player.hidden = true;
    frame.innerHTML = ''; /* بيمنع الفيديو إنه يفضل شغال في الخلفية */
    document.body.classList.remove('vp-open');
    if (window.twLayer) window.twLayer.drop(closePlayer);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function card(v) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'vid-card';

    var media = document.createElement('span');
    media.className = 'vid-media';
    var img = document.createElement('img');
    img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = '';
    img.src = v.thumbHd || v.thumb;
    var fell = false;
    img.onerror = function () {
      if (!fell && v.thumb && img.src !== v.thumb) {
        fell = true;
        img.src = v.thumb;
      }
    };
    media.appendChild(img);
    var play = document.createElement('span');
    play.className = 'vid-play';
    play.appendChild(document.createElement('i'));
    media.appendChild(play);

    var body = document.createElement('span');
    body.className = 'vid-body';
    var h = document.createElement('span');
    h.className = 'vid-title';
    h.textContent = titleOf(v);
    body.appendChild(h);
    var date = dateOf(v);
    if (date) {
      var d = document.createElement('span');
      d.className = 'vid-date';
      d.textContent = date;
      body.appendChild(d);
    }

    btn.appendChild(media);
    btn.appendChild(body);
    btn.addEventListener('click', function () { openPlayer(v); });
    return btn;
  }

  function render(list) {
    for (var i = 0; i < list.length; i++) grid.appendChild(card(list[i]));
    sec.hidden = false;
  }

  function load() {
    /* نفس الملف بيتقرا من كاش الساعة، عشان أي فيديو جديد يظهر خلال ساعة بالكتير */
    var url = 'videos.json?v=' + Math.floor(Date.now() / 3600000);
    fetch(url, { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        var list = data && Array.isArray(data.videos) ? data.videos : [];
        list = list.filter(function (v) { return v && v.id; });
        if (!list.length) return; /* مفيش فيديوهات: القسم يفضل مخفي */
        render(list.slice(0, 6));
      })
      .catch(function () { /* فشل التحميل: القسم يفضل مخفي */ });
  }

  if (player) {
    if (closeBtn) closeBtn.addEventListener('click', closePlayer);
    player.addEventListener('click', function (e) {
      if (!e.target.closest || !e.target.closest('.vp-inner')) closePlayer();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closePlayer();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', load);
  } else {
    load();
  }
})();
