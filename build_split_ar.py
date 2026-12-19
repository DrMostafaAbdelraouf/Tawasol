# -*- coding: utf-8 -*-
"""تقسيم الرئيسية العربية لصفحات منفصلة (نسخة المراجعة)."""
import re, sys

src = open('index.html', encoding='utf-8').read().split('\n')
def R(a, b):
    return '\n'.join(src[a-1:b])

head = R(1, 467)
header = R(468, 516)
hero = R(520, 564)
band = R(566, 577)
about = R(582, 612)
edu = R(615, 694)
ce = R(696, 816)
reception = R(818, 901)
rooms = R(903, 1205)
services = R(1207, 1244)
conditions = R(1246, 1415)
reviews = R(1417, 1513)
faq = R(1515, 1570)
visit = R(1572, 1607)
online = R(1609, 1640)
articles = R(1642, 1702)
videos = R(1704, 1715)
center = R(1717, 1763)
branches = R(1765, 1820)
contact = R(1822, 1947)
social = R(1948, 2006)
footer = R(2009, 2048)
tail = R(2050, 2482)

BASE = 'https://drmostafaabdelraouf.github.io/Tawasol/'

def strip_tags(h):
    h = re.sub(r'<[^>]+>', ' ', h)
    h = re.sub(r'\s+', ' ', h)
    return h.strip()

def first_para(block, cls=None):
    if cls:
        m = re.search(r'<p class="%s"[^>]*>(.*?)</p>' % cls, block, re.S)
        if m:
            return strip_tags(m.group(1))
    # أول فقرة حقيقية: نتخطى الـeyebrow والـrole وعنوان القسم الفرعي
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

# ---------- head لكل صفحة ----------
def make_head(title, desc, path, faq_schema=False):
    h = head
    h = re.sub(r'<title>.*?</title>', '<title>%s</title>' % title, h, count=1, flags=re.S)
    h = re.sub(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="%s%s">' % (BASE, path), h, count=1)
    h = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % desc, h, count=1)
    h = re.sub(r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="%s">' % title, h, count=1)
    h = re.sub(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="%s">' % desc, h, count=1)
    h = re.sub(r'<meta name="twitter:title" content="[^"]*">', '<meta name="twitter:title" content="%s">' % title, h, count=1)
    h = re.sub(r'<meta name="twitter:description" content="[^"]*">', '<meta name="twitter:description" content="%s">' % desc, h, count=1)
    h = re.sub(r'<meta property="og:url" content="[^"]*">', '<meta property="og:url" content="%s%s">' % (BASE, path), h, count=1)
    # hreflang
    alts = {
        'index.html': ('', 'en.html', 'ru.html'),
        'about.html': ('about.html', 'about-en.html', 'about-ru.html'),
        'services.html': ('services.html', 'services-en.html', 'services-ru.html'),
        'branches.html': ('branches.html', 'branches-en.html', 'branches-ru.html'),
        'booking.html': ('booking.html', 'booking-en.html', 'booking-ru.html'),
        'online.html': ('online.html', 'online-en.html', 'online-ru.html'),
    }[path]
    hl = ('<link rel="alternate" hreflang="ar" href="%s%s">\n'
          '<link rel="alternate" hreflang="en" href="%s%s">\n'
          '<link rel="alternate" hreflang="ru" href="%s%s">\n'
          '<link rel="alternate" hreflang="x-default" href="%s%s">') % (
        BASE, alts[0], BASE, alts[1], BASE, alts[2], BASE, alts[0])
    h = re.sub(r'<link rel="alternate" hreflang="ar" href="[^"]*">\n<link rel="alternate" hreflang="en" href="[^"]*">\n<link rel="alternate" hreflang="ru" href="[^"]*">\n<link rel="alternate" hreflang="x-default" href="[^"]*">', hl, h, count=1)
    # شيل سكيما الأسئلة من غير صفحة الخدمات
    if not faq_schema:
        h = re.sub(r'<script type="application/ld\+json">\{(?:(?!</script>).)*?"@type": "FAQPage".*?</script>\n?', '', h, flags=re.S)
    return h

# ---------- القائمة ----------
NAV = '''    <nav class="nav" id="nav" aria-label="القائمة الرئيسية">
      <a href="index.html"{cur_index}>الرئيسية</a>
      <a href="about.html"{cur_about}>عن الدكتور</a>
      <a href="services.html"{cur_services}>الخدمات</a>
      <a class="nav-mobile-only" href="services.html#conditions">الحالات اللي بنتعامل معاها</a>
      <a href="branches.html"{cur_branches}>الفروع</a>
      <a href="online.html"{cur_online}>استشارة أونلاين</a>
      <a class="nav-mobile-only" href="index.html#reviews">تقييمات وتوصيات</a>
      <a class="nav-mobile-only" href="services.html#faq">أسئلة بتتكرر من الأهل</a>
      <a class="nav-mobile-only" href="index.html#articles">مقالات للأهل</a>
      <a class="nav-mobile-only" href="index.html#videos">فيديوهات</a>
      <a class="nav-mobile-only" href="index.html#social">تابعونا</a>
      <a class="nav-book" href="booking.html"{cur_booking}>احجز موعدك</a>
      <a href="booking.html#contact">تواصل</a>
    </nav>'''

def make_header(cur):
    h = header
    curmap = dict(cur_index='', cur_about='', cur_services='', cur_branches='', cur_online='', cur_booking='')
    if ('cur_' + cur) in curmap:
        curmap['cur_' + cur] = ' aria-current="page"'
    nav = NAV.format(**curmap)
    h = re.sub(r'<nav class="nav" id="nav".*?</nav>', nav, h, flags=re.S)
    # زرار الهيدر الذهبي
    h = h.replace('<a class="btn btn-gold btn-sm header-cta" href="#booking" data-open-booking>',
                  '<a class="btn btn-gold btn-sm header-cta" href="booking.html">')
    return h

def fix_links(body, is_booking):
    if is_booking:
        return body
    body = body.replace(' data-open-booking', '')
    body = body.replace('href="#booking"', 'href="booking.html"')
    return body

# ---------- كروت الملخص ----------
def card(title, text, href):
    return ('      <li class="step">\n'
            '        <h3>%s</h3>\n'
            '        <p>%s</p>\n'
            '        <p><a class="text-link" href="%s">التفاصيل ←</a></p>\n'
            '      </li>\n') % (title, text, href)

summary = ('''  <!-- ================= أقسام الموقع ================= -->
  <section class="section split" id="start">
    <div class="container">
      <div class="section-head">
        <p class="eyebrow"><span class="dot"></span> أقسام الموقع</p>
        <h2>ابدأ من القسم اللي يهمك</h2>
      </div>
      <ul class="steps">
''' + card('عن الدكتور', first_para(about), 'about.html')
    + card(first_h2(services), first_para(services), 'services.html')
    + card('الفروع', first_para(branches), 'branches.html')
    + card('الحجز والتواصل', first_para(contact), 'booking.html')
    + card('الاستشارة أونلاين', first_para(online), 'online.html')
    + '''      </ul>
    </div>
  </section>''')

pages = {
 'index.html': dict(cur='index', title='مركز تخاطب في قنا والغردقة والقاهرة وتقييم وجلسات أونلاين | مراكز تواصل',
   desc='تقييم وعلاج اضطرابات النطق والكلام واللغة والصوت للأطفال والكبار. ٣ فروع في قنا ودشنا وقوص، وزيارات بالحجز في الغردقة والقاهرة، وتقييم وجلسات أونلاين.',
   body=[hero, band, summary, online, reviews, articles, videos, social], booking=False, faq=False),
 'about.html': dict(cur='about', title='عن الدكتور مصطفى عبدالرؤوف عزوز — النبذة العلمية والمؤهلات والتعليم المستمر | مراكز تواصل',
   desc=first_para(about)[:300],
   body=[about, edu, ce], booking=False, faq=False),
 'services.html': dict(cur='services', title='الخدمات — تقييم وعلاج اضطرابات النطق والكلام واللغة والصوت | مراكز تواصل',
   desc=first_para(services)[:300],
   body=[reception, rooms, services, conditions, faq], booking=False, faq=True),
 'branches.html': dict(cur='branches', title='الفروع — قنا ودشنا وقوص وزيارات الغردقة والقاهرة | مراكز تواصل',
   desc=first_para(branches)[:300],
   body=[center, branches, visit], booking=False, faq=False),
 'booking.html': dict(cur='booking', title='احجز موعدك — أرقام التواصل وواتساب | مراكز تواصل',
   desc=first_para(contact)[:300],
   body=[band, contact], booking=True, faq=False),
}

for name, cfg in pages.items():
    h = make_head(cfg['title'], cfg['desc'], name, cfg['faq'])
    hd = make_header(cfg['cur'])
    body = '\n\n'.join(cfg['body'])
    out = h + '\n' + hd + '\n\n' + body + '\n\n' + footer + '\n\n' + tail
    out = fix_links(out, cfg['booking'])
    open(name, 'w', encoding='utf-8').write(out)
    print('wrote', name, len(out.split('\n')), 'lines')
