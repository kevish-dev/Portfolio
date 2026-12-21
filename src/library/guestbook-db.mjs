import {createHash} from 'node:crypto'
import {Pool} from 'pg'

let pool
function database(){
  if(pool)return pool
  const url=new URL(process.env.GUESTBOOK_DATABASE_URL)
  if(!['postgres:','postgresql:'].includes(url.protocol))throw Error('Invalid database URL')
  const local=['localhost','127.0.0.1','[::1]'].includes(url.hostname)
  // Only local development may use a Unix socket or an unencrypted connection.
  const socket=local && url.searchParams.get('host')
  if(socket && !socket.startsWith('/'))throw Error('Invalid socket path')
  pool=new Pool({
    host:socket || url.hostname.replace(/^\[|\]$/g,''),
    port:Number(url.port || 5432),
    database:decodeURIComponent(url.pathname.slice(1)),
    user:decodeURIComponent(url.username),
    password:decodeURIComponent(url.password),
    ssl:local ? false : {rejectUnauthorized:true},
    max:2, connectionTimeoutMillis:5000, idleTimeoutMillis:10000, allowExitOnIdle:true
  })
  pool.on('error',()=>console.error('Guestbook database connection interrupted.'))
  return pool
}

export async function transaction(work){
  const client=await database().connect()
  let discard=false
  try{
    await client.query('BEGIN')
    await client.query("SET LOCAL statement_timeout = '5s'")
    const result=await work(client)
    await client.query('COMMIT')
    return result
  }catch(error){
    try{await client.query('ROLLBACK')}catch{discard=true}
    throw error
  }finally{
    client.release(discard)
  }
}

export async function approvedNotes(){
  const result=await database().query(
    'SELECT author, message FROM portfolio.guestbook_entries WHERE approved ORDER BY created DESC LIMIT 100')
  return result.rows
}

export async function pendingNotes(){
  const result=await database().query(
    'SELECT id, author, message, created FROM portfolio.guestbook_entries WHERE NOT approved ORDER BY created DESC')
  return result.rows
}

export async function moderateNote(id,action){
  if(!['approve','reject'].includes(action))throw Error('Unknown action')
  const query=action==='approve'
    ? 'UPDATE portfolio.guestbook_entries SET approved=true WHERE id=$1'
    : 'DELETE FROM portfolio.guestbook_entries WHERE id=$1'
  const result=await database().query(query,[id])
  if(!result.rowCount)throw Error('Unknown note')
}

export async function submitNote(author,message,address){
  const visitor=createHash('sha256').update(address).digest('hex')
  return transaction(async client=>{
    // Serialize submissions across instances so the queue cap and cooldown are atomic.
    await client.query('LOCK TABLE portfolio.rate_limits IN SHARE ROW EXCLUSIVE MODE')
    await client.query('DELETE FROM portfolio.rate_limits WHERE expires_at <= clock_timestamp()')
    const recent=await client.query('SELECT 1 FROM portfolio.rate_limits WHERE visitor_hash=$1',[visitor])
    if(recent.rowCount)return 429
    const capacity=await client.query('SELECT count(*) >= 2000 AS full FROM portfolio.guestbook_entries')
    if(capacity.rows[0].full)return 503
    await client.query("INSERT INTO portfolio.rate_limits VALUES ($1,clock_timestamp()+interval '1 minute')",[visitor])
    await client.query('INSERT INTO portfolio.guestbook_entries (author,message) VALUES ($1,$2)',[author,message])
    return 202
  })
}
