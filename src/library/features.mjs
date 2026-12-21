// Public route catalog, grouped for navigation. Utilities without substantial static text
// stay out of search results until there's durable material to index.
export const groups={
  'Engineering lab':[
    ['playground','Code playground','Run small JavaScript examples from memory decoding, audio scheduling and bandwidth estimation. Change the input to see how each result is computed.'],
    ['architecture','System architecture','Trace the components of UnchartedOS, DCODE and HeroCount. Select a stage to see its responsibilities and what crosses the boundary.'],
    ['trace','Request trace','Step through a simulated HeroCount image request. Compare normal and failed requests, then trace a live search through this portfolio.'],
    ['benchmarks','Browser benchmarks','Compare repeated linear lookups with a prebuilt index using the same generated data. Timings measure work in your browser.'],
    ['internals','Inside the macOS player','How UnchartedOS connects Now Playing metadata, lock-screen windows and Core Audio while dealing with undocumented macOS behavior.'],
    ['sync','Audio sync simulator','Adjust packet arrival time, clock offset and speaker latency to see how two Macs can schedule the same audio chunk.'],
    ['debug','Debug a real bug','Investigate two simplified reproductions based on fixes from my previous portfolio and HeroCount. Pick a cause and check the repair.'],
    ['experiments','Experiments','Two design explorations from my engineering notebook. Try the capacity calculator and inspect how a document upload could work.'],
    ['components','Component workbench','Try the controls behind this portfolio and inspect the markup for each example.']
  ],
  'About me':[
    ['principles','Engineering principles','How a payment workflow, a music player and a contribution dashboard shaped the way I approach software.'],
    ['stack','My technology choices','What I use for native apps, web products, data and infrastructure, with examples of where each tool fits.'],
    ['workspace','My workspace','Explore the machines and software I use for development, audio experiments and troubleshooting.'],
    ['shelf','Reading shelf','Documentation and research to follow the technical ideas behind my projects, with a starting point for each topic.'],
    ['inspiration','Design references','A few interfaces and open source projects I studied while exploring media controls, developer profiles and native desktop design.'],
    ['bucket-list','What I want to explore','Open engineering questions I’d like to investigate, from acoustic measurements to better failure diagnostics.'],
    ['firsts','Early milestones','A look at my earliest documented websites, portfolio build and client work. Dates refer to the records I have.'],
    ['timeline','My engineering timeline','Browse my projects, internships and university journey by year, starting with two small websites in 2024.']
  ],
  'Engineering notes':[
    ['decisions','Architecture decisions','The options I considered in my projects and the costs of choosing scheduled playback, batch processing or a hosted execution engine.'],
    ['failures','Failure cases','Where a deployment or design assumption broke down and what I learned from the result.'],
    ['postmortems','Incident notes','Two engineering fixes reconstructed from commit history. The available records establish symptoms and changes, without measured outage durations.'],
    ['before-after','Before and after','Compare two festival designs and see what changed when contribution tracking moved toward batched updates.'],
    ['graveyard','Retired designs','The portfolio layouts and implementation ideas I’ve moved on from, along with the parts I kept.'],
    ['behind-the-scenes','Behind the scenes','Follow the progression of UnchartedOS from basic playback controls to a multi-device listening session.'],
    ['learnings','Engineering field notes','Short observations from working with audio clocks, program memory and machine-readable documents.'],
    ['mistakes','What I would change','A few assumptions I’d challenge earlier if I were building the same tools again.']
  ],
  'Live data':[
    ['activity','GitHub activity','Recent public events from my GitHub account. Private repository activity stays private.'],
    ['stats','Developer statistics','Public repository and coding practice statistics alongside the project catalog. Each source loads independently.'],
    ['status','Product status','Check the public endpoints for my portfolio and selected projects. A successful HTTP response only establishes reachability at the time of the check.'],
    ['listening','Listening now','My current Spotify track and recent listening history when sharing is connected.'],
    ['contributions','Contribution explorer','Explore my public pull requests and contribution calendar. Filter merged changes by repository.'],
    ['releases','Project releases','Latest published GitHub releases for my public projects, linked to the original release notes.'],
    ['availability','Work availability','The kinds of work I’m interested in and how to check timing for a particular opportunity.']
  ],
  'Ask and explore':[
    ['ask','Ask about Kevish','Ask a question about my public work. A local search model selects relevant passages and links to the pages they came from.'],
    ['interview','Interview my portfolio','Ask about a technical decision, my role or a trade-off. Follow up on the same project or change the topic.'],
    ['match','Match a job description','Compare the skills in a role with my public project evidence. Your job description stays in this tab.'],
    ['explore','Search the portfolio','Find projects, examples and notes by topic, including related terms such as sound and audio or OCR and document extraction.'],
    ['mcp','Read-only MCP server','Connect an MCP client to browse public professional information, search my work and read project descriptions.']
  ],
  'Creative tools':[
    ['terminal','Portfolio terminal','Navigate with commands. This terminal only understands portfolio shortcuts and cannot execute shell commands.'],
    ['desktop','Portfolio desktop','Open projects and notes in a small windowed workspace. Move the windows by their title bars or use the keyboard controls.'],
    ['time-machine','Portfolio time machine','Step through reconstructions of my 2024 and 2026 portfolios based on archived source and compare them with the current site.'],
    ['source','How this site works','A tour of the code that generates the portfolio, its search index, public files and interactive tools.'],
    ['xray','X-Ray Mode','Inspect page boundaries, render strategy, resource requests and browser timings while navigating the portfolio.'],
    ['network','Project network','Pick a technology or area of work to see which projects and experiences connect to it.'],
    ['museum','Project museum','Screenshots from my October 2024 portfolio alongside later projects. These early layouts show where I started with HTML and CSS.'],
    ['guestbook','Guestbook','Leave a short note for the portfolio. I review submissions before they appear here. Please keep private details out of your message.'],
    ['easter-eggs','Hidden shortcuts','Try the keyboard shortcuts and discover a hidden effect. They pause while you type into a field.'],
    ['random','Discover something','Draw a project, experiment or article from my portfolio.']
  ],
  'Work with me':[
    ['hire','Hire Kevish Sewliya','I work on backend systems, developer tools, native Mac apps and full-stack products. Start with an example that fits your team.'],
    ['proof','Engineering evidence','Follow the original commits, tests and repositories for specific claims about my work.'],
    ['case-studies','Client case studies','Three client projects with different operational needs, from a travel CRM to mentorship appointments and jewellery calculations.'],
    ['testimonials','Recommendations','How to request a professional reference and where to inspect my work directly.'],
    ['leadership','Developer community leadership','My responsibilities in DevClub at Newton School of Technology and on the Neutron and Damru festival teams.'],
    ['press-kit','Press kit','A professional portrait, short biography and verified project references for introductions and event organizers.'],
    ['short','Kevish in 30 seconds','I’m Kevish Sewliya, a software engineer in India. I build backend systems and native Mac apps, work with clients and mentor student developers at DevClub.']
  ]
}
const searchable = new Set('architecture internals sync experiments principles stack shelf inspiration firsts timeline decisions postmortems before-after behind-the-scenes learnings source museum hire proof case-studies leadership press-kit short mcp'.split(' '))
export const features=Object.fromEntries(Object.entries(groups).flatMap(([group,rows])=>rows.map(([slug,title,description])=>[slug,{
  path:slug+'/',title,description,group,noindex:!searchable.has(slug)
}])))

