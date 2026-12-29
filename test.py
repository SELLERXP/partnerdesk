from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 t=b.new_page();t.set_default_timeout(2200);errors=[];t.on('pageerror',lambda e:errors.append(str(e)))
 t.route('https://test.local/**',lambda r:r.fulfill(path='docs/index.html',content_type='text/html'))
 t.goto('https://test.local/');c=lambda x:t.click('#'+x);f=lambda k,v:t.fill('#'+k,v)
 for k in ['name','topic','who','source','link','feature','limit','example']:f('f'+k,'https://example.org/'+k if k in ['source','link'] else 'test '+k)
 c('build');assert t.locator('details').count()==13;c('n4')
 for _ in range(2):
  f('url','https://example.org/');f('need','need to buy today');c('insert')
 assert t.locator('#list .line').count()==1;c('respond0');assert 'buy today' in t.input_value('#copy')
 c('n9');f('clicks','50');f('paid','10');c('record');assert '0.20' in t.inner_text('#view')
 c('n7');c('write')
 with t.expect_download() as dl:c('html')
 assert 'sponsored' in dl.value.path().read_text()
 c('n8');assert t.locator('[type=checkbox]').count()==30;c('t0');t.reload();c('n8');assert t.is_checked('#t0')
 t.set_viewport_size(dict(width=360,height=780))
 for l in range(3):
  t.select_option('#lang',index=l)
  for j in range(11):
   c('n'+str(j));assert t.evaluate('document.documentElement.scrollWidth<=360'),(j,l)
 assert not errors,errors
 print('OK')
