from browser_setup import browser
from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
 b=browser(p)
 for secure in [False,True]:
  t=b.new_page(viewport={'width':360,'height':780});t.set_default_timeout(3500)
  errors=[];sent=[]
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.route('https://test.local/',lambda r:r.fulfill(path=('pages' if secure else 'docs')+'/index.html',content_type='text/html'))
  t.route('https://hn.algolia.com/**',lambda r:r.fulfill(json={'hits':[{'objectID':'123','title':'Need a tool'}]},headers={'Access-Control-Allow-Origin':'*'}))
  def hook(r):
   sent.append(r.request.post_data_json)
   r.fulfill(json={'ok':True})
  t.route('https://test.local/campaign',hook)
  t.goto('https://test.local/')
  c=lambda x:t.click('#'+x)
  for k in ['name','topic','who','source','link','feature','limit','example']:t.fill('#f'+k,'https://example.org/'+k if k in ['source','link'] else 'test '+k)
  c('launch');assert not t.locator('#review').count()
  t.select_option('#approval',index=2);c('launch');t.wait_for_selector('text=Ask HN • +1')
  assert t.locator('#review option').count()==13
  assert t.evaluate('document.documentElement.scrollWidth<=360')
  t.select_option('#review',index=2);c('approve');t.select_option('#review',index=2);t.fill('#postText','Edited')
  assert not sent
  c('approve')
  with t.expect_download() as d:c('pack')
  assert json.loads(d.value.path().read_text())['drafts'][0]['text']=='Edited'
  if secure:
   t.once('dialog',lambda d:d.dismiss());c('queue');assert not sent
   t.once('dialog',lambda d:d.accept());c('queue');t.wait_for_selector('text=n8n ✓ LinkedIn');assert len(sent)==1
  else:
   # A frame timestamp can precede performance.now() at recording start.
   t.evaluate('''() => {
     const raf = window.requestAnimationFrame.bind(window);
     window.requestAnimationFrame = cb => {
       if (!document.querySelector("#movie")?.disabled) return raf(cb);
       window.requestAnimationFrame = raf;
       window.earlyFrame = true;
       return raf(() => cb(0));
     };
   }''')
   with t.expect_download(timeout=60000) as d:c('movie')
   assert t.evaluate('window.earlyFrame')
   assert d.value.suggested_filename.endswith('.webm')
   assert d.value.path().stat().st_size>10000
  c('landing');assert 'practical test' in t.input_value('#article')
  c('n8');assert t.locator('[type=checkbox]').count()==30
  t.wait_for_selector('body[aria-busy=true]',state="detached");t.reload();c('n2');t.wait_for_selector('#review')
  assert not errors,errors
  print('OK',secure)
