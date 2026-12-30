"""Run on browsers whose policy permits file URLs, including CI Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_setup import browser

with sync_playwright() as p:
    b = browser(p)
    context = b.new_context(offline=True)
    page = context.new_page()
    page.set_default_timeout(6000)
    page.goto(Path('docs/index.html').resolve().as_uri())
    page.click('#sample')
    page.wait_for_selector('#bars')
    page.wait_for_function("""async () => {
        const db = await new Promise((resolve, reject) => {
            const req = indexedDB.open('partnerdesk-v4');
            req.onsuccess = () => resolve(req.result);
            req.onerror = reject;
        });
        return new Promise(resolve => {
            const req = db.transaction('data').objectStore('data').get('current');
            req.onsuccess = () => {
                db.close();
                resolve(JSON.parse(req.result || '{}').offers?.some(o => o.demo));
            };
        });
    }""")
    page.reload()
    page.wait_for_selector('#offers option', state='attached')
    assert page.locator('#offers option').count() == 2
    b.close()
    print('Standalone OK')
