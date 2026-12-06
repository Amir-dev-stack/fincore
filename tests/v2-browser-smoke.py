"""Browser acceptance for the isolated FINCORE V2 foundation slice."""
import argparse
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import threading

from playwright.sync_api import TimeoutError as PlaywrightTimeoutError, expect, sync_playwright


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
        try:
            page.locator("#world-map path").nth(170).wait_for(state="attached")
        except PlaywrightTimeoutError:
            print("V2 debug page errors:", errors)
            print("V2 debug map status:", page.locator("#map-status").text_content())
            print("V2 debug map paths:", page.locator("#world-map path").count())
            raise
        expect(page.locator("#result-count")).to_contain_text("248")
        expect(page.locator("#taxonomy-tree details")).to_have_count(31)
        expect(page.locator("#taxonomy-tree")).to_contain_text("Companies")
        expect(page.locator("#taxonomy-tree details.foundation")).to_have_count(15)
        page.locator("#taxonomy-tree details").filter(has_text="General / geography").locator("summary").click()
        expect(page.locator("#taxonomy-tree details").filter(has_text="General / geography")).to_contain_text("3 / 3 sourced records available")
        expect(page.locator("#taxonomy-tree details").filter(has_text="UN M49 / ISO classification")).to_contain_text("available")
        expect(page.locator("#taxonomy-tree details").filter(has_text="Natural Earth capital point")).to_contain_text("available")
        expect(page.locator("#ranking-heading")).to_have_text("Global ranking")
        assert page.locator("#ranking-list li").count() > 0
        expect(page.locator("#world-map path")).to_have_count(177)
        expect(page.locator("#map-status")).to_contain_text("of 248")
        assert page.locator("#world-map path[role='button']").count() > 0
        assert page.locator("#world-map path.unjoined[tabindex='0']").count() == 0
        expect(page.locator("#world-map path[aria-current='true']")).to_have_count(1)
        expect(page.locator("#profile h3")).to_have_text("Poland")
        expect(page.locator("#profile")).to_contain_text("9 / 18")
        page.locator("#search").fill("Poland")
        expect(page.locator("#country-results li")).to_have_count(1)
        page.get_by_role("button", name="Poland · POL").click()
        page.locator("#region").select_option("PL-PM")
        expect(page.locator("#region-status")).to_contain_text("Source-backed")
        expect(page.locator("#profile")).to_contain_text("Regional evidence")
        expect(page.locator("#profile")).to_contain_text("2,358,409")
        page.locator("#period").select_option("2024")
        expect(page.locator("#taxonomy-tree details").filter(has_text="Demography")).to_contain_text("3 / 3 indicators available")
        expect(page.locator("#taxonomy-tree details").filter(has_text="Labor market")).to_contain_text("2 / 2 indicators available")
        expect(page.locator("#taxonomy-tree details").filter(has_text="Trade")).to_contain_text("1 / 1 indicators available")
        expect(page.locator("#taxonomy-tree details").filter(has_text="Technology")).to_contain_text("1 / 1 indicators available")
        expect(page.locator("#taxonomy-tree details").filter(has_text="Health")).to_contain_text("2 / 2 indicators available")
        expect(page.locator("#taxonomy-tree details").filter(has_text="Environment")).to_contain_text("2 / 2 indicators available")
        expect(page.locator("#taxonomy-tree details").filter(has_text="Tourism")).to_contain_text("3 / 3 sourced records available")
        expect(page.locator("#taxonomy-tree details").filter(has_text="Tourism")).to_contain_text("Bed places / 1,000 residents · available")
        expect(page.locator("#taxonomy-tree details").filter(has_text="Infrastructure")).to_contain_text("Registered passenger cars / 1,000 residents · available")
        expect(page.locator("#taxonomy-tree details").filter(has_text="Historical data")).to_contain_text("15 / 18 indicators available")
        page.locator("#region").select_option("POL")
        page.locator("#indicator").select_option("unemployment")
        page.locator("#period").select_option("2020")
        expect(page.locator("#profile-updated")).to_contain_text("2020")
        page.get_by_role("button", name="Chart", exact=True).click()
        assert page.locator("#view-chart-panel svg rect").count() >= 1
        expect(page.locator("#view-chart-panel .history-table tbody tr")).to_have_count(6)
        page.get_by_role("button", name="Table", exact=True).click()
        expect(page.locator("#view-table-panel table")).to_be_visible()
        expect(page.locator("#view-table-panel table caption")).to_be_visible()
        page.get_by_role("button", name="Text", exact=True).click()
        expect(page.locator("#view-text-panel")).to_contain_text("Unemployment")
        page.locator("#period").select_option("2025")
        page.locator("#indicator").select_option("gdpPerCapita")
        assert page.locator("#world-map path[aria-label*='USD / person']").count() > 0
        page.locator("#indicator").select_option("population")
        assert page.locator("#world-map path[aria-label*='persons']").count() > 0
        page.locator("#period").select_option("2024")
        page.locator("#indicator").select_option("lifeExpectancy")
        assert page.locator("#world-map path[aria-label*='years']").count() > 0
        page.locator("#period").select_option("2025")
        page.locator("#indicator").select_option("unemployment")
        page.get_by_role("button", name="Report", exact=True).click()
        expect(page.locator("#view-report-panel table")).to_be_visible()
        expect(page.locator("#view-report-panel")).to_contain_text("Investor evidence brief")
        page.locator("#region").select_option("PL-PM")
        expect(page.locator("#view-report-panel")).to_contain_text("nights / 1,000 residents")
        expect(page.locator("#view-report-panel")).to_contain_text("cars / 1,000 residents")
        expect(page.locator("#studio-panel")).to_contain_text("Dashboard and report studio")
        expect(page.locator("#studio-panel .studio-line")).to_have_count(1)
        page.locator("#studio-add-select").select_option("scatter")
        page.locator("#studio-add").click()
        expect(page.locator("#studio-panel")).to_contain_text("Selected visualizations: 5 / 12")
        expect(page.locator("#studio-panel")).to_contain_text("Renderer staged")
        page.locator("#studio-add-select").select_option("gauge")
        page.locator("#studio-add").click()
        expect(page.locator("#studio-panel")).to_contain_text("Selected visualizations: 6 / 12")
        expect(page.locator("#studio-panel .studio-kpi")).to_have_count(1)
        page.locator("#studio-add-select").select_option("multi-line")
        page.locator("#studio-add").click()
        expect(page.locator("#studio-panel")).to_contain_text("Selected visualizations: 7 / 12")
        expect(page.locator("#studio-panel .studio-multiline")).to_have_count(1)
        page.locator("#studio-add-select").select_option("area")
        page.locator("#studio-add").click()
        expect(page.locator("#studio-panel")).to_contain_text("Selected visualizations: 8 / 12")
        expect(page.locator("#studio-panel .studio-area")).to_have_count(1)
        with page.expect_download() as download:
            page.locator("#studio-export").click()
        assert download.value.suggested_filename.endswith("studio-layout.json")
        page.locator("#compare-country").select_option("DEU")
        page.get_by_role("button", name="Add peer").click()
        expect(page.locator("#comparison-list")).to_contain_text("Germany")
        page.locator("#studio-add-select").select_option("donut")
        page.locator("#studio-add").click()
        expect(page.locator("#studio-panel")).to_contain_text("Selected visualizations: 9 / 12")
        expect(page.locator("#studio-panel .studio-donut")).to_have_count(1)
        page.locator("#studio-add-select").select_option("lollipop")
        page.locator("#studio-add").click()
        expect(page.locator("#studio-panel")).to_contain_text("Selected visualizations: 10 / 12")
        expect(page.locator("#studio-panel .studio-lollipop")).to_have_count(1)
        page.locator("#studio-add-select").select_option("histogram")
        page.locator("#studio-add").click()
        expect(page.locator("#studio-panel")).to_contain_text("Selected visualizations: 11 / 12")
        expect(page.locator("#studio-panel .studio-histogram")).to_have_count(1)
        with page.expect_download() as download:
            page.get_by_role("button", name="Export CSV").click()
        assert download.value.suggested_filename.endswith(".csv")
        with page.expect_download() as download:
            page.get_by_role("button", name="Export JSON").click()
        assert download.value.suggested_filename.endswith(".json")
        with page.expect_download() as download:
            page.get_by_role("button", name="Export report JSON").click()
        assert download.value.suggested_filename.endswith("investor-report.json")
        page.locator("#locale-pl").click()
        expect(page.locator("html")).to_have_attribute("lang", "pl")
        expect(page.locator("#hero-title")).to_have_text("Zobacz sygnały kryjące się za krajem.")
        expect(page.locator("nav [data-nav='explore']")).to_have_text("Eksploruj")
        expect(page.locator("#profile h3")).to_have_text("Polska")
        expect(page.locator("#region option").nth(1)).to_have_text("Województwo pomorskie")
        page.locator("#locale-en").click()
        expect(page.locator("html")).to_have_attribute("lang", "en")
        page.locator("#world-map path").first.focus()
        page.keyboard.press("Enter")
        page.set_viewport_size({"width": 375, "height": 812})
        assert page.viewport_size["width"] == 375
        if screenshots:
            screenshots.mkdir(parents=True, exist_ok=True)
            page.screenshot(path=screenshots / "v2-mobile.png", full_page=True)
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
        check(args.url.rstrip("/") + "/v2/", args.browser, args.executable, args.screenshots)
    else:
        handler = functools.partial(SimpleHTTPRequestHandler, directory=Path(__file__).resolve().parents[1])
        with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
            thread = threading.Thread(target=server.serve_forever, daemon=True)
            thread.start()
            try:
                check(f"http://127.0.0.1:{server.server_port}/v2/", args.browser, args.executable, args.screenshots)
            finally:
                server.shutdown()
                thread.join()
    print("V2 browser smoke checks passed.")
