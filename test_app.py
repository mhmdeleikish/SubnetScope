from pathlib import Path
import os
from playwright.sync_api import sync_playwright

with sync_playwright() as engine:
    browser = engine.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    page = browser.new_page(viewport={"width": 1240, "height": 850})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(Path(__file__).with_name("index.html").as_uri())
    result = page.locator("#result")
    assert result.inner_text() and not page.locator("#error").inner_text()
    if os.getenv("MAKE_PREVIEW"):
        page.screenshot(path=str(Path(__file__).with_name("preview.png")), full_page=True)
    assert "192.168.10.191" in result.inner_text()
    page.click("#next")
    assert "192.168.10.192/26" in result.inner_text()
    for prefix, answer in [(0,"4,294,967,294"),(31,"Point-to-point"),(32,"Single host")]:
        page.fill("#bits", str(prefix))
        assert answer in result.inner_text()
    page.fill("#ip","999.0.0.1")
    assert page.locator("#error").inner_text()
    page.reload()
    page.set_viewport_size({"width": 390, "height": 844})
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    assert not errors, errors
    browser.close()
    print("PASS", Path(__file__).parent.name)
