# -*- coding: utf-8 -*-
"""تقسيم الموقع لصفحات منفصلة في التلات لغات (نسخة المراجعة على فرع split-pages)."""
import re

BASE = 'https://drmostafaabdelraouf.github.io/Tawasol/'

def strip_tags(h):
    h = re.sub(r'<[^>]+>', ' ', h)
    return re.sub(r'\s+', ' ', h).strip()

def sections(html):
    """يرجّع dict: مفتاح = id أو class، قيمة = بلوك <section> كامل."""
    out = {}
    for m in re.finditer(r'(?:[ \t]*<!--.*?-->\s*)?<section\b[^>]*>.*?</section>', html, re.S):
        blk = m.group(0)
        tag = re.match(r'(?:[ \t]*<!--.*?-->\s*)?<section\b[^>]*>', blk, re.S).group(0)
        mid = re.search(r'id="([^"]+)"', tag)
        mcl = re.search(r'class="([^"]+)"', tag)
        key = mid.group(1) if mid else ('class:' + mcl.group(1).split()[0] if mcl else None)
        if key:
            out[key] = blk.strip('\n')
    return out

def first_para(block):
    for m in re.finditer(r'<p([^>]*)>(.*?)</p>', block, re.S):
        attrs, inner = m.group(1), m.group(2)
        if 'class="eyebrow"' in attrs or 'class="role"' in attrs:
            continue
        txt = strip_tags(inner)
        if len(txt) > 25:
            return txt
    return ''

def first_h2(block):
    m = re.search(r'<h2[^>]*>(.*?)</h2>', block, re.S)
    return strip_tags(m.group(1)) if m else ''

def esc(s):
    return s.replace('&', '&amp;').replace('"', '&quot;').replace('<', '&lt;').replace('>', '&gt;')

LANGS = {
 'ar': dict(
   src='/tmp/src-index.html', home='index.html',
   pages={'about': 'about.html', 'services': 'services.html', 'branches': 'branches.html', 'booking': 'booking.html'},
   online='online.html',
   nav=[('index', '{home}', 'الرئيسية'), ('about', 'about.html', 'عن الدكتور'),
        ('services', 'services.html', 'الخدمات'), ('branches', 'branches.html', 'الفروع'),
        ('online', 'online.html', 'استشارة أونلاين'), ('contact', 'booking.html#contact', 'تواصل')],
   extras=[('services.html#conditions', 'الحالات اللي بنتعامل معاها'), ('index.html#reviews', 'تقييمات وتوصيات'),
           ('services.html#faq', 'أسئلة بتتكرر من الأهل'), ('index.html#articles', 'مقالات للأهل'),
           ('index.html#videos', 'فيديوهات'), ('index.html#social', 'تابعونا')],
   cards_eyebrow='أقسام الموقع', cards_h2='ابدأ من القسم اللي يهمك', details='التفاصيل ←',
   card_titles={'about': 'عن الدكتور', 'services': None, 'branches': 'الفروع', 'booking': 'الحجز والتواصل', 'online': 'الاستشارة أونلاين'},
   titles={
     'about': 'عن الدكتور مصطفى عبدالرؤوف عزوز — النبذة العلمية والمؤهلات والتعليم المستمر | مراكز تواصل',
     'services': 'الخدمات — تقييم وعلاج اضطرابات النطق والكلام واللغة والصوت | مراكز تواصل',
     'branches': 'الفروع — قنا ودشنا وقوص وزيارات الغردقة والقاهرة | مراكز تواصل',
     'booking': 'احجز موعدك — أرقام التواصل وواتساب | مراكز تواصل'},
 ),
 'en': dict(
   src='/tmp/src-en.html', home='en.html',
   pages={'about': 'about-en.html', 'services': 'services-en.html', 'branches': 'branches-en.html', 'booking': 'booking-en.html'},
   online='online-en.html',
   nav=[('index', '{home}', 'Home'), ('about', 'about-en.html', 'About the doctor'),
        ('services', 'services-en.html', 'Services'), ('branches', 'branches-en.html', 'Branches'),
        ('online', 'online-en.html', 'Online'), ('contact', 'booking-en.html#contact', 'Contact')],
   extras=[('services-en.html#conditions', 'Conditions we work with'), ('en.html#reviews', 'Ratings and recommendations'),
           ('services-en.html#faq', 'Questions families ask'), ('en.html#articles', 'Articles for families'),
           ('en.html#videos', 'Videos'), ('en.html#social', 'Follow us')],
   cards_eyebrow='Site sections', cards_h2='Start from the section you need', details='Details →',
   card_titles={'about': 'About the doctor', 'services': None, 'branches': 'Branches', 'booking': 'Booking and contact', 'online': 'Online consultation'},
   titles={
     'about': 'About Dr. Mostafa Abdelraouf Azoz — background, qualifications and continuing education | Tawasol Centers',
     'services': 'Services — assessment and therapy for speech, language and voice disorders | Tawasol Centers',
     'branches': 'Branches — Qena, Dishna, Qus and visits in Hurghada and Cairo | Tawasol Centers',
     'booking': 'Book your appointment — phone numbers and WhatsApp | Tawasol Centers'},
 ),
 'ru': dict(
   src='/tmp/src-ru.html', home='ru.html',
   pages={'about': 'about-ru.html', 'services': 'services-ru.html', 'branches': 'branches-ru.html', 'booking': 'booking-ru.html'},
   online='online-ru.html',
   nav=[('index', '{home}', 'Главная'), ('about', 'about-ru.html', 'О докторе'),
        ('services', 'services-ru.html', 'Услуги'), ('branches', 'branches-ru.html', 'Филиалы'),
        ('online', 'online-ru.html', 'Online-консультация'), ('contact', 'booking-ru.html#contact', 'Контакты')],
   extras=[('services-ru.html#conditions', 'С какими состояниями мы работаем'), ('ru.html#reviews', 'Отзывы и рекомендации'),
           ('services-ru.html#faq', 'Вопросы родителей'), ('ru.html#articles', 'Статьи для родителей'),
           ('ru.html#videos', 'Видео'), ('ru.html#social', 'Мы в соцсетях')],
   cards_eyebrow='Разделы сайта', cards_h2='Начните с нужного раздела', details='Подробнее →',
   card_titles={'about': 'О докторе', 'services': None, 'branches': 'Филиалы', 'booking': 'Запись и контакты', 'online': 'Онлайн-консультация'},
   titles={
     'about': 'О докторе Мустафе Абдельрауфе Азозе — образование, квалификация и повышение квалификации | Центры «Тавасуль»',
     'services': 'Услуги — обследование и занятия при расстройствах речи, языка и голоса | Центры «Тавасуль»',
     'branches': 'Филиалы — Кена, Дишна, Кус и визиты в Хургаде и Каире | Центры «Тавасуль»',
     'booking': 'Запись на приём — телефоны и WhatsApp | Центры «Тавасуль»'},
 ),
}

def build(lang):
    cfg = LANGS[lang]
    src = open(cfg['src'], encoding='utf-8').read()
    i_head = src.index('<header class="site-header"')
    i_hdr_end = src.index('</header>') + len('</header>')
    head, header = src[:i_head], src[i_head:i_hdr_end]
    i_foot = src.index('<footer class="site-footer"')
    i_foot_end = src.index('</footer>') + len('</footer>')
    footer = src[i_foot:i_foot_end]
    i_tail = src.index('<div class="mobile-bar">')
    tail = src[i_tail:]
    sec = sections(src)

    def home(href):
        return cfg['home'] if href == '{home}' else href

    def make_nav(cur):
        out = ['    <nav class="nav" id="nav" aria-label="Main menu">']
        for key, href, label in cfg['nav']:
            href = home(href)
            cur_attr = ' aria-current="page"' if key == cur else ''
            out.append('      <a href="%s"%s>%s</a>' % (href, cur_attr, label))
        for href, label in cfg['extras']:
            out.append('      <a class="nav-mobile-only" href="%s">%s</a>' % (href, label))
        out.append('    </nav>')
        return '\n'.join(out)

    def make_header(cur):
        h = header
        h = re.sub(r'<nav class="nav" id="nav".*?</nav>', make_nav(cur), h, flags=re.S)
        # زرار الحجز الذهبي في الهيدر
        h = re.sub(r'<a class="btn btn-gold btn-sm header-cta" href="[^"]*"[^>]*>',
                   '<a class="btn btn-gold btn-sm header-cta" href="%s">' % cfg['pages']['booking'], h)
        return h

    def make_head(path, title, desc, faq_schema=False):
        h = head
        h = re.sub(r'<title>.*?</title>', '<title>%s</title>' % esc(title), h, count=1, flags=re.S)
        h = re.sub(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="%s%s">' % (BASE, path), h, count=1)
        h = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % esc(desc), h, count=1)
        h = re.sub(r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="%s">' % esc(title), h, count=1)
        h = re.sub(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="%s">' % esc(desc), h, count=1)
        h = re.sub(r'<meta name="twitter:title" content="[^"]*">', '<meta name="twitter:title" content="%s">' % esc(title), h, count=1)
        h = re.sub(r'<meta name="twitter:description" content="[^"]*">', '<meta name="twitter:description" content="%s">' % esc(desc), h, count=1)
        h = re.sub(r'<meta property="og:url" content="[^"]*">', '<meta property="og:url" content="%s%s">' % (BASE, path), h, count=1)
        names = {'ar': ('index.html' if path == cfg['home'] else path, cfg['home'], cfg['pages']['about'], cfg['pages']['services'], cfg['pages']['branches'], cfg['pages']['booking'], cfg['online'])}
        if path == cfg['home']:
            trio = (cfg['home'], 'en.html', 'ru.html')
        else:
            stem = {'about': 'about', 'services': 'services', 'branches': 'branches', 'booking': 'booking', 'online': 'online'}
            base = [k for k, v in cfg['pages'].items() if v == path]
            if base:
                k = base[0]
                trio = (cfg['pages'][k], LANGS['en']['pages'][k], LANGS['ru']['pages'][k])
            else:
                trio = (cfg['online'], LANGS['en']['online'], LANGS['ru']['online'])
        hl = ('<link rel="alternate" hreflang="ar" href="%s%s">\n'
              '<link rel="alternate" hreflang="en" href="%s%s">\n'
              '<link rel="alternate" hreflang="ru" href="%s%s">\n'
              '<link rel="alternate" hreflang="x-default" href="%s%s">') % (
            BASE, trio[0], BASE, trio[1], BASE, trio[2], BASE, trio[0])
        h = re.sub(r'<link rel="alternate" hreflang="ar" href="[^"]*">\n<link rel="alternate" hreflang="en" href="[^"]*">\n<link rel="alternate" hreflang="ru" href="[^"]*">\n<link rel="alternate" hreflang="x-default" href="[^"]*">', hl, h, count=1)
        if not faq_schema:
            h = re.sub(r'<script type="application/ld\+json">\{(?:(?!</script>).)*?"@type": "FAQPage".*?</script>\n?', '', h, flags=re.S)
        # مبدّل اللغة: نفس الصفحة في اللغات التانية
        lang_names = {'ar': ('العربية', 'ar', 'ar'), 'en': ('English', 'en', 'en'), 'ru': ('Русский', 'ru', 'ru')}
        items = []
        for i, lg in enumerate(['ar', 'en', 'ru']):
            name, hl_, _l = lang_names[lg]
            cur_attr = ' aria-current="true"' if lg == lang else ''
            items.append('        <li><a href="%s" hreflang="%s" lang="%s"%s>%s</a></li>' % (trio[i], hl_, hl_, cur_attr, name))
        block = '<ul class="lang-list">\n' + '\n'.join(items) + '\n      </ul>'
        h = re.sub(r'<ul class="lang-list">.*?</ul>', block, h, count=1, flags=re.S)
        return h

    def fix(body, is_booking):
        if is_booking:
            return body
        body = body.replace(' data-open-booking', '')
        body = body.replace('href="#booking"', 'href="%s"' % cfg['pages']['booking'])
        return body

    hero = sec.get('top') or sec.get('class:hero', '')
    band = sec.get('class:booking-band', '')
    about, edu, ce = sec['about'], sec['education'], sec['ce']
    reception, rooms, services_b, conditions = sec['reception'], sec['rooms'], sec['services'], sec['conditions']
    reviews, faq, visit, online = sec['reviews'], sec['faq'], sec['visit'], sec['online']
    articles, videos, center = sec['articles'], sec['videos'], sec['center']
    branches, contact, social = sec['branches'], sec['contact'], sec['social']

    def card(title, text, href):
        return ('      <li class="step">\n        <h3>%s</h3>\n        <p>%s</p>\n'
                '        <p><a class="text-link" href="%s">%s</a></p>\n      </li>\n') % (title, text, href, cfg['details'])

    ct = cfg['card_titles']
    summary = ('  <!-- ================= %s ================= -->\n'
               '  <section class="section split" id="start">\n    <div class="container">\n'
               '      <div class="section-head">\n        <p class="eyebrow"><span class="dot"></span> %s</p>\n'
               '        <h2>%s</h2>\n      </div>\n      <ul class="steps">\n') % (cfg['cards_eyebrow'], cfg['cards_eyebrow'], cfg['cards_h2'])
    summary += card(ct['about'], first_para(about), cfg['pages']['about'])
    summary += card(ct['services'] or first_h2(services_b), first_para(services_b), cfg['pages']['services'])
    summary += card(ct['branches'], first_para(branches), cfg['pages']['branches'])
    summary += card(ct['booking'], first_para(contact), cfg['pages']['booking'])
    summary += card(ct['online'], first_para(online), cfg['online'])
    summary += '      </ul>\n    </div>\n  </section>'

    pages = {
      cfg['home']: dict(cur='index', title=None, desc=None, body=[hero, band, summary, online, reviews, articles, videos, social], booking=False, faq=False),
      cfg['pages']['about']: dict(cur='about', title=cfg['titles']['about'], desc=first_para(about)[:300], body=[about, edu, ce], booking=False, faq=False),
      cfg['pages']['services']: dict(cur='services', title=cfg['titles']['services'], desc=first_para(services_b)[:300], body=[reception, rooms, services_b, conditions, faq], booking=False, faq=True),
      cfg['pages']['branches']: dict(cur='branches', title=cfg['titles']['branches'], desc=first_para(branches)[:300], body=[center, branches, visit], booking=False, faq=False),
      cfg['pages']['booking']: dict(cur='booking', title=cfg['titles']['booking'], desc=first_para(contact)[:300], body=[band, contact], booking=True, faq=False),
    }
    for name, c in pages.items():
        if c['title'] is None:
            h = head  # الرئيسية: نفس الـSEO بتاعها
            h = make_head(name, re.search(r'<title>(.*?)</title>', head, re.S).group(1),
                          re.search(r'<meta name="description" content="([^"]*)"', head).group(1), c['faq'])
        else:
            h = make_head(name, c['title'], c['desc'], c['faq'])
        out = h + make_header(c['cur']) + '\n\n' + '\n\n'.join(c['body']) + '\n\n' + footer + '\n\n' + tail
        out = fix(out, c['booking'])
        open(name, 'w', encoding='utf-8').write(out)
        print('  wrote', name)

for lg in ('ar', 'en', 'ru'):
    print(lg)
    build(lg)
