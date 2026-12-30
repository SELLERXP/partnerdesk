from browser_setup import browser
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=browser(p)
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
 c('n8');assert t.locator('[type=checkbox]').count()==30;c('t0');t.wait_for_selector('body[aria-busy=true]',state="detached");t.reload();c('n8');assert t.is_checked('#t0')
 t.set_viewport_size(dict(width=360,height=780))
 for l in range(3):
  t.select_option('#lang',index=l)
  for j in range(12):
   c('n'+str(j));assert t.evaluate('document.documentElement.scrollWidth<=360'),(j,l)
 assert not errors,errors
 print('OK')
 c('n1');f('network','My Network');c('add');f('network','Impact');f('currency','EUR');t.select_option('#dz',index=1);c('n9')
 for count in range(2):
  t.set_input_files('#csv',dict(name='data.csv',mimeType='text/csv',buffer=b'day;channel;paid;currency\n2026-05-01;Email;12;EUR\n2026-05-01;Email;3;EUR\n2026-05-01;Other;80;USD'))
  c('inspect')
  if count==0:c('acceptCSV')
  else:assert not t.locator('#acceptCSV').count()
 c('n11');s=t.inner_text('#view');assert 'EUR 15.00' in s and 'USD 10.00' in s and 'My Network' in s,s
 t.wait_for_selector('body[aria-busy=true]',state="detached");t.reload();c('n11');assert 'EUR 15.00' in t.inner_text('#view')
 assert not errors,errors
 print('Multi OK')
