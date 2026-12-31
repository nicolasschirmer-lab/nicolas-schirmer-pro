import json
import unittest
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET
ROOT = Path(__file__).resolve().parents[1]
BASE = 'https://nicolasschirmer-lab.github.io/nicolas-schirmer-pro/'
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = []
        self.ids = []
    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, dict(attrs)))
        self.ids += [v for k,v in attrs if k=='id']
class SiteStructure(unittest.TestCase):
    def setUp(self):
        self.pages = sorted(ROOT.glob('*.html'))
    def test_nine_pages(self):
        self.assertEqual(len(self.pages),9)
    def test_navigation_accessibility_seo(self):
        canonicals = set()
        for file in self.pages:
            with self.subTest(page=file.name):
                p=Page(); p.feed(file.read_text())
                self.assertEqual(len(p.ids),len(set(p.ids)))
                self.assertEqual(sum(tag=='h1' for tag,_ in p.tags),1)
                self.assertIn('contenu',p.ids)
                self.assertTrue(any(tag=='html' and a.get('lang')=='fr' for tag,a in p.tags))
                self.assertTrue(any(tag=='meta' and a.get('name')=='description' and a.get('content') for tag,a in p.tags))
                canonical=[a['href'] for tag,a in p.tags if tag=='link' and a.get('rel')=='canonical']
                self.assertEqual(canonical,[BASE+('' if file.name=='index.html' else file.name)])
                canonicals.update(canonical)
                for tag,a in p.tags:
                    for key in ('href','src'):
                        url=a.get(key)
                        if not url: continue
                        u=urlsplit(url)
                        if u.scheme or u.netloc: continue
                        if u.path: self.assertTrue((file.parent/u.path).is_file(),url)
                        if not u.path and u.fragment: self.assertIn(u.fragment,p.ids)
        sitemap=ET.parse(ROOT/'sitemap.xml')
        self.assertEqual(canonicals,{el.text for el in sitemap.iter('{http://www.sitemaps.org/schemas/sitemap/0.9}loc')})
    def test_robots_and_audio(self):
        self.assertIn(BASE+'sitemap.xml',(ROOT/'robots.txt').read_text())
        self.assertGreater((ROOT/'assets/blue-note-for-atlas.mp3').stat().st_size,1000)
        self.assertTrue((ROOT/'.nojekyll').is_file())
if __name__=='__main__': unittest.main()
