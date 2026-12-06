"""Run from the repository root with Playwright and Chromium available."""
import argparse
import csv
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import threading

from playwright.sync_api import expect, sync_playwright


def check(url, browser_name, executable, screenshots):
    with sync_playwright() as playwright:
        browser_type = getattr(playwright, browser_name)
        options = {"executable_path": executable} if executable else {}
        browser = browser_type.launch(**options)
        page = browser.new_page(viewport={"width": 1440, "height": 1000}, reduced_motion="reduce")
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
        page.on("response", lambda response: errors.append(f"{response.status} {response.url}") if response.status >= 400 else None)
        response = page.goto(url)
        assert response is not None and response.ok
        expect(page.locator("#breaches")).to_have_text("12")
        page.keyboard.press("Tab")
        expect(page.get_by_role("link", name="Skip to main content")).to_be_focused()
        page.keyboard.press("Enter")
        expect(page.locator("#main")).to_be_focused()
        accessibility_snapshot = page.locator("main").aria_snapshot()
        assert "Executive cash indicators" in accessibility_snapshot
        assert "Scenario analysis" in accessibility_snapshot
        assert "Financial controls" in accessibility_snapshot
        expect(page.locator("#public-data-grid article")).to_have_count(3)
        expect(page.locator("#public-data-grid")).to_have_attribute("data-provider", "World Bank")
        expect(page.locator("#directory-source-count")).to_contain_text("248 countries/areas")
        page.locator("#country-search").fill("Ghana")
        expect(page.locator("#country-results li")).to_have_count(1)
        expect(page.locator("#country-results")).to_contain_text("GHA")
        page.locator("#ask-question").fill("What is inflation in Poland?")
        page.get_by_role("button", name="Ask").click()
        expect(page.locator("#ask-answer")).to_be_visible()
        expect(page.locator("#ask-answer-text")).to_contain_text("3.8%")
        expect(page.locator("#ask-evidence a")).to_have_count(1)
        expect(page.locator("#ask-model-badge")).to_contain_text("Local model")
        # Currency formatting is intentionally locale-sensitive; compare the
        # semantic closing amount rather than the rendered symbol/grouping.
        closing_before_locale = page.locator("#close").evaluate(
            "(el) => el.textContent.replace(/[^0-9-]/g, '')"
        )
        page.locator("#locale").select_option("pl")
        expect(page.locator("html")).to_have_attribute("lang", "pl")
        expect(page.locator("#ask-heading")).to_have_text("Zapytaj FINCORE")
        expect(page.locator(".skip")).to_have_text("Przejdź do głównej treści")
        expect(page.locator(".brand small")).to_have_text("Obszar finansowy")
        expect(page.locator("a[data-i18n='source.worldBank']")).to_have_text("Źródło: Bank Światowy")
        expect(page.locator("#ask-status")).to_contain_text("intencja")
        expect(page.locator("#country-results li").first).to_contain_text("ISO")
        expect(page.locator("[data-i18n='metric.low']")).to_have_text("Najniższa tygodniowa gotówka")
        expect(page.locator("nav")).to_have_attribute("aria-label", "Obszar roboczy")
        expect(page.locator(".metrics").first).to_have_attribute("aria-label", "Wskaźniki gotówkowe dla kierownictwa")
        expect(page.locator("#chart")).to_have_attribute("aria-label", "Porównanie tygodniowych sald końcowych. Dokładne wartości znajdują się w tabeli poniżej.")
        expect(page.locator("#chart .axis-cash")).to_have_text("Gotówka (USD)")
        expect(page.locator("#chart .axis-week")).to_have_text("Tydzień")
        expect(page.locator("#chart circle title")).to_contain_text("Tydzień 1")
        expect(page.locator("#controls")).to_have_attribute("aria-label", "Kontrole finansowe")
        expect(page.locator("#budget-summary")).to_contain_text("Zysk operacyjny")
        with page.expect_download() as download:
            page.get_by_role("button", name="Eksportuj raport decyzji").click()
        polish_report = json.loads(Path(download.value.path()).read_text())
        assert polish_report["display"]["locale"] == "pl"
        assert polish_report["display"]["title"] == "Raport decyzji FINCORE"
        assert "centach USD" in polish_report["notice"]
        closing_after_locale = page.locator("#close").evaluate(
            "(el) => el.textContent.replace(/[^0-9-]/g, '')"
        )
        assert closing_after_locale == closing_before_locale
        page.locator("#locale").select_option("en")
        expect(page.locator("html")).to_have_attribute("lang", "en")
        page.locator("#collections").focus()
        page.keyboard.press("ArrowRight")
        expect(page.locator("#collections-value")).to_have_text("1%")
        page.get_by_role("button", name="Apply recovery scenario").click()
        expect(page.locator("#breaches")).to_have_text("0")
        expect(page.locator("#deferred")).to_have_text("$10,200")
        expect(page.locator("#close")).to_have_text("$71,800")
        page.get_by_label("Inspect week").select_option("13")
        expect(page.locator("#week-summary")).to_contain_text("$71,800")
        page.get_by_text("View weekly cash reconciliation").click()
        expect(page.locator("#forecast tr").last.locator("td").last).to_have_text("$71,800")
        page.get_by_text("View weekly cash reconciliation").click()
        if screenshots:
            screenshots.mkdir(parents=True, exist_ok=True)
            page.evaluate("scrollTo(0, 0)")
            page.screenshot(path=screenshots / "dashboard.png")
        page.get_by_label("Business challenge").select_option("terms")
        expect(page.locator("#mission")).to_contain_text("Challenge open")
        expect(page.locator("#recommendation")).to_contain_text("exceed the challenge cap by 6 percentage points")
        page.get_by_role("button", name="Apply recovery scenario").click()
        expect(page.locator("#mission")).to_contain_text("Challenge met")
        page.get_by_role("button", name="Find feasible plan").click()
        expect(page.locator("#plan-result")).to_contain_text("Plan found:")
        expect(page.locator("#plan-result")).to_contain_text("Lowest cash")
        expect(page.locator("#budget-summary")).to_contain_text("$9,400 actual")
        expect(page.locator("#budget-summary")).to_contain_text("-$14,600 variance")
        expect(page.locator("#budget-driver")).to_contain_text("(-$12,000)")
        page.get_by_text("Compare income statements").click()
        expect(page.locator("#income-statement tr").last).to_contain_text("$9,400")
        expect(page.locator("#income-statement tr").last).to_contain_text("4.1%")
        page.get_by_text("Compare income statements").click()
        page.get_by_role("button", name="Mark reviewed: A01 Northline Logistics").click()
        expect(page.get_by_role("button", name="Reviewed: A01 Northline Logistics")).to_be_focused()
        expect(page.locator("#audit-summary")).to_contain_text("1 reviewed")
        for checkbox in page.get_by_role("checkbox").all():
            checkbox.check()
        expect(page.locator("#reconciliation")).to_have_text("Bank $44,000 · Ledger $44,000 · Balanced")
        with page.expect_download() as download:
            page.get_by_role("button", name="Export decision brief").click()
        report = json.loads(Path(download.value.path()).read_text())
        assert report["scenario"]["closing"] == 5752000
        assert report["reconciliation"]["difference"] == 0
        assert report["budget"]["variance"] == -1460000
        assert report["incomeStatement"][-1]["operatingProfit"] == 940000
        assert report["decisionSearch"]["policy"]["cost"] == 14
        assert report["challenge"]["met"]
        assert report["reviewedInvoiceIds"] == ["A01"]
        with page.expect_download() as download:
            page.get_by_role("button", name="Download forecast CSV").click()
        with Path(download.value.path()).open(newline="") as stream:
            rows = list(csv.DictReader(stream))
        assert len(rows) == 13
        assert rows[-1]["closing_usd"] == "57520.00"
        assert rows[-1]["baseline_closing_usd"] == "14000.00"
        if screenshots:
            page.locator("#controls").screenshot(path=screenshots / "controls.png")
        page.get_by_role("button", name="Reset scenario").click()
        expect(page.locator("#breaches")).to_have_text("12")
        page.set_viewport_size({"width": 375, "height": 812})
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert page.locator("#preset").evaluate("(button) => getComputedStyle(button).transitionDuration === '0s'")
        if screenshots:
            page.evaluate("scrollTo(0, 0)")
            page.screenshot(path=screenshots / "mobile.png")
        assert not errors, errors
        browser.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--browser", choices=("chromium", "firefox", "webkit"), default="chromium")
    parser.add_argument("--executable")
    parser.add_argument("--url")
    parser.add_argument("--screenshots", type=Path)
    args = parser.parse_args()
    if args.url:
        check(args.url, args.browser, args.executable, args.screenshots)
    else:
        handler = functools.partial(SimpleHTTPRequestHandler, directory=Path(__file__).resolve().parents[1])
        with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
            thread = threading.Thread(target=server.serve_forever, daemon=True)
            thread.start()
            try:
                check(f"http://127.0.0.1:{server.server_port}/", args.browser, args.executable, args.screenshots)
            finally:
                server.shutdown()
                thread.join()
    print("Browser smoke checks passed.")
