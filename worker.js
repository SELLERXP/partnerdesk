const headers = {'Cache-Control':'private, no-store','X-Frame-Options':'DENY','Referrer-Policy':'same-origin','X-Robots-Tag':'noindex'}
async function collect(route, token) {
  const rows=[]
  for(let cursor='', page=0;page<20;page++) {
    const res=await fetch('https://api.partnerstack.com/api/v2/'+route+'?limit=100'+cursor,{
      headers:{Authorization:'Bearer '+token,Accept:'application/json'},redirect:'error'
    })
    if(!res.ok) return String(res.status)
    const {data}=await res.json()
    for(const x of data.items){
      const name=x.company?.name || x.partnership_key || x.key
      rows.push(route==='partnerships' ? [name,x.link?.url,x.key] : [name,x.reward_status,x.amount,x.currency])
    }
    if(!data.has_more) return [rows,false]
    cursor='&starting_after='+encodeURIComponent(data.items.at(-1).key)
  }
  return [rows,true]
}
export default {
  async fetch(request,env) {
    const url=new URL(request.url)
    if(!env.DESK_PASSWORD || env.DESK_PASSWORD.length<16)
      return new Response('Set DESK_PASSWORD (16+ characters) in Cloudflare Workers secrets and redeploy.',{status:503,headers})
    const login=(error=false)=>new Response(`<!doctype html><html dir=rtl lang=ar><meta charset=utf-8><meta name=viewport content="width=device-width, initial-scale=1"><title>PartnerDesk | الدخول</title>
<style>*{box-sizing:border-box}body{margin:0;min-height:100svh;display:grid;place-items:center;background:#eff4fb;color:#172945;font:17px/1.7 Arial}form{width:min(92vw,410px);padding:32px;border-radius:22px;background:white;box-shadow:0 12px 45px #11245212}strong{color:#254fc9;font-size:24px}input,button{display:block;width:100%;font:inherit;border-radius:10px;border:1px solid #c7d4e5;padding:11px;margin:6px 0 18px}button{background:#254fc9;color:white;cursor:pointer}small{color:#55667a}</style>
<form action="/login" method=post><strong dir=ltr>◈ PartnerDesk</strong><h2>الدخول للوحة التحكم</h2>
${error?'<p role=alert style="color:#ac2434">كلمة السر غير صحيحة. عاود المحاولة.</p>':''}
<label>كلمة السر<input name=password dir=ltr type=password autocomplete=current-password required></label><button>دخول</button><small>استعمل كلمة السر اللي حطيتي فـ Cloudflare فـ DESK_PASSWORD.</small></form></html>`,{status:error?401:200,headers:{...headers,'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'"}})
    const bytes=s=>new TextEncoder().encode(s)
    const hash=s=>crypto.subtle.digest('SHA-256',bytes(s))
    const key=await crypto.subtle.importKey('raw',bytes(env.DESK_PASSWORD),{name:'HMAC',hash:'SHA-256'},false,['sign','verify'])
    const name='__Host-desk'
    const redirect=(value,age)=>new Response(null,{status:303,headers:{...headers,Location:'/', 'Set-Cookie':name+'='+value+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age='+age}})
    if(request.method==='POST'){
      if(request.headers.get('Origin')!==url.origin)return new Response('Forbidden',{status:403})
      if(url.pathname==='/logout')return redirect('',0)
      if(url.pathname==='/login'){
        if(!request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded'))return login(true)
        const pass=new URLSearchParams(await request.text()).get('password')||''
        if(!crypto.subtle.timingSafeEqual(await hash(pass),await hash(env.DESK_PASSWORD)))return login(true)
        const expiry=String(Date.now()+28800000)
        const sig=await crypto.subtle.sign('HMAC',key,bytes('desk:'+expiry))
        return redirect(expiry+'.'+btoa(String.fromCharCode(...new Uint8Array(sig))),28800)
      }
    }
    const match=(request.headers.get('Cookie')||'').match(/(?:^|; *)__Host-desk=(\d{13})\.([A-Za-z0-9+/]{43}=)(?:;|$)/)
    if(!match||Number(match[1])<=Date.now()||!await crypto.subtle.verify('HMAC',key,Uint8Array.from(atob(match[2]),c=>c.charCodeAt(0)),bytes('desk:'+match[1])))
      return request.method==='GET'&&url.pathname==='/'?login():new Response('Sign in',{status:401,headers})
    if(request.method==='GET' && url.pathname==='/'){
      const page=await env.ASSETS.fetch(new Request(url.href))
      return new Response((await page.text()).replace('</header>','<form method="post" action="/logout"><button>خروج</button></form></header>'),{status:page.status,headers:{...headers,'Content-Type':'text/html; charset=utf-8'}})
    }
    if(request.method==='POST' && url.pathname==='/campaign' && request.headers.get('X-Desk')==='sync'){
      if(!env.CAMPAIGN_WEBHOOK?.startsWith('https://'))return new Response(null,{status:503,headers})
      const body=await request.text()
      if(body.length>65000)return new Response(null,{status:413,headers})
      const data=JSON.parse(body)
      if(!Array.isArray(data.drafts)||!data.drafts.length||data.drafts.length>9||!data.drafts.every(p=>['LinkedIn','Facebook','Pinterest','YouTube','TikTok','Instagram','Medium','Substack','SEO'].includes(p.channel)&&typeof p.text==='string'&&typeof p.date==='string'))return new Response(null,{status:400,headers})
      const r=await fetch(env.CAMPAIGN_WEBHOOK,{method:'POST',redirect:'error',headers:{'Content-Type':'application/json'},body})
      return Response.json({ok:r.ok},{status:r.ok?200:502,headers})
    }
    if(request.method==='POST' && request.headers.get('X-Desk')==='sync' && ['/report','/ai'].includes(url.pathname)){
      const body=await request.text()
      if(body.length>8000)return new Response(null,{status:413,headers})
      if(url.pathname==='/ai'){
        if(!env.AI)return new Response(null,{status:503,headers})
        const output=await env.AI.run(env.AI_MODEL||'@cf/meta/llama-3.1-8b-instruct',{messages:[{role:'user',content:body}]})
        return Response.json({response:output.response},{headers})
      }
      if(!env.N8N_URL?.startsWith('https://'))return new Response(null,{status:503,headers})
      const {date,offer,summary}=JSON.parse(body)
      const result=await fetch(env.N8N_URL,{method:'POST',redirect:'error',headers:{'Content-Type':'application/json'},body:JSON.stringify({date,offer,summary})})
      return Response.json({ok:result.ok},{status:result.ok?200:502,headers})
    }
    if(request.method!=='POST'||url.pathname!=='/sync'||request.headers.get('Origin')!==url.origin||request.headers.get('X-Desk')!=='sync')
      return new Response('Forbidden',{status:403,headers})
    const token=(await request.text()).trim()
    if(!token || token.length>4096 || /\s/.test(token))return new Response('Invalid key',{status:400,headers})
    const result={}
    for(const name of ['partnerships','rewards']){
      try{ result[name]=await collect(name,token) }catch{result[name]='API error'}
    }
    return Response.json(result,{headers})
  }
}
