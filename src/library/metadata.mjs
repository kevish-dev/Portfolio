import {social, email, projects} from './content.mjs'
import {domain, name, pages, paths, parent, label, titleFor, absolute, posts, questions, indexable} from './catalog.mjs'

export const escape = text => String(text).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export const person = {
  '@type':'Person', '@id':domain+'/#person', name, url:domain+'/',
  jobTitle:'Software Engineer', image:domain+'/images/avatar.webp',
  description:pages.About.description, sameAs:social.filter(([key])=>key!=='mail').map(row=>row[3]).concat('https://www.instagram.com/kevishdotdev/','https://medium.com/@kevish-dev'),
  knowsAbout:['Backend engineering','macOS development','Developer tools','Optical character recognition','Open source software'],
  affiliation:[{'@type':'CollegeOrUniversity',name:'Rishihood University'},
    {'@type':'EducationalOrganization',name:'Newton School of Technology'},
    {'@type':'Organization',name:'DevClub',parentOrganization:{'@type':'EducationalOrganization',name:'Newton School of Technology'}}]
}
const site={'@type':'WebSite','@id':domain+'/#site',url:domain+'/',name,alternateName:'kevish.dev',inLanguage:'en',publisher:{'@id':person['@id']}}
export const trail=key=>key==='Home'?['Home']:parent(key)==='Home'?['Home',key]:['Home',parent(key),key]
export const share = key => {
  const p=pages[key]
  if(p.project || posts[key]) return {path:'cards/'+key,alt:p.title+' · '+name,w:1200,h:630}
  return {path:'opengraph-image',alt:name+' · Software Engineer',w:1200,h:630}
}
function itemList(keys){
  return {'@type':'ItemList',itemListElement:keys.map((key,i)=>({'@type':'ListItem',position:i+1,name:label(key),url:absolute(key)}))}
}
export function structured(key){
  const page=pages[key], url=absolute(key), image=share(key)
  const types={Home:'ProfilePage',About:'ProfilePage',Contact:'ContactPage',Projects:'CollectionPage',Blog:'CollectionPage',FAQ:'FAQPage',Sitemap:'CollectionPage'}
  const data={
    '@context':'https://schema.org','@type':types[key]||'WebPage','@id':url+'#page',url,
    name:titleFor(key),description:page.description,inLanguage:'en',isPartOf:site,
    author:person,primaryImageOfPage:{'@type':'ImageObject',url:domain+'/'+image.path,width:image.w,height:image.h,caption:image.alt}
  }
  const me={'@type':'Person','@id':person['@id'],name,url:person.url}
  if(key!=='Home')data.breadcrumb={'@type':'BreadcrumbList',itemListElement:trail(key).map((k,i)=>({
    '@type':'ListItem',position:i+1,name:k==='Home'?'Home':label(k),item:absolute(k)
  }))}
  if(key==='Home'||key==='About'||key==='Resume')data.mainEntity=person
  if(key==='Contact')data.mainEntity={...person,email}
  if(key==='FAQ')data.mainEntity=questions.map(([question,text])=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text}}))
  if(key==='Projects')data.mainEntity=itemList(projects.map(p=>p.slug))
  if(key==='Blog')data.mainEntity=itemList(Object.keys(posts))
  if(key==='Sitemap')data.mainEntity=itemList(indexable.filter(k=>k!=='Sitemap'))
  if(page.project || posts[key]){
    const p=page.project
    const subject=p || (key!=='OCR' && posts[key] && pages[page.related[0]]?.project)
    const about=subject?{'@type':'CreativeWork','@id':absolute(subject.slug)+'#project',
      name:subject.name,description:subject.summary,contributor:me,
      ...(subject.live && {url:subject.live}),
      ...(subject.repo && {hasPart:{'@type':'SoftwareSourceCode',name:subject.name+' source',codeRepository:subject.repo}})}:page.topic
    data.mainEntity={'@type':p?'Article':'BlogPosting','@id':url+'#article',
      ...(posts[key] && {dateModified:posts[key].modified}),
      url,headline:p?.name||page.title,description:page.description,author:me,publisher:me,
      mainEntityOfPage:{'@id':data['@id']},articleSection:p?'Project case studies':page.topic,
      image:[domain+'/'+image.path],inLanguage:'en',about:subject?about:{'@type':'Thing',name:about}}
  }
  return data
}
