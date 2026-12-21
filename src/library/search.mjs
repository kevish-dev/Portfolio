import {pages,questions,posts,paths,indexable} from './catalog.mjs'
import {projects,work,community,education} from './content.mjs'
import {paragraphs} from './lab.mjs'

const areas={
  'Native macOS':['unchartedos','carpet-studio','internals','Article'],
  'Open source':['dcode','OpenSource','leadership','herocount'],
  'Backend':['peersupport','hangover-trails','dcode','herocount','Experience'],
  'AI':['gdmi','OCR','Experience'],
  'Python':['context-portal','OCR','Experience'], 'Django':['OCR','Experience'],
  'OCR':['OCR','gdmi'],'Payments':['hangover-trails','peersupport','Experience'],
  'Redis':['herocount','Counter'], 'SQL':['hangover-trails','love-leetcode','peersupport'],
  'Next.js':['peersupport','love-leetcode'],'Node.js':['dcode','hangover-trails','herocount'],
  'TypeScript':['gdmi','stack'],'React':['gdmi','health-up','neutron-2025','dcode','hangover-trails'],
  'MongoDB':['dcode','Batch'],'PostgreSQL':['peersupport','love-leetcode','hangover-trails'],
  'Swift':['unchartedos','Article'],'Docker':['stack','Resume'],'DevOps':['Experience','hangover-trails'],
  'Leadership':['leadership','dcode','neutron-2025'],'Testing':['proof','mips-memory']
}
for(const p of projects)for(const tag of p.tags){
  const group=areas[tag]??=[]
  if(!group.includes(p.slug))group.push(p.slug)
}
export const nodes=Object.fromEntries(Object.entries(areas).filter(([,keys])=>keys.length).map(([area,keys])=>
  [area,keys.map(k=>({name:pages[k].project?.name||({Article:'Audio timing',OpenSource:'Open source',Batch:'Tracking PRs',OCR:'Academic OCR',Experience:'Experience',stack:'Stack',proof:'Evidence',leadership:'DevClub',Counter:'View counts',internals:'Internals',Resume:'Résumé'})[k]||pages[k].title,path:paths[k]}))]))
export const routes=Object.entries(pages).filter(([k])=>k!=='Missing').map(([k,p])=>({title:p.title,description:p.description,path:p.path}))
export function corpus(){
  const rows=[]
  function add(key,prompt,text){
    rows.push({title:pages[key].project?.name||pages[key].title,path:paths[key],prompt,text})
  }
  for(const [q,a,key] of questions)add(key,q,a)
  for(const [role,org,date,lines] of [...work,...community,...education])add('Experience',role+' at '+org,role+' · '+org+' · '+date+'. '+lines.join(' '))
  for(const key of indexable){
    const p=pages[key]
    if(p.project)add(key,p.title,p.project.text)
    else if(p.group||posts[key]||['About','Home','Contact'].includes(key))add(key,p.title,p.description)
    for(const [title,body] of p.sections||paragraphs(key))add(key,title,body)
  }
  return rows
}
export const catalog={routes,projects:projects.map(({name,slug,type,repo})=>({name,slug,type,repository:repo})),articles:Object.keys(posts),nodes}

