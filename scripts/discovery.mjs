import {mkdirSync, writeFileSync} from 'node:fs'
import {dirname} from 'node:path'
import {render} from '../src/library/pages.mjs'
import {pages, paths, label, indexable, posts, absolute} from '../src/library/catalog.mjs'
import {generateDiscovery} from '../src/library/discovery.mjs'
import {catalog, corpus} from '../src/library/search.mjs'

const resources = {}
function write(file, content) {
  const dest = 'public/' + file
  mkdirSync(dirname(dest), {recursive:true})
  writeFileSync(dest, content)
  if (['resume.json','profile.json','projects.json','contact.json','context.md'].includes(file)) resources[file] = content
}
const html = {}, directory = [], routes = {}
for (const [key, path] of Object.entries(paths)) {
  if (key === 'Missing') continue
  const page = pages[key]
  const url = new URL(absolute(key)).pathname
  html[key] = render(key)
  const text = [html[key].replace(/<[^>]+>/g,' '), page.project?.text, ...(page.sections ?? []).flat()].join(' ')
  directory.push({path:url, title:label(key), text:text.replaceAll('&amp;', '&').replace(/\s+/g, ' ').trim()})
  if (!page.project && !['Home','Projects','Contact','About','Resume'].includes(key)) {
    routes[url] = {key, title:page.title, description:page.description, article:!!posts[key], index:indexable.includes(key), html:html[key]}
  }
}
generateDiscovery(write,html)
write('catalog.json', JSON.stringify(catalog))
write('search.json', JSON.stringify(corpus()))
write('palette.json', JSON.stringify(directory))
// Bundle only the public MCP allowlist. Serverless functions cannot depend on the public folder.
mkdirSync('src/generated',{recursive:true})
writeFileSync('src/generated/resources.mjs', 'export default '+JSON.stringify(resources))
for (const [id,data] of Object.entries({routes,about:html.About,resume:html.Resume})) {
  writeFileSync('src/generated/'+id+'.json', JSON.stringify(data))
}
console.log(directory.length+' pages, '+indexable.length+' indexable, '+Object.keys(posts).length+' articles')
