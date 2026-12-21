import files from '../generated/resources.mjs'
import {train} from '../../public/model.mjs'
import {corpus} from './search.mjs'
import {domain} from './catalog.mjs'

const rank=train(corpus())
const resources=[
  ['resume','résumé','resume.json'],['profile','profile','profile.json'],
  ['projects','projects','projects.json'],['contact','contact','contact.json'],
  ['context','professional context','context.md']
].map(([id,title,file])=>({uri:'portfolio://'+id,name:'Kevish Sewliya · '+title,
  mimeType:file.endsWith('.json')?'application/json':'text/markdown',file}))
const tools=[{name:'search_portfolio',description:'Search public portfolio excerpts with canonical URLs.',
  inputSchema:{type:'object',properties:{query:{type:'string',minLength:1,maxLength:400}},required:['query'],additionalProperties:false},
  annotations:{readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false}}]
export const supported=['2025-11-25','2025-06-18','2025-03-26']
export function rpc(request){
  const {id,method,params}=request??{}
  const envelope={jsonrpc:'2.0',id:id??null}
  const error=(code,message)=>({...envelope,error:{code,message}})
  if(!request||request.jsonrpc!=='2.0'||typeof method!=='string'||(id!==undefined&&!['string','number'].includes(typeof id)))return error(-32600,'Invalid Request')
  if(id===undefined)return null
  let result
  switch(method){
    case 'initialize':
      result={protocolVersion:supported.includes(params?.protocolVersion)?params.protocolVersion:supported[0],
        serverInfo:{name:'kevish-portfolio',version:'1.0.0'},capabilities:{tools:{},resources:{}}}
      break
    case 'ping':result={};break
    case 'resources/templates/list':result={resourceTemplates:[]};break
    case 'resources/list':result={resources:resources.map(({file,...fields})=>fields)};break
    case 'resources/read':{
      const entry=resources.find(r=>r.uri===params?.uri)
      if(!entry)return error(-32002,'Unknown resource')
      result={contents:[{uri:entry.uri,mimeType:entry.mimeType,text:files[entry.file]}]}
      break
    }
    case 'tools/list':result={tools};break
    case 'tools/call':{
      const q=params?.arguments?.query
      if(params?.name!==tools[0].name||typeof q!=='string'||!q.trim()||q.length>400||Object.keys(params.arguments).length!==1)return error(-32602,'Expected search_portfolio with a query')
      const matches=rank(q).map(r=>({title:r.title,url:domain+'/'+r.path.replace(/\/$/,''),text:r.text}))
      result={content:[{type:'text',text:JSON.stringify(matches)}]}
      break
    }
    default:return error(-32601,'Method not found')
  }
  return {...envelope,result}
}
