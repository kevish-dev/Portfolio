import {readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, renameSync, unlinkSync} from 'node:fs'
import {randomUUID} from 'node:crypto'
import {join} from 'node:path'
import {rpc,supported} from './mcp.mjs'
import {domain} from './catalog.mjs'
import {projects} from './content.mjs'
import {approvedNotes,submitNote} from './guestbook-db.mjs'

const env=process.env
const storage=()=>env.PORTFOLIO_DATA_DIR||'.portfolio-data'
const notesPath=()=>join(storage(),'notes')
const messageFile=id=>join(notesPath(),id+'.json')
export function messages(){
  if(!existsSync(notesPath()))return []
  return readdirSync(notesPath()).filter(file=>file.endsWith('.json')).map(file=>
    JSON.parse(readFileSync(join(notesPath(),file),'utf8'))).sort((a,b)=>b.created.localeCompare(a.created))
}
export function moderate(id,action){
  const entry=messages().find(n=>n.id===id)
  if(!entry)throw Error('Unknown note')
  if(action==='reject')return unlinkSync(messageFile(id))
  if(action!=='approve')throw Error('Choose approve or reject')
  writeFileSync(messageFile(id)+'.tmp',JSON.stringify({...entry,approved:true}))
  renameSync(messageFile(id)+'.tmp',messageFile(id))
}
const timeouts=new Map()
function limited(req){
  const addr=req.socket?.remoteAddress||'local'
  const now=Date.now()
  for(const [k,v] of timeouts)if(v<=now)timeouts.delete(k)
  if(timeouts.has(addr)||timeouts.size>=5000)return true
  timeouts.set(addr,now+60000)
  return false
}
const cache=new Map()
async function cached(key,ttl,fn){
  const existing=cache.get(key)
  if(existing?.until>Date.now())return existing.value
  const value=fn()
  cache.set(key,{until:Date.now()+ttl,value})
  return value
}
const request=(url,options={})=>fetch(url,{signal:AbortSignal.timeout(5000),redirect:'error',...options})
// Sample on demand. Store only timestamps and HTTP outcomes for this process.
const history=new Map()
async function checkSites(){
  const targets=[{name:new URL(domain).hostname,live:domain+'/'},...projects.filter(p=>p.live)]
  const sites=await Promise.all(targets.map(async({name,live:url})=>{
    const t=performance.now()
    try{
      const res=await request(url,{method:'HEAD',redirect:'manual'})
      return {name,url,code:res.status,ms:Math.round(performance.now()-t)}
    }catch{return {name,url,code:null}}
  }))
  const time=Date.now()
  for(const site of sites){
    const samples=(history.get(site.url)||[]).filter(s=>s.time>time-86400000)
    samples.push({time,ok:site.code>=200&&site.code<400})
    history.set(site.url,samples)
    site.samples=samples.length
    site.successes=samples.filter(s=>s.ok).length
  }
  return {sites,checked:new Date(time).toISOString()}
}
const track=t=>t?.type==='track'&&t.external_urls?.spotify?{name:t.name+' · '+t.artists.map(a=>a.name).join(', '),url:t.external_urls.spotify}:null
async function spotify(){
  const {SPOTIFY_CLIENT_ID:id,SPOTIFY_CLIENT_SECRET:secret,SPOTIFY_REFRESH_TOKEN:token}=env
  if(env.SPOTIFY_PUBLIC!=='true'||!id||!secret||!token)return {connected:false}
  const auth=await cached('spotify-token',2700000,async()=>{
    const response=await request('https://accounts.spotify.com/api/token',{method:'POST',headers:{
      Authorization:'Basic '+Buffer.from(id+':'+secret).toString('base64'),'Content-Type':'application/x-www-form-urlencoded'
    },body:new URLSearchParams({grant_type:'refresh_token',refresh_token:token})})
    if(!response.ok)throw Error('Spotify unavailable')
    return (await response.json()).access_token
  })
  async function get(path){
    const res=await request('https://api.spotify.com/v1/me/player/'+path,{headers:{Authorization:'Bearer '+auth}})
    if(!res.ok)throw Error('Spotify unavailable')
    return res.status===204?null:res.json()
  }
  const [now,history]=await Promise.all([get('currently-playing'),get('recently-played?limit=5')])
  return {connected:true,current:now?.is_playing?track(now.item):null,recent:(history?.items||[]).map(s=>track(s.track)).filter(Boolean)}
}
async function views(bump){
  const id=env.HEROCOUNT_ID
  if(id){
    if(!/^[a-zA-Z0-9_-]{1,64}$/.test(id))throw Error('Invalid counter ID')
    const base='https://herocount.kevish.dev/c/'+id
    if(bump){
      const increment=await request(base+'.svg')
      await increment.body?.cancel()
      if(!increment.ok)throw Error('Counter unavailable')
    }
    const res=await request(base+'.json')
    const data=await res.json()
    if(!res.ok||!Number.isSafeInteger(data.count))throw Error('Counter unavailable')
    return {views:data.count,source:'HeroCount · portfolio image requests via this server'}
  }
  if(env.VERCEL==='1')return {views:null,source:'HeroCount is not connected'}
  const path=env.PORTFOLIO_DATA_DIR?join(storage(),'.views'):'.views'
  if(bump)mkdirSync(storage(),{recursive:true})
  const value=Number(existsSync(path)?readFileSync(path,'utf8'):0)+Number(bump)
  if(bump)writeFileSync(path,String(value))
  return {views:value,source:'Local homepage loads · HeroCount is not connected'}
}
async function readJSON(req){
  let raw=''
  for await(const chunk of req){
    raw+=chunk.toString('binary')
    if(raw.length>8192)throw Error('Payload too long')
  }
  return JSON.parse(Buffer.from(raw,'binary').toString('utf8'))
}
export async function api(req,res,path){
  const send=(status,data)=>{
    res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','X-Content-Type-Options':'nosniff','Cache-Control':'no-store','X-Robots-Tag':'noindex'})
    res.end(data===undefined?undefined:JSON.stringify(data))
  }
  try{
    const {origin}=req.headers
    if(path==='/mcp'&&req.headers['mcp-protocol-version']&&!supported.includes(req.headers['mcp-protocol-version']))return send(400,{error:'Unsupported MCP version'})
    if(origin&&![domain,'https://www.kevish.dev',env.PUBLIC_ORIGIN].includes(origin)&&!/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin))return send(403,{error:'Origin not allowed'})
    if(req.headers['sec-fetch-site']==='cross-site'&&req.method==='POST')return send(403,{error:'Forbidden'})
    if(path==='/api/guestbook' && !env.GUESTBOOK_DATABASE_URL && env.VERCEL==='1'){
      if(req.method==='GET')return send(200,{notes:[],enabled:false})
      return send(503,{error:'Guestbook storage unavailable'})
    }
    if(req.method==='GET'){
      if(path==='/api/status')return send(200,await cached('sites',60000,checkSites))
      if(path==='/api/listening')return send(200,await cached('listening',30000,spotify))
      if(path==='/api/visitors')return send(200,await views(false))
      if(path==='/api/guestbook'){
        const notes=env.GUESTBOOK_DATABASE_URL ? await approvedNotes() :
          messages().filter(n=>n.approved).slice(0,100).map(({author,message})=>({author,message}))
        return send(200,{notes})
      }
    }
    if(req.method!=='POST')return send(405,{error:'Method not allowed'})
    if(path==='/api/views')return send(200,await views(true))
    if(!req.headers['content-type']?.startsWith('application/json'))return send(415,{error:'JSON required'})
    let body
    try{body=await readJSON(req)}catch{return send(400,{jsonrpc:'2.0',id:null,error:{code:-32700,message:'Parse error'}})}
    if(path==='/mcp'){
      const start=performance.now()
      const result=rpc(body)
      res.setHeader('Server-Timing','rpc;dur='+(performance.now()-start).toFixed(2)+';desc="JSON-RPC handler"')
      return result===null?send(202):send(200,result)
    }
    if(path==='/api/guestbook'){
      const {author,message}=body||{}
      const valid=(s,max)=>typeof s==='string'&&s.trim()&&s.length<=max&&!/[\x00-\x08\x0b-\x1f\x7f]/.test(s)
      if(!valid(author,48)||!valid(message,500))return send(400,{error:'Invalid guestbook entry'})
      if(env.GUESTBOOK_DATABASE_URL){
        const forwarded=env.VERCEL==='1' && req.headers['x-forwarded-for']
        const address=forwarded ? forwarded.split(',')[0].trim() : req.socket?.remoteAddress || 'local'
        const status=await submitNote(author.trim(),message.trim(),address)
        if(status===429)return send(429,{error:'Please wait one minute'})
        if(status===503)return send(503,{error:'Queue full'})
        return send(202,{pending:true})
      }
      if(limited(req))return send(429,{error:'Please wait one minute'})
      mkdirSync(notesPath(),{recursive:true,mode:0o700})
      if(readdirSync(notesPath()).length>=2000)return send(503,{error:'Queue full'})
      const id=randomUUID()
      writeFileSync(messageFile(id),JSON.stringify({id,author:author.trim(),message:message.trim(),created:new Date().toISOString(),approved:false}),{mode:0o600,flag:'wx'})
      return send(202,{pending:true})
    }
    return send(404,{error:'Unknown route'})
  }catch{return send(503,{error:'Service unavailable'})}
}

