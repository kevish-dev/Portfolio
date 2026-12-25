import { test } from 'node:test'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { pages, posts, paths, absolute, questions, indexable } from '../src/library/catalog.mjs'
import { structured } from '../src/library/metadata.mjs'
import { projects } from '../src/library/content.mjs'
import { api, messages, moderate } from '../src/library/services.mjs'
import { train, matchJob } from '../public/model.mjs'

const read = file => readFileSync('public/'+file,'utf8')
function request(path, method='GET', data) {
  const req = Readable.from(data ? [Buffer.from(JSON.stringify(data))] : [])
  req.method = method
  req.headers = {'content-type':'application/json'}
  const result = {headers:{}}
  return api(req, {
    writeHead(code) { result.code = code },
    setHeader(key, value) { result.headers[key] = value },
    end(body) { if (body) result.data = JSON.parse(body) },
  },path).then(() => result)
}

test('discovery files and structured data mirror the public catalog', () => {
  const palette = JSON.parse(read('palette.json'))
  assert.equal(new Set(palette.map(p => p.path)).size, Object.keys(pages).length-1)
  const feed = JSON.parse(read('feed.json'))
  assert.deepEqual(feed.items.map(item => item.url),Object.keys(posts).map(absolute))
  assert.deepEqual(JSON.parse(read('projects.json')).map(p => p.url),projects.map(p => absolute(p.slug)))
  for(const key of indexable) {
    const doc = read(paths[key]+'index.md')
    assert.ok(doc.includes(absolute(key)))
    assert.doesNotMatch(doc, /resume\.kevish\.dev|\/admin|undefined|\[object Object\]/)
    const page = structured(key)
    assert.equal(page.url,absolute(key))
    if (key !== 'Home') assert.equal(page.breadcrumb.itemListElement.at(-1).item,page.url)
    if (posts[key]) assert.equal(page.mainEntity['@type'],'BlogPosting')
    if (pages[key].project) assert.equal(page.mainEntity['@type'],'Article')
  }
})

test('offline search and matching return cited evidence', () => {
  const model = train(JSON.parse(read('search.json')))
  for(const [prompt,,key] of questions) assert.equal(model(prompt)[0].path,paths[key])
  assert.equal(model('What did you build in Swift?')[0].path, paths.unchartedos)
  const catalog = JSON.parse(read('catalog.json'))
  const match = matchJob('Swift, Node.js, React and Kotlin',catalog.nodes)
  assert.deepEqual(match.names.sort(),['Node.js','React','Swift'])
  assert.deepEqual(match.missing,['Kotlin'])
  for (const item of Object.values(catalog.nodes).flat()) assert.ok(Object.values(paths).includes(item.path))
})
test('MCP negotiates a version, reads only published resources and searches the corpus',async()=>{
  const rpc=async(method,params={})=>request('/mcp','POST',{jsonrpc:'2.0',id:7,method,params})
  assert.equal((await rpc('initialize',{protocolVersion:'2025-06-18'})).data.result.protocolVersion,'2025-06-18')
  assert.equal((await request('/mcp','POST',{jsonrpc:'2.0',method:'notifications/initialized'})).code,202)
  const {resources}=(await rpc('resources/list')).data.result
  assert.equal(resources.length,5)
  for(const {uri} of resources){
    const item=(await rpc('resources/read',{uri})).data.result.contents[0]
    assert.equal(item.uri,uri)
    assert.match(item.text,/Kevish|kevish/)
  }
  assert.equal((await rpc('resources/read',{uri:'portfolio://secret'})).data.error.code,-32002)
  assert.equal((await rpc('resources/write')).data.error.code,-32601)
  const [tool]=(await rpc('tools/list')).data.result.tools
  assert.equal(tool.annotations.readOnlyHint,true)
  const response=await rpc('tools/call',{name:tool.name,arguments:{query:'Swift'}})
  assert.match(response.headers['Server-Timing'],/^rpc;dur=/)

  assert.equal(JSON.parse(response.data.result.content[0].text)[0].url,absolute('unchartedos'))
})

test('local guestbook entries stay private until approved',async t=>{
  const dir=mkdtempSync(join(tmpdir(),'portfolio-test-'))
  const keys=['PORTFOLIO_DATA_DIR','VERCEL','GUESTBOOK_DATABASE_URL']
  const before=keys.map(key => process.env[key])
  t.after(()=>{
    keys.forEach((key,i) => {
      if (before[i] === undefined) delete process.env[key]
      else process.env[key] = before[i]
    })
    rmSync(dir,{recursive:true,force:true})
  })
  delete process.env.GUESTBOOK_DATABASE_URL
  delete process.env.VERCEL
  process.env.PORTFOLIO_DATA_DIR=dir
  const book='/api/guestbook',note={author:'Demo',message:'Local test'}
  assert.equal((await request(book,'POST',note)).code,202)
  assert.equal((await request(book,'POST',note)).code,429)
  assert.deepEqual((await request(book)).data.notes,[])
  const [{id}]=messages()
  moderate(id,'approve')
  assert.deepEqual((await request(book)).data.notes,[note])
  moderate(id,'reject')
  assert.deepEqual((await request(book)).data.notes,[])
  process.env.VERCEL='1'
  assert.equal((await request(book)).data.enabled,false)
})

test('a more recent résumé upload wins over the bundled revision',async()=>{
  const { newerUpload } = await import('../src/lib/resume.mjs')
  assert.equal(newerUpload(undefined),false)
  assert.equal(newerUpload({created_at:'2026-10-07T12:00:00Z'}),false)
  assert.equal(newerUpload({created_at:'2026-12-22T12:00:00Z'}),true)
})

test('the audit keeps evidence and search metadata aligned',()=>{
  const id = 'https://kevish.dev/#person'
  assert.equal(structured('About').mainEntity['@id'], id)
  for (const p of projects) {
    const article = structured(p.slug).mainEntity
    assert.equal(article.author['@id'],id)
    assert.equal(article.about.name,p.name)
    assert.equal(article.sameAs,undefined)
    if (p.repo) assert.equal(article.about.hasPart.codeRepository,p.repo)
  }
  assert.ok(!indexable.includes('university-fest'))
  assert.equal(pages['love-leetcode'].project.live,'https://leetcode.kevish.dev/')
  assert.match(read(paths['love-leetcode']+'index.md'), /hosted problem list was unavailable/)
  assert.equal(structured('Article').mainEntity.about['@id'],absolute('unchartedos')+'#project')
  assert.match(read('llms-full.txt'), /ring.write\(data, at: time - presentationLatency\)/)
  assert.doesNotMatch(read('llms-full.txt'), /loveleetcode\.in|LoveLeetCode/)
})

test('featured websites and screenshots match their case studies', async () => {
  const listings = JSON.parse(read('projects.json'))
  for (const [slug, site] of [
    ['context-portal', 'https://contextportal.kevish.dev/'],
    ['unchartedos', 'https://unchartedos.kevish.dev/'],
  ]) {
    const project = pages[slug].project
    assert.equal(project.live, site)
    assert.equal(listings.find(item => item.url === absolute(slug)).website, site)
    assert.equal(structured(slug).mainEntity.about.url, site)
    assert.ok(read(paths[slug]+'index.md').includes(`[Project website](${site})`))
    const {width, height} = await sharp(`public/images/${project.image}.webp`).metadata()
    assert.equal(width / height, 8 / 5)
  }
})

test('project discovery follows the activity list and retains the existing canonical paths', () => {
  const order = [
    'context-portal', 'unchartedos', 'peersupport', 'hangover-trails', 'moneyiq',
    'computer-networks', 'fitout', 'herocount', 'carpet-studio', 'love-leetcode', 'health-up',
  ]
  assert.deepEqual(projects.slice(0,order.length).map(p => p.slug),order)
  assert.deepEqual(indexable.filter(key => pages[key].project), projects.map(p => p.slug))
  const items = structured('Projects').mainEntity.itemListElement
  assert.deepEqual(items.map(p => p.url), projects.map(p => absolute(p.slug)))
  const list = read('llms.txt')
  let previous = -1
  for (const slug of order) {
    const position = list.indexOf('('+absolute(slug)+')')
    assert.ok(position > previous,slug)
    previous = position
    assert.ok(read(paths[slug]+'index.md').includes(absolute(slug)))
  }
  for (const file of ['projects.json','llms-full.txt','context.md','resume.json']) {
    assert.doesNotMatch(read(file),/token[-_ ]?headroom/i)
  }
})

test('GitHub feeds omit excluded repositories and retain recency within unranked work', async () => {
  const { displayedRepositories, excludedRepo } = await import('../src/library/repositories.mjs')
  const sample = ['Other','token-headroom','PeerSupport','Another','TokenHeadroom','Context-Portal']
  assert.deepEqual(displayedRepositories(sample.map(name=>({ name })), ['context-portal','peersupport'])
    .map(p=>p.name), ['Context-Portal','PeerSupport','Other','Another'])
  assert.ok(excludedRepo.test('kevish-dev/Token-Headroom'))
  assert.ok(excludedRepo.test('https://github.com/kevish-dev/token-headroom/pull/1'))
})
