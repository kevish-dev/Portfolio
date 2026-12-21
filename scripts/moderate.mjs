import {messages,moderate} from '../src/library/services.mjs'
import {pendingNotes,moderateNote} from '../src/library/guestbook-db.mjs'

const [action,id]=process.argv.slice(2)
try{
  if(action==='list'){
    const notes=process.env.GUESTBOOK_DATABASE_URL ? await pendingNotes() : messages().filter(n=>!n.approved)
    console.log(JSON.stringify(notes,null,2))
  }else if(['approve','reject'].includes(action)&&id){
    if(process.env.GUESTBOOK_DATABASE_URL)await moderateNote(id,action)
    else moderate(id,action)
    console.log((action==='approve'?'Approved ':'Rejected ')+id)
  }else{
    console.error('Usage: node scripts/moderate.mjs list | approve <id> | reject <id>')
    process.exitCode=1
  }
}catch{
  console.error('Moderation failed. Check the storage configuration and note ID.')
  process.exitCode=1
}
