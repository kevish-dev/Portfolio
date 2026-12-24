export const notes = {
  principles:[
    ['Name what the number measures','HeroCount records eligible image requests. If a proxy answers a request from cache, my server never sees it. I use “views” because “people” would imply a measurement I can’t make.'],
    ['Design the second screen','The customer sees a payment confirmation. The person running the trip needs a traveler list, a ledger and a way to reconcile a booking. I try to understand both screens before designing the records behind them.'],
    ['Make time explicit','A packet arriving early is useful only if a speaker can hold it until the right moment. I prefer to carry a target time through the audio pipeline so each device knows what it is waiting for.']
  ],
  stack:[
    ['Swift, SwiftUI and AppKit','In UnchartedOS, SwiftUI describes the player and lyric views. AppKit gives me control over the windows and displays they occupy. Core Audio sits below both, where the important unit is a frame rather than a view.'],
    ['TypeScript, Node.js and React','For a booking product I work on both sides of an API. A typed interface helps identify cases such as a payment being recorded before a session has taken place. On the frontend I use React for the forms and dashboards that surface those states.'],
    ['PostgreSQL, MongoDB and Redis','I use PostgreSQL for linked records such as bookings and travelers, MongoDB aggregation for contribution summaries, and Redis for short operations such as incrementing a counter. The query I need to answer influences the choice.'],
    ['Python and document processing','Python lets me put preprocessing, OCR and checks on extracted data in one workflow. At SortMyPrep I used it alongside Django, Google Cloud Vision and PaddleOCR.']
  ],
  internals:[
    ['MediaRemote and the current track','The source app knows the title, artwork and playback position. A MediaRemote adapter reads that state and routes controls back to the source. A change in artwork does not carry audio samples. It belongs to a separate metadata path.'],
    ['SkyLight and window placement','A normal application window and a window on the lock screen have different placement rules. My AppKit panel handles the view, while a separate wrapper handles the undocumented window behavior. This keeps system-version assumptions away from the lyrics renderer.'],
    ['Private APIs have a maintenance cost','An undocumented selector can disappear or change meaning. I treat glass variants and special window placement as OS-dependent behavior. Apple does not guarantee compatibility for these interfaces.'],
    ['Where the audio actually comes from','Listen Together uses a Core Audio tap, with system audio recording permission on the host. The host excludes its own scheduled playback to avoid feeding the output back into the capture. The guest receives samples over the local network, separately from track metadata.']
  ],
  experiments:[
    ['A stateless upload service · design study','The idea is to accept paths and file metadata, send uploads to workers and return stable object IDs. The question I would test first is what happens when storage accepts a write but the client times out. Retrying with the same object ID should avoid creating another logical file.'],
    ['How many audio streams fit?','The calculator below models uncompressed 48 kHz stereo with 32-bit samples. Each guest gets an individual stream. Each second carries 48,000 × 2 × 32 bits per guest. That works out to 3.072 Mbps for one guest and 24.576 Mbps for eight. The model says how much data the host sends. A packet can still arrive too late for playback on a link with enough capacity. Headers, retransmissions and encryption overhead are excluded.']
  ],
  shelf:[
    ['Audio engineering','Start with Apple’s audio timing documentation. Look for the distinction between a position in a stream and the host time at which that position should play.'],
    ['Clock estimation','RFC 5905 is useful background on offset and network delay. The timing probes in Listen Together are a smaller, application-specific design.'],
    ['Database operations','Read the MongoDB aggregation material alongside a dashboard question. Try writing down what one input document represents and what one output row should represent before choosing a pipeline stage.']
  ],
  inspiration:[
    ['Music interfaces','I studied how Spotify and Apple Music expose playback through the system. The interaction that interests me is switching apps while keeping one set of transport controls and the correct artwork.'],
    ['Desktop tools','The Atoll project and the SkyLightWindow library helped me explore desktop surfaces and window behavior. I also looked at NSTKrishna’s NOTCHY as an example of a native interface for developer tools. These projects belong to their respective authors.'],
    ['GitHub profiles','A README is a surprisingly expressive surface. Its support for images led me to explore how a tiny serverless endpoint could deliver a changing graphic without requiring a custom script on the page.']
  ],
  'bucket-list':[
    ['Measure actual speaker alignment','Record two speakers playing the same impulse, compare the waveforms and separate physical skew from the timestamps reported by each output device.'],
    ['Follow a failed booking end to end','Connect the individual requests behind a checkout to a single trace. I want to answer which step failed without logging personal details or raw payment data.'],
    ['Test burst uploads','Build a small Go prototype and measure how a worker queue behaves when an entire photo collection arrives at once. These are ideas for further work.']
  ],
  firsts:[
    ['October 2024 · early web projects','The earliest portfolio snapshot I have lists Study Sync and Hungry Place. It had separate HTML pages for education, skills, work and contact. A screenshot could explain most of what I was building then.'],
    ['2024 · freelance work','I began working with clients in 2024. The responsibility extended past the frontend into domains, deployments, payment integrations and maintenance. My public record does not establish a first client or an exact first deployment date.'],
    ['October 2025 · a documented internship','At Kixar I worked on coupons and partial payments. Applying a discount sounds simple until the customer pays one part now and another later. The flow needs to keep the total consistent across both payments.']
  ],
  decisions:[
    ['Direct streams instead of a central relay','Listen Together uses one connection per guest. It works without a central audio server. The cost is that the host must send another copy of the stream for every guest.'],
    ['Scheduled summaries instead of recalculation on every event','DCODE can group contribution updates before writing summary records. This reduces repeated work but a dashboard may briefly trail a change on GitHub.'],
    ['An execution service instead of running submissions inside the API','Love LeetCode sends code to Judge0. This separates the web application from the execution workload, while introducing a dependency whose latency and failures must be visible to the learner.']
  ],
  failures:[
    ['A valid base URL produced an invalid request','A copied Supabase endpoint already contained the REST path. The old integration appended that path again and failed while loading data. The fix normalized the input at the configuration boundary.'],
    ['A store rejected an operation','An early HeroCount implementation assumed a scripting operation would be available in the backing store. A compatibility fallback allowed the counter to keep working on stores without that capability.']
  ],
  postmortems:[
    ['Portfolio admin pages · October 2026','Symptom — opening a message or résumé view could produce a server exception with a PGRST125 response. The earlier portfolio built a REST path on top of a configuration value that sometimes already included that path.'],
    ['Resolution · commit be8f9f9','I normalized the service URL to its origin before appending the REST path. The data loader also gained a controlled error state. A regression test should cover a bare origin, an origin with a trailing slash and a copied endpoint that already ends in /rest/v1.'],
    ['HeroCount · storage compatibility','The original counter used a scripting operation to check existence and increment a stored value. A backend without that operation could not complete the request. Commit 846b009 added a fallback using an existence check and increment.'],
    ['Remaining trade-off','A pair of operations has a gap between them. A counter disappearing during that gap is a case worth testing separately from an ordinary increment. The commit documents the fallback, without establishing a measured failure rate.']
  ],
  'before-after':[
    ['DCODE · the unit of work','A developer may update one pull request several times. I grouped contribution data and batched writes so the backend could process summaries together. The benchmark page lets you measure a separate, local example of lookup cost.'],
    ['Neutron 2.0 · two visual directions','Compare the countdown-led concept with the desktop-inspired version below. Both present the same festival. Watch how the main route to event information changes between them.']
  ],
  graveyard:[
    ['Separate static pages maintained by hand','The 2024 portfolio used individual HTML files and a folder per subject. I kept the clear separation between topics and retired the need to update navigation in each file. The current build emits every page from shared templates.'],
    ['The framework-based portfolio','I kept the Next.js résumé viewer and contact form, then added a shared catalog for public pages, feeds and search. The inbox and résumé uploads remain private.']
  ],
  'behind-the-scenes':[
    ['Start with playback','Early UnchartedOS commits brought up a player and listened for lock-screen changes. The first useful question was whether it could follow a track that was already playing in a different application.'],
    ['Add time to the interface','Timed lyrics introduced a second problem. Seeking changes the position immediately, so the interface must select the correct line again. The lyric parser and playback manager have different responsibilities.'],
    ['Add a second device','Listen Together separated audio transport from media controls. A guest can ask the host to seek, but every Mac hears the result through its scheduled stream.'],
    ['Return to the desktop','The December 2026 desktop mini player brought playback controls back to the unlocked workspace. Placement and display selection became as important as the playback controls themselves.']
  ],
  learnings:[
    ['A clock is local','An audio timestamp is meaningful only with its clock. Two Macs can use the same numeric value and still mean different moments. Estimate the offset before comparing deadlines.'],
    ['A byte has no sign by itself','For a stored byte of 0xFF, a signed load and an unsigned load should produce different 32-bit results. I use this pair to check the extension logic in a MIPS memory interface.'],
    ['A document has relationships','A diagram can survive extraction while its question loses the reference. Validating a complete question catches errors that checking individual characters misses.']
  ],
  mistakes:[
    ['Accepting configuration too literally','I would normalize a service origin once and test it against the values people actually copy from dashboards. A syntactically valid URL can still have the wrong path for the calling code.'],
    ['Treating uptime as a complete answer','A successful health check says very little about a single failed payment. I would define a safe way to follow an operation across requests while designing the workflow.']
  ],
  availability:[
    ['Software roles','My interests include backend and full-stack engineering, native macOS applications and applied AI. I’m interested in remote internships and open to discussing other arrangements.'],
    ['Client work and collaboration','Please include the problem, current stack, timeline and expected time commitment. I confirm availability and start dates directly.']
  ],
  source:[
    ['One catalog, several formats','The build reads project records, case studies and articles from src/. Each indexable page has HTML, metadata and a Markdown companion. Sitemap entries, feeds and profile JSON come from the same records.'],
    ['Follow a note through the build','Take the article on audio timing. Its title and path live in src/library/catalog.mjs. The worked example lives in src/library/pages.mjs. The Markdown export extracts the headings and paragraphs from that same article. I can check the 435 ms deadline in both versions to catch a missing example.'],
    ['What runs in the browser?', 'The initial document contains the text. JavaScript adds interactions such as filters, the audio simulator and X-Ray Mode. Browser timing entries power the inspector. The terminal only maps a small command vocabulary to public routes.'],
    ['What needs a server?', 'The Node service handles read-only MCP requests, endpoint checks, view counts and moderated notes. Public profiles and article text are also available as static files. A plain static host cannot provide all of the server features.']
  ],
  hire:[
    ['For a backend team','Start with DCODE for contribution processing and Hangover Trails for the relationship between bookings, payments and operations. My work includes database design, API implementation, deployments and maintenance.'],
    ['For a product or developer tools team','Context-Portal shows how I preserve progress between coding sessions. UnchartedOS shows how I approach native interfaces and audio timing.'],
    ['For applied AI work','At SortMyPrep I worked on document extraction and quality checks. In GDMI I added assisted data entry with a manual fallback. Ask me how I decide which output needs human review.']
  ],
  leadership:[
    ['DevClub','As General Secretary I coordinate the open source, mobile and full-stack teams. I mentor student developers and work with the teams on technical programs and shared projects. DCODE grew out of the need for a place to keep contributing between events.'],
    ['Neutron','I worked on the second edition’s festival website and joined the Neutron 3.0 development team. My work included planning features, coordinating requirements and helping organize the technical rollout.'],
    ['Damru','I helped plan the website and coordinate engineering and deployment work. Festival deadlines make scope concrete. The first priority is making sure participants can find the event information they need.']
  ],
  proof:[
    ['Follow the code','The UnchartedOS tests cover scheduled stereo playback, clock estimation, incoming packet bursts and guests joining or leaving. These are automated checks. Physical alignment between actual speakers requires a separate measurement.'],
    ['Review a specific change','Use the linked commits to inspect the desktop player, lyric seeking and the HeroCount storage fallback. The public DCODE project history shows the work in its team context.'],
    ['What you can reproduce','The local benchmark compares two lookup strategies on generated data. The audio simulator shows the scheduled delay and the expected effect of a late packet. Neither represents a production benchmark.']
  ],
  testimonials:[
    ['Professional references','My SortMyPrep internship included a written recommendation covering document processing and data validation. Please contact me to discuss a reference. I keep private recommendation letters and contact details off the site.']
  ],
  short:[
    ['Two projects to start with','I built Context-Portal to resume interrupted Codex tasks and UnchartedOS for synchronized playback across Macs. For clients, I’ve connected payments, booking flows and operational dashboards.'],
    ['Background','I study Artificial Intelligence at Newton School of Technology and Rishihood University. My internship experience includes AI document processing at SortMyPrep and payment workflows at Kixar.']
  ]
}

