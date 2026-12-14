/* قسم «فيديوهات»: بيقرا videos.json اللي GitHub Action بيكتبه من فيد قناة اليوتيوب.
   كل كارت بيفتح الفيديو على يوتيوب في تاب جديد.
   لو الملف مش موجود أو لسه مفيهوش فيديوهات، القسم بيفضل مخفي خالص. */
(function () {
  var sec = document.getElementById('videos');
  if (!sec) return;
  var grid = document.getElementById('vidGrid');
  if (!grid) return;

  var lang = (document.documentElement.lang || 'ar').slice(0, 2).toLowerCase();
  var TEXT = {
    ar: { fallback: 'فيديو من القناة', locale: 'ar-EG', open: 'افتح الفيديو على يوتيوب' },
    en: { fallback: 'Video from the channel', locale: 'en-GB', open: 'Open the video on YouTube' },
    ru: { fallback: 'Видео с канала', locale: 'ru-RU', open: 'Открыть видео на YouTube' }
  };
  var T = TEXT[lang] || TEXT.ar;

  /* العنوان زي ما هو من يوتيوب. لو العنوان مفيهوش ولا حرف (إيموجي بس أو فاضي أو علامات)
     بنحط «فيديو من القناة» بداله. */
  function hasLetters(s) {
    return /[A-Za-z0-9\u0600-\u06FF\u0400-\u04FF]/.test(s || '');
  }
  function titleOf(v) {
    var t = (v.title || '').trim();
    return hasLetters(t) ? t : T.fallback;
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

  function card(v) {
    var a = document.createElement('a');
    a.className = 'vid-card';
    a.href = v.url || ('https://www.youtube.com/watch?v=' + encodeURIComponent(v.id));
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', titleOf(v) + ' (' + T.open + ')');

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

    a.appendChild(media);
    a.appendChild(body);
    return a;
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

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', load);
  } else {
    load();
  }
})();
