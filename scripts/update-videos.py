#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""بيقرا فيد قناة اليوتيوب ويكتب آخر الفيديوهات في videos.json.

بيشتغل لوحده من GitHub Actions (كل 6 ساعات)، وينفع تشغله بإيدك:

    python3 scripts/update-videos.py

لو الفيد مش راضي ينزل، السكربت بيخرج بكود 1 وبيسيب videos.json زي ما هو،
عشان الموقع ميفضاش لو يوتيوب وقع دقيقة.
"""

import json
import os
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone

CHANNEL_ID = "UCEITwb52kPZQLn1WHXKeAYQ"  # قناة د/ مصطفى عبدالرؤوف عزوز — تواصل
CHANNEL_URL = "https://www.youtube.com/@Dr.MostafaAzoz"
FEED_URL = "https://www.youtube.com/feeds/videos.xml?channel_id=" + CHANNEL_ID
MAX_VIDEOS = 6

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_PATH = os.path.join(ROOT, "videos.json")

NS = {
    "atom": "http://www.w3.org/2005/Atom",
    "yt": "http://www.youtube.com/xml/schemas/2015",
}


def fetch(url):
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (compatible; TawasolVideos/1.0; +https://drmostafaabdelraouf.github.io/Tawasol/)",
            "Accept": "application/atom+xml, application/xml;q=0.9, */*;q=0.8",
        },
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read()


def build_videos(root):
    videos = []
    for entry in root.findall("atom:entry", NS):
        vid = (entry.findtext("yt:videoId", default="", namespaces=NS) or "").strip()
        if not vid:
            continue
        title = (entry.findtext("atom:title", default="", namespaces=NS) or "").strip()
        published = (entry.findtext("atom:published", default="", namespaces=NS) or "").strip()
        link = entry.find("atom:link[@rel='alternate']", NS)
        url = link.get("href") if link is not None else ""
        if not url:
            url = "https://www.youtube.com/watch?v=" + vid
        videos.append(
            {
                "id": vid,
                "title": title,
                "published": published,
                "url": url,
                "thumb": "https://i.ytimg.com/vi/%s/mqdefault.jpg" % vid,
                "thumbHd": "https://i.ytimg.com/vi/%s/hq720.jpg" % vid,
                "short": "/shorts/" in url,
            }
        )
        if len(videos) >= MAX_VIDEOS:
            break
    return videos


def main():
    try:
        root = ET.fromstring(fetch(FEED_URL))
    except Exception as err:  # شبكة / فيد مش موجود: منلمسش الملف
        print("تعذّر قراءة فيد القناة: %s" % err, file=sys.stderr)
        return 1

    videos = build_videos(root)
    channel_name = (root.findtext("atom:title", default="", namespaces=NS) or "").strip()

    old = None
    try:
        with open(OUT_PATH, encoding="utf-8") as fh:
            old = json.load(fh)
    except Exception:
        old = None

    # لو نفس الفيديوهات، منكتبش الملف تاني (عشان ميبقاش فيه commit فاضي كل 6 ساعات)
    if old and old.get("videos") == videos:
        print("مفيش جديد: نفس الـ %d فيديو" % len(videos))
        return 0

    data = {
        "channelId": CHANNEL_ID,
        "channelUrl": CHANNEL_URL,
        "channelName": channel_name,
        "updated": datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        "videos": videos,
    }
    with open(OUT_PATH, "w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=2)
        fh.write("\n")
    print("كتبت %d فيديو في %s" % (len(videos), OUT_PATH))
    return 0


if __name__ == "__main__":
    sys.exit(main())
