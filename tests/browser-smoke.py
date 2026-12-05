"""Optional: install Playwright and Chromium in an approved environment. Run from repository root."""
import json, subprocess, time
from pathlib import Path
from playwright.sync_api import sync_playwright
server = subprocess.Popen(['python', '-m', 'http.server', '8765', '--bind', '127.0.0.1'])
try:
    time.sleep(1)
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={'width': 1440, 'height': 900}, accept_downloads=True)
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto('http://127.0.0.1:8765/')
        page.wait_for_function("document.querySelector('#breaches').textContent === '12'")
        for key, value in [('collections', 40), ('cost', 20), ('deferral', 30)]:
            page.locator('#' + key).evaluate('(e,v)=>{e.value=v;e.dispatchEvent(new Event("input",{bubbles:true}));}', value)
        assert page.locator('#breaches').inner_text() == '0'
        assert page.locator('#deferred').inner_text() == '$10,200'
        assert page.locator('#close').inner_text() == '$71,800'
        page.get_by_role('button', name='Mark reviewed: A01 Northline Logistics').click()
        assert '1 reviewed' in page.locator('#audit-summary').inner_text()
        with page.expect_download() as dl:
            page.get_by_role('button', name='Export decision brief').click()
        data = json.loads(Path(dl.value.path()).read_text())
        assert data['scenario']['closing'] == 7180000
        assert data['reviewedInvoiceIds'] == ['A01']
        page.get_by_role('button', name='Reset scenario').click()
        assert page.locator('#breaches').inner_text() == '12'
        page.set_viewport_size({'width': 375, 'height': 812})
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert not errors, errors
        browser.close()
        print('Browser smoke checks passed.')
finally:
    server.terminate()
    server.wait()
