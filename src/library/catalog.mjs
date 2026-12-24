import {features} from './features.mjs'
import { projects, email } from './content.mjs'
import { cases } from './cases.mjs'

export const domain = 'https://kevish.dev'
export const name = 'Kevish Sewliya'
export const posts = {
  Article: {
    modified:'2026-12-21', path:'blog/listen-together/', topic:'UnchartedOS · Audio engineering',
    title:'Why the host Mac waits before playing audio in UnchartedOS',
    description:'How Listen Together in UnchartedOS handles network jitter, independent clocks and speaker latency to synchronize audio across Macs.',
    related:['unchartedos','sync','behind-the-scenes','Counter']
  },
  Batch: {
    modified:'2026-12-21', path:'blog/dcode-github-contributions/', topic:'DCODE · MongoDB',
    title:'Counting pull requests without counting every update',
    description:'A worked example of how I think about GitHub events, MongoDB queries and scheduled contribution summaries for DCODE.',
    related:['dcode','OpenSource','decisions'],
    sections:[
      ['One pull request, three changes', 'Suppose I open a pull request on Monday, push a fix on Tuesday and merge it on Friday. How many contributions did I make? For a list of merged pull requests the answer is one. For a timeline of activity, all three changes are interesting. A counter that goes up once per notification answers neither question reliably.'],
      ['Start with the question on the screen', 'A profile might show “merged this month” beside a streak of active days. The first needs the merge date. The second needs a date for each qualifying activity. If I keep only the latest status, I can display the merge but lose the earlier activity. If I add up all events, I can overcount the merge.'],
      ['Make the repeated work visible', 'Consider ten updates to one pull request. Rebuilding a developer’s complete profile after every update means looking up much of the same history ten times. For a periodic summary I can first group the changes by contributor, then calculate the affected summaries together. The cost is that the displayed total can trail the latest activity.'],
      ['What I used in DCODE', 'I worked on MongoDB indexes, aggregation and batched writes for contribution processing. The index helps narrow the records a query needs to inspect. Aggregation combines records into the shape the dashboard needs. Batching reduces the number of separate writes back to the database. Each addresses a different part of the work.'],
      ['A reproducible workload', 'In a synthetic test, make ten updates for one pull request before the next refresh. Count only requests to rebuild that contributor’s summary. Rebuilding on each event requests ten recalculations. Grouping by contributor and rebuilding once at the end requests one. Database operations per recalculation and the production refresh interval are separate measurements.'],
      ['A test I would keep', 'Run the Monday-to-Friday example twice with the final notification repeated. Check that the merged count is still one, then try a different repository with the same pull request number. That second pull request should be distinct. Those two cases expose different mistakes in how a system identifies a contribution.']
    ]
  },
  OCR: {
    modified:'2026-12-21', path:'blog/academic-ocr/', topic:'SortMyPrep · Applied AI',
    title:'When an OCR error changes the answer',
    description:'What I learned at SortMyPrep about checking equations, diagrams and multiple-choice questions after extracting academic PDFs.',
    related:['gdmi','Experience'],
    sections:[
      ['The character that matters most', 'Imagine a scanned exam question that asks for the roots of x² − 4 = 0. An OCR engine returns x2 − 4 = 0. Nearly every character survived. The question didn’t. A reader now has to guess whether the 2 is a power, a coefficient or part of a variable name.'],
      ['Keep the question together', 'During my AI internship at SortMyPrep I worked on extracting academic material with Python, Google Cloud Vision and PaddleOCR. A page could contain questions, answer choices, solutions and diagrams. Reading the words in the right order was only part of the job. We also needed to preserve which pieces belonged together.'],
      ['Check the rendered result', 'For a mathematical expression, I compare the rendered formula with the original. A valid LaTeX expression can still put the wrong terms under a fraction bar. For a diagram, I check whether the reader can still see the figure referenced in the question. For a multiple-choice question, I check that each label still points to the intended option.'],
      ['A scoring example', 'For the synthetic equation above, score four checks separately. Is the exponent intact? Is the diagram present? Are the options attached to the right labels? Does the next question begin in the right place? If only the exponent is wrong, three checks pass, but the problem still fails review. Compare the same pages before and after preprocessing and record regressions as well as fixes.'],
      ['A practical way to review a sample', 'I would keep separate counts for symbol errors, missing figures, misplaced answer choices and broken question boundaries. A change that fixes a thousand spaces but drops one figure per page could look like an improvement in a character-level score. Looking at complete questions exposes that failure.']
    ]
  },
  Counter: {
    modified:'2026-12-21', path:'blog/svg-visitor-counts/', topic:'HeroCount · Web infrastructure',
    title:'What does a GitHub profile counter count?',
    description:'A request-by-request explanation of why a Redis-backed SVG counter measures image loads and cannot identify unique profile visitors.',
    related:['herocount','Batch'],
    sections:[
      ['Two people, one request', 'An image in a README looks like a simple way to count visits. Put a function behind the image URL, increment a number and return an SVG. The catch is that the number only changes when a request reaches the function. A cached response can serve a second reader without contacting the origin again.'],
      ['One person, several requests', 'The reverse is possible too. Open a profile in a browser, reload it and then check it from a different device. If each image request reaches the function and qualifies, a single person can produce several increments. Filtering automated requests helps with some noise, but it doesn’t make a load equivalent to a person.'],
      ['Why I built a preview mode', 'I wanted to check the appearance of a counter without recording every tweak as a new view. In HeroCount, adding ?peek=1 to the basic SVG URL reads the value without incrementing it. The rendering path can still produce the same seven digits.'],
      ['Choosing a label', 'Redis can preserve a count across separate function invocations. It cannot reconstruct visits that never reached the function. I treat the number as a count of eligible image loads and avoid using it to estimate the size of an audience.']
    ]
  }
}
export const questions = [
  ['Who is Kevish Sewliya?', 'I’m a software engineer in India working on backend systems, developer tools and native macOS applications. I also build software for clients and study Artificial Intelligence at Newton School of Technology and Rishihood University.', 'About'],
  ['What is Context-Portal?', 'I built Context-Portal to resume interrupted Codex tasks from a saved local checklist. It records what changed, what passed and what to do next.', 'context-portal'],
  ['Which project did you build independently in Swift?', 'I built UnchartedOS in Swift for desktop and lock-screen playback controls and synced lyrics. Listen Together shares audio with up to eight guest Macs on the same local network.', 'unchartedos'],
  ['How does audio sync work?', 'In UnchartedOS, the host schedules playback in advance. Each guest translates the target to its own clock, then subtracts its output latency to find the render deadline. A chunk that arrives too late can leave a gap.', 'sync'],
  ['How does PeerSupport connect a student to a mentor?', 'I linked mentor availability and booking records to payment and video sessions. Students and mentors can return to the same appointment from their dashboards.', 'peersupport'],
  ['What was your role in DCODE?', 'I co-developed DCODE with a fellow DevClub member. My work included backend setup, data modeling and processing GitHub activity with MongoDB aggregation and batch writes.', 'dcode'],
  ['What is Love LeetCode?', 'I built Love LeetCode for coding practice with curated problems, a Monaco Editor workspace, test execution through Judge0 and personal playlists. More than 200 people had registered by December 2026.', 'love-leetcode'],
  ['Where can I see your AI engineering work?', 'I worked on academic document extraction and OCR validation at SortMyPrep. In a separate client project, GDMI, I added AI-assisted tag scanning with a manual review step.', 'OCR'],
  ['How can I check the audio sync example?', 'The simulator lets you change packet arrival time and speaker latency. The listening session tests cover scheduling in code. Measuring the gap between two real speakers would require recording their output against a shared clock.', 'proof'],
  ['What freelance work have you done?', 'My client projects include a travel booking platform and CRM, a mentorship marketplace with video calls and a jewellery calculator. I work on requirements, implementation, deployment and maintenance.', 'case-studies'],
  ['Where can I find your résumé and contact details?', 'My résumé is available as a printable web page. For a role or project, email '+email+' with the scope, timeline and the best way to reach you.', 'Resume']
]

export const pages = {
  Home:{path:'',title:name+' — Backend and macOS Software Engineer',description:'Kevish Sewliya builds backend systems, macOS apps and developer tools. Explore Context-Portal, UnchartedOS and PeerSupport, or view his résumé.'},
  About:{path:'about/',title:'About Kevish Sewliya — Software Engineer',description:'I’m Kevish Sewliya, a software engineer and AI student at Newton School of Technology and Rishihood University. I work on backend systems and native Mac apps.'},
  Projects:{path:'projects/',title:'Backend, macOS and Developer Tools',description:'Engineering case studies by Kevish Sewliya, from Context-Portal and UnchartedOS to mentor bookings at PeerSupport and travel operations at Hangover Trails.'},
  Experience:{path:'experience/',title:'Experience and education',description:'My engineering work for clients, internships at SortMyPrep and Kixar, DevClub leadership and studies at Newton School of Technology.'},
  OpenSource:{path:'open-source/',title:'Open source and DevClub',description:'How I work with student developers at DevClub, co-built DCODE and share native macOS software and developer tools on GitHub.'},
  Resume:{path:'resume/',title:'Software Engineering Résumé',description:'Kevish Sewliya’s printable résumé with software engineering experience, technical skills, selected projects, education and professional contact details.'},
  Blog:{path:'blog/',title:'Engineering notes',description:'Technical articles by Kevish Sewliya on macOS audio synchronization, MongoDB contribution tracking, document extraction and web infrastructure.'},
  FAQ:{path:'faq/',title:'Questions about Kevish Sewliya',description:'Answers about my independent projects, open source work, AI internship, freelance experience and how to get in touch.'},
  Contact:{path:'contact/',title:'Contact Kevish Sewliya',description:'Reach me by email or LinkedIn about software engineering roles, freelance projects and open source collaboration. Download my professional contact card.'},
  ...posts,
  ...features,
  ...Object.fromEntries(projects.map(project=>[project.slug,{path:'projects/'+project.slug+'/',project,...cases[project.slug]}])),
  Sitemap:{path:'sitemap/',title:'Site directory',description:'Browse all of Kevish Sewliya’s project case studies, engineering articles, professional background and downloadable public profile files.'},
  Missing:{path:'404.html',title:'Page not found',description:'This page could not be found.'}
}
export const paths = Object.fromEntries(Object.entries(pages).map(([key,p])=>[key,p.path]))
export const indexable = Object.keys(pages).filter(key=>key!=='Missing'&&!pages[key].noindex)
export const absolute = key => domain+'/'+paths[key].replace(/\/$/, '')
export const label = key => pages[key].project?.name || pages[key].title
export const titleFor = key => pages[key].title.includes(name) ? pages[key].title : pages[key].title+' | '+name
export const parent = key => posts[key]?'Blog':pages[key].project?'Projects':'Home'
