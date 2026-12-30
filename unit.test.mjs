import {test} from 'node:test'
import assert from 'node:assert/strict'
import {migrate,unpack} from './src/storage.js'
import {totals,tagged} from './src/finance.js'
import {parseCSV,safeCSV} from './src/csv.js'
import {translate} from './src/i18n.js'
test('Preserve differing legacy rows and deduplicate exact copies',()=>{
 const result=migrate({partnerdesk1:'[{"name":"a"}]',pdStudio3:'[{"name":"a"},{"name":"b"}]',partnerdeskOffline1:'[{"name":"c"}]'})
 assert.equal(result.length,3);assert.equal(new Set(result.map(x=>x.id)).size,3)
 assert.throws(()=>unpack('{"schemaVersion":99}'))
 assert.throws(()=>unpack('[{"leads":[{"url":"javascript:alert(1)"}]}]'))
})
test('Accounting and tracking',()=>{
 assert.equal(totals([]).roi,null)
 assert.deepEqual(totals([{paid:45,expense:15,clicks:200,sales:4}]),{paid:45,expense:15,net:30,roi:200,clicks:200,conversion:2})
 assert.equal(new URL(tagged('https://example.org/?ref=ok','search','link','x')).searchParams.get('ref'),'ok')
 assert.throws(()=>tagged('javascript:alert(1)'))
})
test('CSV and localization',()=>{
 for(let v of ['=1',' +2','-3','@sum','\t1'])assert.ok(safeCSV(v).startsWith('"\''))
 assert.deepEqual(parseCSV('day;channel\n1;"x;y"')[1],['1','x;y'])
 assert.equal(translate('clicks',2),'Clics')
})
