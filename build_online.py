#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Rebuild the online pages on the homepage design system."""
import re, sys

SHELL = re.compile(r'\.(nav|brand|ft|ft-grid|ft-social|ft-legal|mbar|skip|hd|hd-in|hd-cta|langs|menu|btn|btn-gold|btn-ghost|btn-line|btn-sm|btn-block|eyebrow|dot)\b')

def split_rules(css):
    """Return list of (kind, selector, body) where kind is 'rule' or 'at'."""
    out, i, n = [], 0, len(css)
    while i < n:
        # find next '{'
        j = css.find('{', i)
        if j < 0:
            out.append(('raw', '', css[i:]))
            break
        sel = css[i:j]
        # match braces
        depth, k = 0, j
        while k < n:
            if css[k] == '{': depth += 1
            elif css[k] == '}':
                depth -= 1
                if depth == 0: break
            k += 1
        body = css[j+1:k]
        stripped = sel.strip()
        if stripped.startswith('@media') or stripped.startswith('@supports'):
            out.append(('at', stripped, body))
        elif stripped.startswith('@'):
            out.append(('raw', stripped, body))
        else:
            out.append(('rule', stripped, body))
        i = k + 1
    return out

def drop_shell(css):
    parts = split_rules(css)
    kept = []
    for kind, sel, body in parts:
        if kind == 'rule':
            if SHELL.search(sel):
                continue
            kept.append(sel + '{' + body + '}')
        elif kind == 'at':
            inner = split_rules(body)
            inner_kept = [s + '{' + b + '}' for k2, s, b in inner if k2 != 'rule' or not SHELL.search(s)]
            inner_raw = [b for k2, s, b in inner if k2 == 'raw']
            if inner_kept:
                kept.append(sel + '{' + ''.join(inner_kept) + '}')
            kept.extend(inner_raw)
        else:
            kept.append(sel + '{' + body + '}')
    return ''.join(kept)

OVERRIDE = """
/* ===== توحيد الهوية مع الصفحة الرئيسية ===== */
body{background:var(--white);font-size:16.5px;line-height:1.85}
body[data-lang]{line-height:1.85}
h1,h2,h3,h4{font-weight:800;line-height:1.32}
/* إصلاح: العناصر اللي بتظهر بالسكرول ما كانتش بتظهر خالص (قاعدة .in كانت ناقصة) */
html.js .rv.in,html.js .sec-h.in,html.js .eyebrow.in{opacity:1!important;transform:none!important}
/* الزرار الشفاف على الهيرو الفاتح */
.hero .btn-ghost{color:var(--navy);border-color:#CBD8EE;background:#fff}
.hero-actions .btn{white-space:normal}
"""

def build(lang):
    if lang == 'ar':
        online, home, cur, others = 'online.html', 'index.html', 'online.html', ('online-en.html', 'online-ru.html')
    elif lang == 'en':
        online, home, cur, others = 'online-en.html', 'en.html', 'online-en.html', ('online.html', 'online-ru.html')
    else:
        online, home, cur, others = 'online-ru.html', 'ru.html', 'online-ru.html', ('online.html', 'online-en.html')

    s = open(online, encoding='utf-8').read()
    h = open(home, encoding='utf-8').read()

    # ---------- header ----------
    m = re.search(r'<header class="site-header".*?</header>', h, re.S)
    header = m.group(0)
    header = header.replace('class="brand" href="#top"', 'class="brand" href="%s"' % home)
    header = header.replace('href="#', 'href="%s#"' % home)
    # booking CTAs on this page go to the page's own booking section
    header = re.sub(r'(<a class="btn btn-gold btn-sm header-cta") href="[^"]*" data-open-booking>',
                    r'\1 href="#book">', header)
    header = re.sub(r'(<a class="nav-book") href="[^"]*" data-open-booking>', r'\1 href="#book">', header)
    # language switcher -> online pages, current one marked
    langs = {
        'ar': ('online.html', 'العربية', 'ar'),
        'en': ('online-en.html', 'English', 'en'),
        'ru': ('online-ru.html', 'Русский', 'ru'),
    }
    items = []
    for code, (href, label, hl) in langs.items():
        cur_attr = ' aria-current="true"' if hl == lang else ''
        items.append('<li><a href="%s" hreflang="%s" lang="%s"%s>%s</a></li>' % (href, hl, hl, cur_attr, label))
    header = re.sub(r'<ul class="lang-list">.*?</ul>', '<ul class="lang-list">' + ''.join(items) + '</ul>', header, flags=re.S)

    # ---------- footer ----------
    m = re.search(r'<footer.*?</footer>', h, re.S)
    footer = m.group(0).replace('href="#', 'href="%s#"' % home)

    # ---------- mobile bar ----------
    m = re.search(r'<div class="mobile-bar">.*?</div>', h, re.S)
    mbar = m.group(0)
    mbar = re.sub(r'(<a class="mb-btn mb-wa") href="[^"]*" data-open-booking>', r'\1 href="#book">', mbar)

    # ---------- wa fab ----------
    m = re.search(r'<a class="wa-fab".*?</a>', h, re.S)
    fab = m.group(0)

    # ---------- menu script ----------
    m = re.search(r'<script>\s*var btn = document\.getElementById\(\'menuBtn\'\);.*?</script>', h, re.S)
    menu_js = m.group(0)

    # ---------- css ----------
    m = re.search(r'<style>(.*?)</style>', s, re.S)
    css = drop_shell(m.group(1))
    s = s[:m.start(1)] + css + OVERRIDE + s[m.end(1):]

    # stylesheet before the page's own style block
    s = s.replace('<style>', '<link rel="stylesheet" href="styles.css?v=24">\n<style>', 1)

    # ---------- swap the shell ----------
    s = re.sub(r'<header class="hd">.*?</header>', header, s, count=1, flags=re.S)
    s = re.sub(r'<footer class="ft">.*?</footer>', footer, s, count=1, flags=re.S)
    s = re.sub(r'<div class="mbar">.*?</div>', mbar, s, count=1, flags=re.S)

    # the mobile menu button must point at the header nav
    # (homepage script is appended at the end of the body)
    s = s.replace('</body>', menu_js + '\n' + fab + '\n</body>', 1)

    # نفس كلاس الصفحة الرئيسية (en-page / ru-page) عشان الهيدر والخطوط تطلع زيها بالظبط
    cls = {'ar': '', 'en': ' class="en-page"', 'ru': ' class="ru-page"'}[lang]
    s = s.replace('<body data-lang="%s">' % lang, '<body%s data-lang="%s">' % (cls, lang), 1)

    open(online, 'w', encoding='utf-8').write(s)
    print('built', online, len(s))

build(sys.argv[1])
