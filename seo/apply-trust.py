"""يطبّق حزمة الثقة: صندوق مؤهلات في about (٣ لغات) + سطر كاتب بلينك + author @id في سكيمة المقالات.
مش بيعمل commit. التشغيل: python3 seo/apply-trust.py"""
import io, json, re, glob, sys

BOX = io.open('seo/credentials-box.html', encoding='utf-8').read()
boxes = {
    'about.html':    re.search(r'<!-- AR -->(.*?)<!-- EN -->', BOX, re.S).group(1),
    'about-en.html': re.search(r'<!-- EN -->(.*?)<!-- RU -->', BOX, re.S).group(1),
    'about-ru.html': re.search(r'<!-- RU -->(.*)$', BOX, re.S).group(1),
}

for page, box in boxes.items():
    s = io.open(page, encoding='utf-8').read()
    if 'id="credentials-box"' in s:
        print('skip box', page); continue
    anchor = '<section class="section about" id="about">'
    assert anchor in s, page
    s = s.replace(anchor, box.strip() + '\n\n    ' + anchor, 1)
    io.open(page, 'w', encoding='utf-8').write(s)
    print('box ->', page)

BYLINE_OLD = '<p class="article-byline">بقلم د. مصطفى عبدالرؤوف عزوز — دكتوراه واستشاري اضطرابات التخاطب بمجموعة تواصل والمستشفيات العسكرية.</p>'
BYLINE_NEW = ('<p class="article-byline">بقلم <a href="../about.html" rel="author">د. مصطفى عبد الرؤوف عزوز</a> — '
              'أخصائي تخاطب، دكتوراه (PhD) واستشاري اضطرابات التخاطب بمجموعة تواصل والمستشفيات العسكرية.</p>')

n = 0
for f in sorted(glob.glob('articles/*.html')):
    s = io.open(f, encoding='utf-8').read()
    orig = s
    if BYLINE_OLD in s:
        s = s.replace(BYLINE_OLD, BYLINE_NEW, 1)
    # author @id in Article JSON-LD
    def fix_author(m):
        block = m.group(0)
        if '"@id": "https://drmostafaazoz.com/#physician"' in block:
            return block
        block = block.replace('"author": {', '"author": {\n    "@id": "https://drmostafaazoz.com/#physician",', 1)
        return block
    s2 = re.sub(r'"author": \{[^{}]*\}', fix_author, s)
    if s2 != s:
        s = s2
    if s != orig:
        io.open(f, 'w', encoding='utf-8').write(s)
        n += 1
print('articles updated:', n)

# تحقق: كل JSON-LD في كل الصفحات المعدّلة لازم يفضل صالح
bad = []
for f in ['about.html','about-en.html','about-ru.html'] + sorted(glob.glob('articles/*.html')):
    s = io.open(f, encoding='utf-8').read()
    for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
        try:
            json.loads(b)
        except Exception as e:
            bad.append((f, str(e)[:80]))
print('invalid jsonld:', bad if bad else 'none')

# ===== دمج كيان الدكتور في @graph بكل الصفحات اللي فيها #physician =====
ent = json.load(io.open('seo/entity-physician.jsonld', encoding='utf-8'))
PID = "https://drmostafaazoz.com/#physician"
pages = [f for f in glob.glob('*.html') + glob.glob('articles/*.html')
         if PID in io.open(f, encoding='utf-8').read()]
changed = 0
for f in pages:
    s = io.open(f, encoding='utf-8').read()
    blocks = list(re.finditer(r'<script type="application/ld\+json">(.*?)</script>', s, re.S))
    out, last, touched = [], 0, False
    for m in blocks:
        try:
            d = json.loads(m.group(1))
        except Exception:
            continue
        nodes = d.get('@graph') if isinstance(d, dict) and '@graph' in d else None
        if not nodes:
            continue
        for node in nodes:
            if node.get('@id') != PID:
                continue
            # sameAs: اتحاد بدون تكرار
            cur = node.get('sameAs') or []
            merged = list(dict.fromkeys(cur + [u for u in ent['sameAs'] if u not in cur]))
            node['sameAs'] = merged
            node['alternateName'] = list(dict.fromkeys(
                ([node['alternateName']] if isinstance(node.get('alternateName'), str) else (node.get('alternateName') or []))
                + ent['alternateName']))
            node['hasCredential'] = ent['hasCredential']
            node['memberOf'] = ent['memberOf']
            node['medicalSpecialty'] = ent['medicalSpecialty']
            node['knowsLanguage'] = ent['knowsLanguage']
            touched = True
        if touched:
            out.append(s[last:m.start(1)])
            out.append(json.dumps(d, ensure_ascii=False, separators=(', ', ': ')))
            last = m.end(1)
    if touched:
        out.append(s[last:])
        io.open(f, 'w', encoding='utf-8').write(''.join(out))
        changed += 1
print('entity merged into pages:', changed)

bad = []
for f in glob.glob('*.html') + glob.glob('articles/*.html'):
    s = io.open(f, encoding='utf-8').read()
    for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
        try:
            json.loads(b)
        except Exception as e:
            bad.append((f, str(e)[:60]))
print('invalid jsonld after merge:', bad if bad else 'none')
