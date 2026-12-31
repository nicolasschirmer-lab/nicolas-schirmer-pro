"""Recette navigateur V1, exécutée sur Chromium sans service externe."""
import http.server
from pathlib import Path
import threading
import unittest
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
PAGES = ("index.html", "parcours.html", "expertises.html", "cas.html",
         "applications.html", "atlas.html", "contact.html",
         "affacturage-imx.html", "credit-bancaire.html")

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)
    def log_message(self, *_):
        pass

class BrowserRecipe(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.base = f"http://127.0.0.1:{cls.server.server_port}/"
        cls.pw = sync_playwright().start()
        cls.browser = cls.pw.chromium.launch(headless=True)
    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.pw.stop()
        cls.server.shutdown()
        cls.server.server_close()
    def test_pages_responsive(self):
        for width in (360, 768, 1280):
            page = self.browser.new_page(viewport={"width": width, "height": 850})
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            try:
                for name in PAGES:
                    with self.subTest(width=width, page=name):
                        response = page.goto(self.base + name)
                        self.assertEqual(response.status, 200)
                        expect(page.locator("h1")).to_have_count(1)
                        self.assertLessEqual(page.evaluate("document.documentElement.scrollWidth"), width + 1)
                        self.assertTrue(page.locator("#jazz").evaluate("(a) => a.paused"))
                        self.assertEqual(errors, [])
            finally:
                page.close()
    def test_navigation_mobile(self):
        page = self.browser.new_page(viewport={"width": 360, "height": 800})
        try:
            page.goto(self.base)
            menu = page.locator("#menu-toggle")
            expect(menu).to_be_visible()
            menu.click()
            expect(menu).to_have_attribute("aria-expanded", "true")
            page.locator("#primary-links").get_by_role("link", name="Applications").click()
            expect(page.locator("#factor-form")).to_be_visible()
            expect(menu).to_have_attribute("aria-expanded", "false")
            expect(page.locator("#primary-links a[href='applications.html']")).to_have_attribute("aria-current", "page")
            page.go_back()
            expect(page.locator("#primary-links a[href='index.html']")).to_have_attribute("aria-current", "page")
        finally:
            page.close()
    def test_calculators(self):
        page = self.browser.new_page()
        try:
            page.goto(self.base + "applications.html")
            factor = page.locator("#factor-form")
            factor.locator("[name=invoice]").fill("10000")
            factor.locator("[name=rate]").fill("90")
            factor.locator("button[type=submit]").click()
            expect(page.locator("#factor-result")).to_contain_text("Financement brut")
            self.assertIn("9000", "".join(page.locator("#factor-result").inner_text().split()))
            factor.locator("[name=rate]").fill("101")
            self.assertFalse(factor.locator("[name=rate]").evaluate("(el) => el.checkValidity()"))
            dso = page.locator("#dso-form")
            dso.locator("[name=receivables]").fill("100")
            dso.locator("[name=sales]").fill("1000")
            dso.locator("[name=days]").fill("100")
            dso.locator("button[type=submit]").click()
            expect(page.locator("#dso-result")).to_contain_text("10 jours")
        finally:
            page.close()
    def test_atlas(self):
        page = self.browser.new_page()
        try:
            page.goto(self.base + "atlas.html")
            page.locator("button[data-question]").first.click()
            expect(page.locator("#chat-history")).to_contain_text("IMX/CODIX")
            form = page.locator("#chat-form")
            form.locator("input").fill("Quel salaire ?")
            form.locator("button[type=submit]").click()
            expect(page.locator("#chat-history")).to_contain_text("Je ne communique pas")
            form.locator("input").fill("Quel temps fait-il à Tokyo ?")
            form.locator("button[type=submit]").click()
            expect(page.locator("#chat-history")).to_contain_text("pas de réponse validée")
        finally:
            page.close()

    def test_atlas_mission_matching(self):
        for entry in ("atlas.html", "index.html"):
            page = self.browser.new_page(viewport={"width": 360, "height": 800})
            try:
                page.goto(self.base + entry)
                if entry == "index.html":
                    page.locator("#menu-toggle").click()
                    page.locator("#primary-links a[href='atlas.html']").click()
                form = page.locator("#mission-form")
                expect(form).to_be_visible()
                form.locator("textarea").fill("MOA crédit IMX anglais")
                form.locator("button").click()
                result = page.locator("#mission-result")
                expect(result).to_contain_text("3 compétence(s) documentée(s) sur 4")
                expect(result).to_contain_text("À confirmer")
                form.locator("textarea").fill("Python Kubernetes")
                form.locator("button").click()
                expect(result).to_contain_text("Aucune compétence reconnue")
                expect(result).not_to_contain_text("3 compétence(s)")
                self.assertLessEqual(page.evaluate("document.documentElement.scrollWidth"), 361)
            finally:
                page.close()

if __name__ == "__main__":
    unittest.main(verbosity=2)
