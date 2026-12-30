import w from './worker.js'
import {timingSafeEqual,randomUUID} from 'node:crypto'
import assert from 'node:assert/strict'
crypto.subtle.timingSafeEqual=timingSafeEqual
const origin='https://test.local'
let count=0
const env={SESSION_SECRET:randomUUID(),DESK_PASSWORD:randomUUID(),LOGIN_LIMIT:{limit:()=>({success:++count<=5})},ASSETS:{fetch:()=>new Response('<script></script></header>')}}
const headers={origin,'X-Desk':'sync'}
const req=(path='/',body)=>w.fetch(new Request(origin+path,{method:body?'POST':'GET',body,headers}),env)
for(const lang of ['en','ar','fr'])assert.match(await (await req('/?lang='+lang)).text(),new RegExp('lang='+lang))
assert.equal((await req('/bad')).status,404)
assert.equal((await req('/sync')).status,405)
assert.equal((await req('/sync','x')).status,401)
const login=()=>req('/login',new URLSearchParams({password:env.DESK_PASSWORD}))
headers.Cookie=(await login()).headers.get('set-cookie').split(';')[0]
assert.match((await req()).headers.get('Content-Security-Policy'),/nonce-/)
assert.equal((await req('/sync',' ')).status,400)
env.N8N_URL=origin
assert.equal((await req('/report','{')).status,400)
env.SESSION_EPOCH='1'
assert.equal((await req('/sync','x')).status,401)
for(let j=0;j<4;j++)await login()
assert.equal((await login()).status,429)
console.log('Worker OK')
assert.equal((await req('/sync')).headers.get('allow'),'POST')
assert.equal((await req('/bad')).headers.get('x-content-type-options'),'nosniff')
env.LOGIN_LIMIT.limit=()=>{throw Error('private detail')}
const failure=await login()
assert.equal(failure.status,500)
assert.doesNotMatch(await failure.text(),/private detail/)
