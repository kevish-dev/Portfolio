import { absolute, indexable, label } from '../src/library/catalog.mjs'
import { projects } from '../src/library/content.mjs'

console.log('Project inspection order · Check live status in Search Console')
projects.filter(({ slug }) => indexable.includes(slug)).forEach(({ slug }, i) => {
  console.log(`${i + 1}. ${label(slug)}\n   ${absolute(slug)}`)
})
