from browser_setup import browser
from playwright.sync_api import sync_playwright
import http.server,threading,functools
with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory='docs')) as server,sync_playwright() as p:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 b=browser(p)
 t=b.new_page();t.set_default_timeout(4500)
 t.goto('http://127.0.0.1:'+str(server.server_port));c=lambda x:t.click('#'+x)
 t.fill('#flink','https://example.org/?ref=123');t.fill('#sourceTag','test');c('createTag')
 assert 'ref=123&utm_source=test' in t.inner_text('#tags')
 c('n9');t.fill('#expense','3');t.fill('#paid','9');c('record');c('n0');assert '200.00%' in t.inner_text('#view')
 c('n4');t.fill('#need','=2+2');t.fill('#url','https://example.org');c('insert')
 with t.expect_download() as d:c('downloadCSV')
 assert "'=2+2" in d.value.path().read_text()
 t.click('#list details summary');t.fill('#note0','First');c('noteAdd0');assert 'First' in t.text_content('#list')
 c('n10');t.fill('#phrase','sample for test only')
 with t.expect_download() as d:c('encrypt')
 t.fill('#phrase','sample for test only');t.set_input_files('#restore',d.value.path());t.wait_for_selector('#fname');assert t.locator('#offers option').count()==2
 t.wait_for_function('navigator.serviceWorker.controller!==null');t.context.set_offline(True);t.wait_for_selector('body[aria-busy=true]',state="detached");t.reload();t.wait_for_selector('#n1')
 print('Features OK')
