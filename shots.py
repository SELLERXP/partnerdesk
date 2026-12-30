from browser_setup import browser
from playwright.sync_api import sync_playwright
import os
os.makedirs("images",exist_ok=True)
import http.server,threading,functools
with http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(http.server.SimpleHTTPRequestHandler,directory="docs")) as server,sync_playwright() as p:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    b=browser(p)
    for lang, width in [(0,1280),(2,390)]:
        t=b.new_page(viewport={'width':width,'height':920})
        t.set_default_timeout(3500)
        t.goto("http://127.0.0.1:"+str(server.server_port))
        t.select_option('#lang',index=lang)
        t.click('#sample')
        t.wait_for_selector('#bars')
        t.screenshot(path=f'images/demo-{width}.png')
        print(t.title(), t.evaluate('document.documentElement.scrollWidth'))
