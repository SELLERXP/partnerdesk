from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 t=b.new_page(viewport={'width':360,'height':800});t.set_default_timeout(3000)
 t.route('https://test.local/**',lambda r:r.fulfill(path='docs/index.html',content_type='text/html'))
 t.goto('https://test.local/');t.focus('#sample');t.keyboard.press('Enter');t.click('#n4');t.fill('#list input[type=search]','zzz');assert not t.locator('#list .line').is_visible()
 t.click('#n1');t.click('#clearSample');t.click('#yes');assert t.locator('#offers option').count()==1
 print('UI OK')
