import {readFileSync} from 'node:fs'
import {transaction} from '../src/library/guestbook-db.mjs'

const migration=readFileSync(new URL('../migrations/001_guestbook.sql',import.meta.url),'utf8')
let stage='connecting to PostgreSQL'
try{
  if(!process.env.GUESTBOOK_DATABASE_URL)throw Error()
  const installed=await transaction(async client=>{
    stage='checking schema ownership and version'
    await client.query("SELECT pg_advisory_xact_lock(hashtext('kevishdotdev.guestbook.setup'))")
    const schema=await client.query(`
      SELECT obj_description(oid,'pg_namespace') AS version,
             nspowner = current_user::regrole AS owned
      FROM pg_namespace WHERE nspname='portfolio'`)
    if(schema.rowCount){
      const {version,owned}=schema.rows[0]
      if(!owned || version!=='kevishdotdev guestbook v1')throw Error()
    }else{
      stage='creating the private schema'
      await client.query(migration)
    }
    stage='verifying permissions, row security and moderation'
    const tables=await client.query(`
      SELECT relrowsecurity, relowner=current_user::regrole AS owned
      FROM pg_class WHERE relnamespace='portfolio'::regnamespace
      AND relname IN ('guestbook_entries','rate_limits') AND relkind='r'`)
    if(tables.rowCount!==2 || tables.rows.some(row=>!row.relrowsecurity||!row.owned))throw Error()
    const exposed=await client.query(`
      SELECT 1 FROM pg_roles
      WHERE rolname IN ('anon','authenticated','service_role')
      AND has_schema_privilege(oid,'portfolio','USAGE')`)
    if(exposed.rowCount)throw Error()
    await client.query('SAVEPOINT check_guestbook')
    const note=await client.query(`
      INSERT INTO portfolio.guestbook_entries (author,message)
      VALUES ('Setup','Verification') RETURNING id,approved`)
    const {id,approved}=note.rows[0]
    if(approved!==false)throw Error()
    await client.query("INSERT INTO portfolio.rate_limits VALUES ($1,now())",[id])
    await client.query('UPDATE portfolio.guestbook_entries SET approved=true WHERE id=$1',[id])
    const removed=await client.query('DELETE FROM portfolio.guestbook_entries WHERE id=$1 AND approved',[id])
    if(removed.rowCount!==1)throw Error()
    await client.query('ROLLBACK TO SAVEPOINT check_guestbook')
    return !schema.rowCount
  })
  console.log(installed?'Guestbook schema created and verified.':'Existing guestbook schema verified.')
}catch(error){
  const code=/^[A-Z0-9_]{3,50}$/.test(error.code) ? ' ('+error.code+')' : ''
  console.error('Guestbook setup failed while '+stage+code+'.')
  process.exitCode=1
}
