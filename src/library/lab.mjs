import {groups,features} from './features.mjs'
import {pages,paths,label,name} from './catalog.mjs'
import {projects,github,email} from './content.mjs'
import {notes} from './notebook.mjs'
import {escape} from './metadata.mjs'

const go=(key,title=label(key))=>`<a href="../${paths[key]}">${title}</a>`
const image=(file,alt)=>`<figure><img src="../images/${file}.webp" alt="${alt}" loading="lazy"><figcaption>${alt}</figcaption></figure>`
const references={
  proof:[
    ['Context-Portal recovery example',github+'/Context-Portal/blob/main/docs/recovery.md'],
    ['Scheduled audio tests',github+'/UnchartedOS/blob/main/UnchartedOSTests/ListeningSessionTests.swift'],
    ['Desktop mini player · 3d83efd',github+'/UnchartedOS/commit/3d83efd83aade5705b6aee5ae63a212bfdc56914'],
    ['Lyrics seeking · b2791ef',github+'/UnchartedOS/commit/b2791ef346c628b6852fbc3792e8ce814a6f6c62'],
    ['Storage fallback · 846b009',github+'/marvel-counter/commit/846b0096bd6c5e7bb1e2d1196c01aea807b8269f'],
    ['DCODE contribution history',pages.dcode.project.repo+'/commits?author=kevish-dev']
  ],
  shelf:[
    ['Apple · AVAudioTime','https://developer.apple.com/documentation/avfaudio/avaudiotime'],
    ['RFC 5905 · Network Time Protocol','https://www.rfc-editor.org/rfc/rfc5905'],
    ['MongoDB · Aggregation pipelines','https://www.mongodb.com/docs/manual/core/aggregation-pipeline/'],
    ['PostgreSQL · Constraints','https://www.postgresql.org/docs/current/ddl-constraints.html']
  ],
  inspiration:[['NOTCHY','https://github.com/NSTKrishna/NOTCHY'],['SkyLightWindow','https://github.com/Lakr233/SkyLightWindow'],['GitHub profile READMEs','https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme']],
  internals:[['UnchartedOS source',github+'/UnchartedOS'],['LRCLIB','https://lrclib.net/']],
  source:[['Page index','../llms.txt'],['Public data','../profile.json'],['Sitemap XML','../sitemap.xml']],
  stats:[['GitHub',github],['LeetCode','https://leetcode.com/u/kevish-dev/']],
  listening:[['Spotify','https://open.spotify.com/']]
}
const related={
  internals:['unchartedos','sync','Article','inspiration'], principles:['herocount','hangover-trails','sync'],
  architecture:['unchartedos','dcode','herocount'],stack:['carpet-studio','architecture','network'],firsts:['museum','timeline'],
  failures:['postmortems','debug'],postmortems:['debug','herocount'],mistakes:['postmortems','trace'],
  decisions:['dcode','Batch','sync','principles'],learnings:['mips-memory','OCR','Article','postmortems'],experiments:['sync','architecture','computer-networks'],
  'before-after':['neutron-2025','benchmarks'],graveyard:['time-machine','museum'],'behind-the-scenes':['unchartedos','internals','sync'],
  inspiration:['internals','herocount'],availability:['Contact','Resume'],testimonials:['Contact','proof'],
  leadership:['dcode','neutron-2025','OpenSource'],proof:['benchmarks','sync','OpenSource'],
  'case-studies':['Experience','Contact'],sync:['Article','experiments','shelf'],
  short:['Resume','proof','hire','Contact'],hire:['Resume','case-studies','proof','match','Contact'],source:['Blog','xray','mcp'],
  'bucket-list':['sync','experiments'],workspace:['stack','internals'],shelf:['Article','Batch'],'press-kit':['About','Contact'],
  listening:['unchartedos','sync'],status:['trace'],timeline:['Experience','firsts','museum']
}
const stories={
  architecture:[['What moves through a system?','In UnchartedOS, audio samples and playback commands take different paths. In DCODE, activity becomes a delayed summary. In HeroCount, a single request can both change a record and return an image. Select a project to explore its stages.'],
    ['UnchartedOS and the playback deadline','The host captures audio and schedules its own speakers for a future time. Each nearby Mac translates that time to its clock. The speaker latency determines how early the guest must hand off the samples.'],
    ['DCODE and the contribution history','A pull request can produce several updates. The repository and pull request number identify the work. MongoDB indexes narrow the lookup, then aggregation and batched writes prepare a summary for the dashboard.'],
    ['HeroCount and the image request','When a README image request reaches HeroCount, the function selects the counter and checks whether to increment it. Redis stores the value. The response is an SVG that renders the digits. A cached image can be shown again without a new request.'],
    ['What if the same input arrives twice?',`Consider a pull request that gets two update notifications. The dashboard should still show one contribution. Two eligible requests for the same counter image, on the other hand, can add two views. In ${go('context-portal','Context-Portal')}, a second save based on an old revision has to stop so I can merge the newer edits. The first question I ask is what the system should count or preserve.`]],
  sync:[['How the model works','The host assigns a future time to each chunk. A guest translates that time into its own clock and subtracts its output latency to find the render deadline. If the packet arrives after the deadline, the model shows a missed chunk. The default 500 ms lead is an example, not a measurement of speaker alignment.'],
    ['A worked example','With 500 ms of lead time and 65 ms of speaker latency, the render deadline is 435 ms after capture. A packet arriving at 180 ms has 255 ms to spare. Move arrival to 450 ms and it misses the deadline by 15 ms.'],
    ['What changes when a clock runs ahead?','If the guest clock reads 40 ms ahead of the host, the guest schedules the render for 475 ms on its own clock. Both values refer to the same instant. Changing the clock offset alone leaves the time available for delivery unchanged.']],
  timeline:[['A dated record','My earliest portfolio snapshot is from October 2024. The following year I worked on the Neutron festival and joined Kixar. In 2026 I worked on academic OCR and developed HeroCount and UnchartedOS. Use the year filter to see the work behind each milestone.']],
  mcp:[['Connect a client','Use Streamable HTTP at the endpoint below on a running Node deployment. The server supports JSON-RPC requests for resources/list, resources/read, tools/list and tools/call. It serves a fixed set of public profile files. It cannot write files, access private repositories or send messages.'],
    ['Try a query','Use the search_portfolio tool with a query such as “Who built DCODE?” or read the portfolio://resume resource. The test button below sends a read-only request to this host.']],
  museum:[['October 2024','Study Sync explored a landing page with a large headline and illustration. Hungry Place paired recipes with photographs. Both screenshots are from the work page of my first archived portfolio. The later project shown below is Love LeetCode, where the main challenge moved from arranging content to supporting a practice session.']]
}
export const paragraphs=key=>notes[key]||stories[key]||[]
export const directory=()=>Object.entries(groups).map(([title,rows])=>`<section class="directory-group"><h2>${title}</h2><div class="feature-grid">${rows.map(([slug,title])=>go(slug,title)).join('')}</div></section>`).join('')
const clientWork=projects.filter(p=>p.type==='Client')
const clientQuestions={
  peersupport:'“The student paid, but did the appointment happen?” I would start with the mentor, student and booked time, then check the payment and any refund against that appointment. A receipt alone can’t tell me whether the two people met.',
  'hangover-trails':'“We have three bookings. How many seats do we need?” If those bookings cover two, one and four travelers, the team needs seven seats. I would build the departure list from the traveler records and use the three bookings to look up payments.',
  gdmi:'“Why did the valuation change?” I would first compare the reviewed weight with the tag, then check the rate used for the calculation. Changing one input at a time helps separate a scanning mistake from a change in price.'
}
const extras={
  museum: image('study-sync','Study Sync · 2024')+image('hungry-place','Hungry Place · 2024')+image('loveleetcode','Love LeetCode · 2025'),
  'case-studies':`<h2>Which record answers the question?</h2>
    <p>These are sample support questions from three kinds of software I build. Each one needs a different record to answer it.</p>`+
    clientWork.map(p=>`<h2>${go(p.slug)}</h2><p>${clientQuestions[p.slug]}</p>`).join(''),
  'press-kit':`<img src="../images/avatar.webp" alt="Kevish Sewliya" class="press-photo"><h2>Short biography</h2><p id="bio">Kevish Sewliya is a software engineer in India who builds backend systems and native macOS applications. He created UnchartedOS and co-developed DCODE at DevClub. He studies Artificial Intelligence at Newton School of Technology and Rishihood University.</p><div class="resources"><a href="../images/avatar.webp" download="Kevish-Sewliya.webp">Download portrait</a><a href="../bio.txt" download>Download biography</a><a href="../images/profile-card.jpg" download>Profile card</a>${go('Contact','Contact Kevish')}</div>`,
  mcp:'<pre id="endpoint">/mcp</pre><a href="../resume.json">Résumé JSON</a> · <a download href="../context.md">Public context</a>',
  availability:`<div class="resources"><a href="mailto:${email}">Discuss a role</a></div>`,
  xray:'<p>Press <kbd>X</kbd> or use the code button in the footer. Focus a link or move the pointer over an outlined component to inspect it. Press Escape to exit.</p><button type="button" class="primary" data-inspect>Toggle X-Ray</button>',
  'easter-eggs':'<details><summary>A little nostalgia</summary><p>Use the arrow keys ↑ ↑ ↓ ↓ ← → ← → then B A to launch a short star shower.</p></details><details><summary>Fast navigation</summary><p>Press / for search, X for X-Ray Mode or try “sunset” in the <a href="../terminal/">terminal</a>.</p></details>',
  contributions:'<div id="activity"><a href="https://github.com/kevish-dev">Contribution calendar on GitHub</a></div>',
  guestbook:`<form id="guest" method="post" action="../api/guestbook"><label>Display name<input name="author" required maxlength="48" autocomplete="off"></label><label>Public message<textarea name="message" rows="3" required maxlength="500"></textarea></label><button class="primary">Submit for review</button><output role="status"></output></form>`
}
const interactive=new Set('playground architecture trace benchmarks sync debug experiments components workspace timeline before-after activity stats status listening contributions releases ask interview match explore mcp terminal desktop time-machine network guestbook random'.split(' '))
export function featureContent(key){
  const p=features[key]
  const copy=paragraphs(key).map(([title,body])=>`<h2>${title}</h2><p>${body}</p>`).join('')
  const hrefs=references[key]||[]
  const reading=related[key]||[]
  const ref=hrefs.map(([text,url])=>`<a href="${url}">${text} ↗</a>`).join('')
  const browser=interactive.has(key)?`<div id="tool" class="tool" data-tool="${key}"><noscript>Enable JavaScript to use this tool.</noscript></div>`:''
  return `<article class="prose detail lab"><p class="byline">${go('Sitemap','Directory')} · ${escape(p.group)}</p>
    ${key==='sync'||key==='architecture'?browser:''}${copy}${extras[key]||''}
    ${key!=='sync'&&key!=='architecture'?browser:''}
    ${hrefs.length||reading.length?`<div class="resources">${ref}${reading.map(k=>go(k)).join('')}</div>`:''}
    <p class="next-lab">${go('Sitemap','Explore all pages →')}</p></article>`
}

