import {directory,featureContent} from './lab.mjs'
import {pages,paths,posts,questions,indexable,name,label} from './catalog.mjs'
import {trail} from './metadata.mjs'
import { readFileSync } from 'node:fs'
import { social, email, github, projects, work, community, education } from './content.mjs'

const icons = JSON.parse(readFileSync(new URL('icons.json', import.meta.url)))
const icon = name => `<svg class="icon i-${name}" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${icons[name]}</svg>`
const external = 'target="_blank" rel="noopener noreferrer"'
function section(title, body, id, action = '') {
  return `<section id="${id}" aria-labelledby="${id}-heading">
    <div class="section-title"><h2 id="${id}-heading">${title}</h2>${action}</div>
    <div class="content reveal">${body}</div></section>`
}

const view = (label, href) => `<a class="text-link" href="${href}">${label} ${icon('arrow-right')}</a>`
const pulls = `<div id="pulls"><a class="fallback" href="https://github.com/pulls?q=is%3Apr+is%3Amerged+author%3Akevish-dev" ${external}>${icon('git-merge')} Browse my merged pull requests ${icon('arrow-up-right')}</a></div>`

function entries(items){
  return items.map(([title,org,date,lines])=>`<article class="entry">
    <div class="entry-line"><h3>${title}</h3><small>${date}</small></div>
    <p>${org}</p><ul class="bullets">${lines.map(l=>`<li>${l}</li>`).join('')}</ul>
  </article>`).join('')
}
function post(root, limit=Infinity){
  return Object.entries(posts).slice(0,limit).map(([key,p])=>`<a class="post" href="${root}${p.path}"><div>
    <small>${p.topic}</small><h2>${p.title}</h2><p>${p.description}</p>
  </div>${icon('arrow-right')}</a>`).join('')
}
function link(root,key,text=label(key)){
  return `<a href="${root}${paths[key]}">${text}</a>`
}
function links(root,keys){
  return `<ul class="directory">${keys.map(key=>`<li>${view(label(key),root+paths[key])}</li>`).join('')}</ul>`
}
const blocks = rows => rows.map(([title,text])=>`<h2>${title}</h2><p>${text}</p>`).join('')
function profilePage(key,root){
  if(key==='About')return `<article class="prose detail">
    <h2>What I like building</h2>
    <p>One of my favorite problems started with two Macs playing the same song a fraction of a second apart. I wanted the speakers to agree on when each sound should reach the room. That question took me from a lock-screen player into audio buffers, networking and clock synchronization. I wrote about the result in ${link(root,'Article','my notes on Listen Together')}.</p>
    <h2>Building for people who use the software every day</h2>
    <p>My freelance work starts with a different kind of question. After someone books a trip, what does the travel team need to see the next morning? For ${link(root,'hangover-trails')} I worked across checkout, payments and the agency’s internal tools. For ${link(root,'peersupport')} I connected a student’s booking to a video appointment with a mentor.</p>
    <h2>Learning and teaching</h2>
    <p>I’m studying for a B.Tech in Artificial Intelligence, with graduation expected in 2028. In computer architecture, my group built a single-cycle processor. I owned the ${link(root,'mips-memory','memory interface')}. During my internship at SortMyPrep I worked on ${link(root,'OCR','academic document extraction')}.</p>
    <p>As ${link(root,'leadership','General Secretary of DevClub')}, I mentor developers across the open source, full-stack and mobile teams. A fellow member and I built ${link(root,'dcode')} to make it easier for students to keep contributing throughout the year.</p>
    <div class="resources">${link(root,'Resume','View résumé')} ${link(root,'Contact','Get in touch')}</div>
  </article>`+section('More about my work',links(root,['short','Experience','OpenSource','stack','FAQ','press-kit']),'more')
  if(key==='Resume')return `<div class="inset cv"><h2>Kevish Sewliya</h2><p>Software Engineer · India</p>
    <div class="resources"><a href="mailto:${email}">${email}</a><a href="${github}">GitHub</a><a href="${social[1][3]}">LinkedIn</a>
    <button type="button" id="print" class="primary" hidden>Print or save PDF</button></div></div>`+
    section('Experience',entries(work),'work')+
    section('Selected projects',`<ul class="bullets">${projects.slice(0,3).map(p=>`<li>${link(root,p.slug)} — ${p.text}</li>`).join('')}</ul>`,'projects')+
    section('Skills','<p>Swift, TypeScript, Python, SQL, React, Next.js, Node.js, PostgreSQL, MongoDB, Redis and Docker.</p>','skills')+
    section('Leadership and education',entries([community[0],education[0]]),'education')
  if(key==='FAQ')return `<div class="prose detail">${questions.map(([q,a,to])=>`<h2>${q}</h2><p>${a}</p>${view(label(to),root+paths[to])}`).join('')}</div>`
  if(key==='OpenSource')return `<article class="prose detail">
    <h2>A first pull request at DevClub</h2>
    <p>I coordinate our open source, full-stack and mobile teams at Newton School of Technology. When a student wants to contribute, I suggest starting with a problem they can reproduce. A small fix with clear steps for checking it gives a maintainer something concrete to review.</p>
    <h2>Where I contribute</h2>
    <p>I co-developed ${link(root,'dcode')} with a club member. My contributions include backend models, contribution processing, interface fixes and documentation. The <a href="${pages.dcode.project.repo}">DCODE repository</a> belongs to the community organization.</p>
    <h2>Public code to explore</h2>
    <p>For a local developer tool, see how ${link(root,'context-portal')} records an interrupted task. For Swift and audio scheduling, start with the <a href="${github}/UnchartedOS">UnchartedOS repository</a> and its listening-session tests. For a smaller example of a web API, see how <a href="${github}/marvel-counter">HeroCount</a> turns a Redis value into an SVG. My <a href="${github}/love-leetcode-platform">Love LeetCode frontend</a> shows how I organize a coding practice interface.</p>
    <p>To check a change yourself, start with ${link(root,'proof','the tests and commits')} or read ${link(root,'Blog','my engineering notes')} for the reasoning behind the code.</p>
  </article>`+section('Merged pull requests',pulls,'pulls-list',view('GitHub',github))
  if(key==='Sitemap')return section('Portfolio',links(root,indexable.filter(k=>!['Sitemap','Blog','Projects'].includes(k)&&!pages[k].project&&!posts[k]&&!pages[k].group)),'portfolio')+
    section('Projects',links(root,projects.map(p=>p.slug)),'cases',view('All projects',root+'projects/'))+
    section('Writing',links(root,Object.keys(posts)),'posts',view('Blog',root+'blog/'))+
    directory()+section('Public files',`<div class="resources">${['resume.json','context.md','llms.txt','llms-full.txt','agent.md','contact.json','profile.json','projects.json','feed.xml','feed.json','sitemap.xml'].map(file=>`<a href="${root}${file}">${file}</a>`).join('')}</div>`,'files')
  return ''
}

const story = `
  <p>Imagine two Macs on the same desk. You press play on one of them. The first Mac starts playing, the second gets the audio over Wi-Fi a moment later, and suddenly every drum hit has an echo.</p>
  <p>For Listen Together, a feature in my macOS app UnchartedOS, I had to make the first Mac wait too.</p>
  <h2>Give each chunk a deadline</h2>
  <p>I capture the audio with a Core Audio tap and give each chunk a future playback time. The host sends the samples and that timestamp to each guest, then queues the same samples for its own speakers. I mute the original output so the host doesn’t play the audio twice.</p>
  <p>This makes a late packet and a missed deadline two different things. A chunk can arrive later than its neighbors and still play on time if it reaches the buffer before the deadline.</p>
  <h2>Agree on what time it is</h2>
  <p>Each Mac has its own clock. Guests send short probes to the host and use the midpoint of the round trip to estimate the difference between clocks. I take the median of the fastest samples and limit how quickly the estimate can change. A single slow response shouldn’t shift the whole song.</p>
  <h2>Account for the speakers</h2>
  <p>There’s another delay between rendering a sample and hearing it. If a chunk should be audible 500 ms after capture and an output device reports 65 ms of latency, the app needs to render it around 435 ms after capture.</p>
  <p>That half-second buffer is a trade-off. When you seek, you wait a little longer to hear the change. In return, the network gets time to deliver the same audio to everyone. Device latency estimates are imperfect, so I also added manual calibration. Measuring the actual gap between speakers would take a hardware test.</p>
  <figure class="timing-figure"><ol><li>Capture</li><li>Timestamp</li><li>Buffer</li><li>Render</li></ol>
    <figcaption>One chunk on two Macs. The host queues a local copy while the guest receives the same target time over the network.</figcaption></figure>
  <p>In <a href="${github}/UnchartedOS/blob/3d83efd83aade5705b6aee5ae63a212bfdc56914/UnchartedOS/ListeningSession/ListeningAudio.swift#L252-L255">ListeningAudio.swift in release 1.2.0</a>, the scheduled output writes to the ring buffer using the audible target minus presentation latency.</p>
  <pre><code>func write(_ data: Data, audibleAt time: Double) -&gt; Bool {
    ring.write(data, at: time - presentationLatency)
}</code></pre>
  <h2>Try the scheduling calculation</h2>
  <p>Set network delay to 180 ms in the <a href="/projects/unchartedos#sync">two-Mac simulation</a>. The illustrative speaker delays are 35 ms and 65 ms. Switch modes, then move network delay to 450 ms to miss the deadline.</p>
  <table><caption>Illustrative times after capture, in milliseconds</caption>
    <thead><tr><th>Mode</th><th>Network</th><th>Host</th><th>Guest</th></tr></thead>
    <tbody><tr><td>Immediate</td><td>180</td><td>35</td><td>245</td></tr>
    <tr><td>Scheduled</td><td>180</td><td>500</td><td>500</td></tr>
    <tr><td>Scheduled</td><td>450</td><td>500</td><td>Missed</td></tr></tbody></table>
  <p>The immediate example predicts a 210 ms gap. In scheduled mode the guest must have the chunk by 435 ms. A packet arriving at 450 ms misses that deadline by 15 ms. A shared target alone cannot establish the acoustic offset.</p>
  <h2>How I would measure the speakers</h2>
  <p>Install the <a href="${github}/UnchartedOS/releases/tag/v1.2.0">same build</a> on both Macs. Start with built-in speakers, zero manual correction and the same network. Place a microphone near each speaker at equal measured distances. Record both microphones on separate channels of one interface so they share a clock.</p>
  <p>Play 30 isolated clicks one second apart. For every pair, subtract the host onset sample from the guest onset sample and divide by the sample rate. Multiply by 1,000 for milliseconds. If distances differ, subtract the extra travel time to the more distant microphone with the corresponding sign.</p>
  <p>Report the sample rate, number of paired clicks, missing clicks, median absolute gap and worst absolute gap. Measuring capture-to-output delay separately requires an additional synchronized source reference. I haven’t measured these physical speaker offsets.</p>
  <h2>When the output device changes</h2>
  <p>Switching from built-in speakers to headphones can change the latency estimate. Start a new session to read the new value, then repeat the same clicks. The <a href="${github}/UnchartedOS#sync-and-troubleshooting">troubleshooting guide</a> explains manual calibration.</p>
  <a class="text-link" href="${github}/UnchartedOS" ${external}>Explore UnchartedOS on GitHub ${icon('arrow-up-right')}</a>
`

function content(page,root){
  if(pages[page].group)return featureContent(page)
  if(posts[page]){
    const post=posts[page]
    const body=page==='Article'?story:blocks(post.sections)
    return `<article class="prose detail"><p class="byline">${link(root,'About',name)} · ${post.topic} · Updated <time datetime="${post.modified}">${new Date(post.modified).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})}</time></p>${body}</article>`+
      section('Related reading',links(root,post.related),'related')
  }
  if(page==='Experience')return section('Work',entries(work)+view('How I check academic OCR',root+paths.OCR),'work')+section('Community',entries(community),'community')+
    section('Open Source',pulls,'open-source',`<a class="text-link" href="https://github.com/pulls?q=is%3Apr+is%3Amerged+author%3Akevish-dev" ${external}>GitHub ${icon('arrow-up-right')}</a>`)+ section('Education',entries(education),'education')+
    section('Work in detail',links(root,['case-studies','leadership','OpenSource','timeline']),'details')
  if(page==='Blog')return post(root)+`<article class="prose detail">
    <h2>Try the examples</h2>
    <p>In the ${link(root,'sync','audio timing simulator')}, move a packet past its playback deadline. Then use the ${link(root,'experiments','bandwidth calculator')} to see what happens to the host when a second Mac joins.</p>
    <p>Why can a GitHub contribution take time to appear while a counter changes on a single request? Follow both paths in the ${link(root,'architecture','system diagrams')} and compare the ${link(root,'decisions','trade-offs behind those designs')}.</p>
    <p>I also wrote up ${link(root,'source','how these notes become HTML, Markdown and feeds')}.</p>
  </article>`
  return profilePage(page,root)
}

export function render(key){
  const crumbs=trail(key).slice(0,-1).map(k=>link('/',k,k==='Home'?'Home':label(k))).join(' / ')
  const intro=`<div class="intro"><div class="crumbs">${crumbs}</div><h1>${pages[key].title}</h1><p>${pages[key].description}</p></div>`
  // Templates use the catalog's directory paths. Next serves slashless URLs.
  return ((['About','Resume'].includes(key)?'':intro)+content(key,'/')).replace(/(href|src|action)="(\.\.\/|\/)([^"]*)"/g,
    (_,attr,base,path)=>attr+'="/'+path.replace(/\/(?=#|$)/,'')+'"')
}
