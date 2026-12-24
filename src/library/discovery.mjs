import {name, domain, absolute, pages, paths, posts, questions, indexable, label, titleFor} from './catalog.mjs'
import {projects, work, education, community, email, social} from './content.mjs'
import {features} from './features.mjs'
import {escape, person, share} from './metadata.mjs'

const homepage=absolute('Home')
const ids=projects.map(p=>p.slug)
const profileKeys=['Home','About','Experience','Resume','OpenSource','FAQ','Contact']
const profileLinks=Object.fromEntries(social.filter(([id])=>id!=='mail').map(([id,,,href])=>[id,href]))
const contact={name,jobTitle:person.jobTitle,email,website:homepage,contactPage:absolute('Contact'),profiles:profileLinks}
const projectList=projects.map(({slug,name,type,tags,repo,live,text})=>({
  name,type,url:absolute(slug),role:pages[slug].role,description:text,technologies:tags,repository:repo,website:live
}))
const list = keys => keys.map(key=>`- [${label(key)}](${absolute(key)}): ${pages[key].description}`).join('\n')
const group = (title,keys)=>`## ${title}\n\n${list(keys)}`
const sections = rows => rows.map(([h,p])=>`## ${h}\n\n${p}`).join('\n\n')
const jobs = items=>items.map(([role,org,date,lines])=>`## ${role} · ${org}\n\n${date}\n\n${lines.join('\n\n')}`).join('\n\n')
const contacts=`Email: ${email}\n\n`+social.slice(0,-1).map(([,platform,,url])=>`- [${platform}](${url})`).join('\n')
const index = `# Kevish Sewliya

> ${pages.Home.description}

${group('Profile and contact',profileKeys)}

${group('Portfolio',[ 'Projects', ...ids ])}

${group('Writing',['Blog',...Object.keys(posts)])}

${group('Engineering and background',indexable.filter(k=>features[k]))}

## Optional

- [Résumé JSON](${homepage}resume.json): Professional résumé
- [Agent guide](${homepage}agent.md): Public resources and attribution
- [Markdown context](${homepage}context.md): Public background for assistants
- [Full text](${homepage}llms-full.txt): Combined public pages
- [Contact details](${homepage}contact.json): Professional contact and social profiles
- [Person](${homepage}profile.json): Schema.org profile
- [Projects](${homepage}projects.json): Roles, technologies and links
- [Site directory](${absolute('Sitemap')}): HTML index
- [JSON Feed](${homepage}feed.json): Engineering notes

`

// These extracts use only our static templates, never form input or fetched data.
function textSections(html,base){
  return [...html.matchAll(/<(h2|p)(?: [^>]*)?>([\s\S]*?)<\/\1>/g)].map(([,tag,body])=>{
    const text=body.replace(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g,(_,href,title)=>`[${title}](${new URL(href,base).href})`)
      .replace(/<[^>]+>/g,'').replaceAll('&amp;','&').trim()
    return (tag==='h2'?'## ':'')+text
  }).join('\n\n')
}
function markdown(key,html){
  const p=pages[key], project=p.project
  const parts=[`# ${p.title}`,`[Kevish Sewliya](${homepage}) · [Canonical page](${absolute(key)})`,p.description]
  if(features[key]){
    const article=html.match(/<article class="prose detail lab">([\s\S]*?)<\/article>/)[1]
    parts.push(textSections(article.replace(/<p class="byline">.*?<\/p>/,'').replace(/<p class="next-lab">.*?<\/p>/,''),absolute(key)))
    const references=[...article.matchAll(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g)]
      .filter(([,href])=>href!=='/sitemap')
      .map(([,href,title])=>'- ['+title+']('+new URL(href,homepage).href+')')
    if(references.length)parts.push('## Links\n\n'+[...new Set(references)].join('\n'))
  }else if(project){
    parts.push(`Role: ${p.role}\n\nTechnologies: ${project.tags.join(', ')}`,project.text,sections(p.sections))
    if(key==='unchartedos')parts.push('[Releases](https://github.com/kevish-dev/UnchartedOS/releases/latest) · Version 1.2.0 requires Apple silicon and macOS 26.5 or later. Hosting needs system audio recording access. All Macs need local network permission.')
    if(key==='love-leetcode')parts.push('The hosted problem list was unavailable during review. A local exercise demonstrates test feedback.')
    if(key==='health-up')parts.push('The landing page uses sample figures. Personal progress and workouts require sign-in.')
    if(key==='dcode')parts.push('[My data model changes](https://github.com/DCODE-HQ/DCODE-platform/pull/17)')
    if(project.repo)parts.push(`[Source code](${project.repo})`)
    if(project.live)parts.push(`[Project website](${project.live})`)
  }else if(posts[key] || key==='Blog' || key==='About' || key==='OpenSource'){
    const article=html.match(/<article class="prose detail">([\s\S]*?)<\/article>/)[1]
    parts.push(textSections(article.replace(/<p class="byline">.*?<\/p>/,''),absolute(key)))
    if(key==='Blog')parts.push(list(Object.keys(posts)))
    if(key==='Article')parts.push('Scheduled output in 1.2.0\n\n    ring.write(data, at: time - presentationLatency)',`[Source code](${pages.unchartedos.project.repo})`)
  }else if(key==='Contact')parts.push(contacts)
  else if(key==='FAQ')parts.push(sections(questions))
  else if(key==='Projects')parts.push(list(ids))
  else if(key==='Sitemap')parts.push(list(indexable.filter(k=>k!=='Sitemap')))
  else if(key==='Experience'||key==='Resume'){
    parts.push(jobs([...work,...community,...education]))
    if(key==='Resume')parts.push(group('Selected projects',ids.slice(0,3)),textSections(html.match(/<section id="skills"[\s\S]*?<\/section>/)[0],absolute(key)),contacts)
  }else if(key==='Home')parts.push(contacts,group('Background',profileKeys.slice(1)),group('Selected work',ids.slice(0,3)),group('Engineering notes',Object.keys(posts)))
  if(p.related)parts.push(group('Related reading',p.related))
  return parts.join('\n\n')+'\n'
}

const agent=`# Kevish Sewliya · Public portfolio

This site documents Kevish Sewliya’s engineering work, education and technical writing. The canonical site is ${homepage}.

## Reading the site

- [Page index](${homepage}llms.txt) and [full text](${homepage}llms-full.txt)
- [Profile](${homepage}profile.json), [project directory](${homepage}projects.json) and [business contact](${homepage}contact.json)
- [Site map](${homepage}sitemap.xml) and [article feed](${homepage}feed.json)
- Each indexable page directory has an index.md version. Example: [UnchartedOS](${absolute('unchartedos')}/index.md).

## Attribution

The HTML pages are the primary sources. Each project identifies Kevish’s role. DCODE is collaborative, client projects belong to their respective clients, and the MIPS project describes the memory interface of a group processor. Examples in engineering notes are illustrative unless identified as measurements.

## Contact

A read-only MCP endpoint is available at ${homepage}mcp on server deployments. The [résumé](${homepage}resume.json) and [context](${homepage}context.md) are public downloads.\n\nThe [contact page](${absolute('Contact')}) accepts private messages and can open a draft in a visitor’s mail client. The guestbook accepts moderated public notes only. Availability and commercial terms are determined directly with Kevish.
`
const xml='<?xml version="1.0" encoding="UTF-8"?>\n'
function feeds(write,json){
  const title='Engineering notes by '+name
  const items=Object.keys(posts).map(key=>({
    id:absolute(key),url:absolute(key),title:pages[key].title,content_text:pages[key].description,
    date_modified:posts[key].modified+'T00:00:00Z',image:homepage+share(key).path,tags:pages[key].topic.split(' · ')
  }))
  json('feed.json',{version:'https://jsonfeed.org/version/1.1',title,home_page_url:absolute('Blog'),feed_url:homepage+'feed.json',authors:[{name,url:absolute('About')}],language:'en',items})
  write('feed.xml',xml+`<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${title}</title><link>${absolute('Blog')}</link><description>${escape(pages.Blog.description)}</description>
<atom:link href="${homepage}feed.xml" rel="self" type="application/rss+xml"/><language>en</language>
${items.map(i=>`<item><title>${escape(i.title)}</title><link>${i.url}</link><guid>${i.url}</guid><description>${escape(i.content_text)}</description></item>`).join('\n')}
</channel></rss>\n`)
}
export function generateDiscovery(write,html){
  const json=(file,data)=>write(file,JSON.stringify(data,null,2)+'\n')
  const docs={}
  for(const key of indexable){
    docs[key]=markdown(key,html[key])
    write(paths[key]+'index.md',docs[key])
  }
  write('llms.txt',index)
  write('llms-full.txt',indexable.map(k=>docs[k]).join('\n---\n\n'))
  write('agent.md',agent)
  write('agents.md',agent)

  write('humans.txt',`Site: ${homepage}\nAuthor: ${name}\nRole: Software Engineer\nContact: ${email}\nLanguage: English\nBuilt with: Next.js, React, TypeScript and Node.js\n`)
  json('profile.json',{'@context':'https://schema.org',...person})
  json('contact.json',contact)
  const bio=html['press-kit'].match(/<p id="bio">(.+?)<\/p>/)[1]
  write('bio.txt',bio+'\n')
  write('context.md',[docs.About,docs.Experience,docs.Projects,docs.OpenSource,contacts].join('\n---\n\n'))
  json('resume.json',{
    basics:{name,label:person.jobTitle,email,url:homepage,summary:bio,image:person.image,profiles:social.slice(0,-1).map(([,network,username,url])=>({network,username,url}))},
    work:work.map(([position,name,period,highlights])=>({name,position,period,highlights})),
    education:education.map(([studyType,institution,period,courses])=>({institution,studyType,period,courses})),
    volunteer:community.map(([position,organization,,highlights])=>({organization,position,highlights})),
    skills:person.knowsAbout.map(name=>({name})),projects:projectList.map(({name,description,url,technologies})=>({name,description,url,keywords:technologies}))
  })
  json('projects.json',projectList)
  write('contact.vcf',['BEGIN:VCARD','VERSION:3.0','N:Sewliya;Kevish;;;','FN:'+name,'TITLE:Software Engineer','EMAIL;TYPE=INTERNET,WORK:'+email,'URL:'+homepage,'END:VCARD',''].join('\r\n'))
  json('site.webmanifest',{name:titleFor('Home'),short_name:'Kevish',start_url:'/',display:'browser',background_color:'#ffffff',theme_color:'#ff670d',icons:[{src:'/images/avatar.webp',sizes:'640x640',type:'image/webp'}]})
  feeds(write,json)
}

