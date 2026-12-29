const headers = {'Cache-Control':'private, no-store','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer','X-Robots-Tag':'noindex'}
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
    const expected='Basic '+btoa('admin:'+Array.from(new TextEncoder().encode(env.DESK_PASSWORD),b=>String.fromCharCode(b)).join(''))
    const actual=request.headers.get('Authorization')||''
    const hash=s=>crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))
    if(!crypto.subtle.timingSafeEqual(await hash(actual),await hash(expected)))
      return new Response('Sign in',{status:401,headers:{...headers,'WWW-Authenticate':'Basic realm="PartnerDesk", charset="UTF-8"'}})
    if(request.method==='GET' && url.pathname==='/'){
      const page=await env.ASSETS.fetch(new Request(url.href))
      return new Response(page.body,{status:page.status,headers:{...headers,'Content-Type':'text/html; charset=utf-8'}})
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
