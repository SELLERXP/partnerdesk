from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 t=b.new_page();t.set_default_timeout(3000)
 t.route('https://test.local/**',lambda r:r.fulfill(path='docs/index.html',content_type='text/html'))
 t.add_init_script("""if(!localStorage.pdStudio3){localStorage.clear();['pdStudio3','partnerdesk1','partnerdeskOffline1'].forEach(name=>localStorage[name]=JSON.stringify([{name}]))}""");t.goto('https://test.local/');t.wait_for_selector('#n1')
 c=lambda s:t.click('#'+s)
 assert t.locator('#offers option').count()==3
 assert t.evaluate("!!localStorage.pdStudio3")
 c('n9');t.fill('#day','2026-02-01');t.fill('#paid','12');c('record');c('edit0');t.fill('#day','2026-02-02');t.select_option('#channel',index=3);c('record');assert t.locator('[id^=edit]').count()==1
 def delete(id):
  c(id);c('cancel');c(id);c('yes');assert not t.locator('#'+id).count() if id!='removeOffer' else t.locator('#offers option').count()==2
  c('undo');assert t.locator('#'+id).count()
 delete('delLog0');c('n4');t.fill('#url','https://example.org');t.fill('#need','<img onerror=alert(1)>');c('insert');assert not t.locator('img').count();delete('delLead0');c('n1');delete('removeOffer');c('n1');t.fill('#fname','snapshot')
 print('Data OK')
 t.evaluate('''new Promise(resolve=>{let r=indexedDB.open("partnerdesk-v4");r.onsuccess=()=>{let tx=r.result.transaction("data","readwrite");tx.objectStore("data").put("{","current");tx.oncomplete=resolve}})''');t.reload()
 with t.expect_download() as down:c('raw')
 assert 'current' in down.value.path().read_text()
 c('recover');t.wait_for_selector('#n1');assert t.locator('#offers option').count()==3
