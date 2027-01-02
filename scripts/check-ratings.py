#!/usr/bin/env python3
"""بوابة تحقق: أي aggregateRating على الموقع = فشل. وعدد Review لازم يساوي عدد الآراء المعروضة.

الاستخدام:  python3 scripts/check-ratings.py
يرجع بكود 1 لو فيه مخالفة، فممكن يتحط قبل أي رفع.
"""
import re, sys, json, glob, os

os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
errors = []

for path in sorted(glob.glob('**/*.html', recursive=True)):
    html = open(path, encoding='utf-8').read()

    if 'aggregateRating' in html:
        errors.append(f'{path}: فيه aggregateRating (ممنوع على الموقع كله)')

    cards = 0
    i = html.find('id="reviews"')
    if i != -1:
        seg = html[i:html.find('</section>', i)]
        cards = len(re.findall(r'<article class="rev-card', seg))

    reviews = 0
    for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S):
        try:
            data = json.loads(block)
        except json.JSONDecodeError as e:
            errors.append(f'{path}: JSON-LD مش صالح ({e})')
            continue
        reviews += json.dumps(data, ensure_ascii=False).count('"@type": "Review"')

    if cards != reviews:
        errors.append(f'{path}: آراء معروضة {cards} / Review في السكيما {reviews}')

if errors:
    print('فشل التحقق:')
    for e in errors:
        print(' -', e)
    sys.exit(1)

print('تمام: مفيش aggregateRating في أي صفحة، وعدد Review مطابق للآراء المعروضة في كل صفحة.')
