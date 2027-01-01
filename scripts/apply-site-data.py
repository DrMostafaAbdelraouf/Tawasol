#!/usr/bin/env python3
"""يبني كل حاجة بتتكرر في الموقع من ملف واحد: site-data.json.

لو الفروع اتغيّرت: عدّل site-data.json وشغّل السكربت ده، وبس.

    python3 scripts/apply-site-data.py

بيحدّث في كل صفحات .html:
  - وصف الصفحة (meta description) و og:description و twitter:description
  - قايمة الفروع جوه <ul class="branch-list"> بين العلامتين
        <!--@branches-list--> ... <!--/@branches-list-->
  - سطر الفروع في الفوتر بين العلامتين
        <!--@branches-footer--> ... <!--/@branches-footer-->
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = json.loads((ROOT / 'site-data.json').read_text(encoding='utf-8'))
B = DATA['branches']
SHORT = B['short']
WITH_VISITS = B['with_visits']
FOOTER_LINE = B['footer_line']
LIST = B['list']

TITLE = DATA['identity']['title']

PHONE = '01001369000'

META_DESC = ('تقييم وتأهيل التخاطب واللغة للأطفال والبالغين — عيادات في %s. '
             'استشارات أونلاين داخل مصر وخارجها. احجز على %s.' % (SHORT, PHONE))
OG_DESC = 'تقييم وتأهيل التخاطب واللغة للأطفال والبالغين — عيادات في %s' % WITH_VISITS
TW_DESC = OG_DESC

LIST_HTML = ('<ul class="branch-list">\n'
             + '\n'.join('        <li>%s</li>' % pill for pill in B['pills'])
             + '\n      </ul>\n      <p class="branches-note">%s</p>' % B['address_note'])

FOOTER_HTML = '<span class="fb-branch">%s</span>' % FOOTER_LINE

META_PATTERNS = [
    (re.compile(r'<title>[^<]*</title>'), '<title>%s</title>' % TITLE),
    (re.compile(r'<meta property="og:title" content="[^"]*">'),
     '<meta property="og:title" content="%s">' % TITLE),
    (re.compile(r'<meta name="twitter:title" content="[^"]*">'),
     '<meta name="twitter:title" content="%s">' % TITLE),
    (re.compile(r'<meta name="description" content="[^"]*">'),
     '<meta name="description" content="%s">' % META_DESC),
    (re.compile(r'<meta property="og:description" content="[^"]*">'),
     '<meta property="og:description" content="%s">' % OG_DESC),
    (re.compile(r'<meta name="twitter:description" content="[^"]*">'),
     '<meta name="twitter:description" content="%s">' % TW_DESC),
]

BRANCH_SUB = ('مراكز تواصل لاضطرابات التخاطب هي عيادة د. مصطفى عبدالرؤوف عزوز وفروعه — %s.' % WITH_VISITS)

REGIONS = [
    ('branches-list', LIST_HTML),
    ('branches-sub', BRANCH_SUB),
    ('branches-footer', FOOTER_HTML),
]


def fill_region(text, name, payload):
    pattern = re.compile(
        r'(<!--@%s-->)(.*?)(<!--/@%s-->)' % (re.escape(name), re.escape(name)),
        re.S)
    if not pattern.search(text):
        return text, False
    return pattern.sub(lambda m: m.group(1) + '\n      ' + payload + '\n      ' + m.group(3), text), True


changed_files = []
targets = [ROOT / a for a in sys.argv[1:]] or sorted(ROOT.glob('*.html'))
for path in targets:
    text = original = path.read_text(encoding='utf-8')
    for pattern, replacement in META_PATTERNS:
        text = pattern.sub(replacement, text)
    for name, payload in REGIONS:
        text, _ = fill_region(text, name, payload)
    if text != original:
        path.write_text(text, encoding='utf-8')
        changed_files.append(path.name)

print('updated %d file(s): %s' % (len(changed_files), ', '.join(changed_files) or '-'))
if not changed_files:
    sys.exit(0)
