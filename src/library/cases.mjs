// Public portfolio copy. Each section pairs a reader's question with an engineering decision.
export const cases = {
  'context-portal': {
    title: 'Context-Portal — Resume a Codex task from a checkpoint',
    alt: 'Context Portal homepage with a glowing pixel-art portal and links to setup and documentation.',
    description: 'How Kevish Sewliya built a local Python helper that saves Codex task requirements, verification results and next actions across sessions.',
    role: 'Independent developer',
    sections: [
      ['Where did I stop?', 'A Git diff can show me a change to a form. It can’t tell me that I tested it on desktop, still need to check it on a phone and promised to leave the API alone. That missing information is what I wanted to carry into the next session.'],
      ['What goes into a checkpoint?', 'I keep a checklist with stable requirement IDs, the files I touched, checks I ran and one next action. A new session reads the saved task and compares it with the branch, diff and tests before continuing. Anything I left unsaved has to be reconstructed.'],
      ['Two sessions edit the same task', 'Each save names the revision it started from. If another session has already saved a newer revision, the helper rejects the stale write. I can read both sets of changes, merge the remaining work and retry.'],
      ['Where does the data live?', 'Checkpoints are plain text under the local Codex home, keyed by project path. Moving a checkout can change the lookup key. I keep secrets and transcripts out of the notes and use the same project location to resume.']
    ], related: ['OpenSource','unchartedos','proof']
  },
  moneyiq: {
    title: 'MoneyIQ — Offline bill splitting and freelance payments',
    description: 'Kevish Sewliya’s SwiftUI app keeps shared expenses, settlements, freelance quotes and reimbursements on an iPhone or iPad using SwiftData.',
    role: 'Independent developer',
    sections: [
      ['Who paid for dinner?', 'If one friend covers dinner for four, the payer has already covered their own share. I wanted the other three balances to be visible without everyone having to sign up. Split opens first, with equal splits and editable individual entries.'],
      ['An installment is only part of the story', 'In Projects, a client can pay a quote in several installments. A train ticket I bought for that project might also need reimbursement. I track that cost separately so I can mark it recovered without changing the original quote.'],
      ['Keeping the original currency', 'I kept existing records in the SwiftData store when I removed the account requirement. New installations start with the device currency. A saved project keeps its own currency so a change in device settings won’t relabel an old quote.']
    ], related: ['fitout','hangover-trails']
  },
  'computer-networks': {
    title: 'computer-networks — DNS failover across three Macs',
    description: 'A university networking lab by Kevish Sewliya and teammates comparing DNS replies, cached addresses and HTTPS responses during a server change.',
    role: 'University networking team member',
    sections: [
      ['Two ways to see a switch', 'We pointed a private name at a standby server and watched two things. A fresh DNS query told us which address the resolver returned. An HTTPS request told us which server actually answered the client.'],
      ['Why did the old page still load?', 'Our resolvers advertised a 30-second time to live. In one run, a fresh query showed the standby address at 00:03:36. The first normal macOS HTTPS request showing standby came at 00:04:09. That run showed a 33-second gap. Cache age and request timing can change the result.'],
      ['What a backup resolver covers', 'A second resolver can answer when the first one stops responding. The client still needs a working nginx server and an available backend. We checked the layers separately so a working lookup wouldn’t hide an application outage.']
    ], related: ['unchartedos','mips-memory']
  },
  fitout: {
    title: 'FitOut — On-device fitness profiles in SwiftUI',
    description: 'Kevish Sewliya’s iPhone fitness app uses SwiftData to preserve onboarding drafts, validate a goal and keep optional device integrations separate.',
    role: 'Independent developer · In development',
    sections: [
      ['Closing the app halfway through', 'A person can enter their height, put the phone down and come back later. I save the draft after each change. Completing the profile is a separate step that validates the selected goal and saves before advancing.'],
      ['One height, two displays', 'I keep a single numeric measurement in the profile and convert it for display. If I round a value in feet and inches and save it over the original on every unit switch, the measurement can drift.'],
      ['When an integration is unavailable', 'The profile and manual flow work without granting HealthKit access. I tested navigation and onboarding in the simulator with optional providers unavailable. That leaves device-specific behavior to verify on hardware.']
    ], related: ['moneyiq','health-up']
  },
  'carpet-studio': {
    title: 'Carpet Studio — A movable rug for the Mac desktop',
    description: 'How Kevish Sewliya used AppKit, a curved mesh and spring motion to cover Finder icons with a rug that lifts at the corner.',
    role: 'Independent developer · macOS preview',
    alt: 'Carpet Studio demo with a red woven rug covering sample files on a Mac desktop.',
    sections: [
      ['Where did my files go?', 'I wanted a clear desktop for a few minutes without moving a single document. The rug sits over the icons. Move it aside and the files are still in the same positions.'],
      ['Three gestures on one surface', 'The middle of the rug moves it. The lower-right corner changes its size. Pulling the upper-right corner inward reveals the desktop. Space or Return can hold the corner open while the rug has focus.'],
      ['Giving the edge some weight', 'A curved mesh bends the weave as the corner lifts. The backing and fringe follow the fold, and spring motion settles the fabric back into place when I let go.']
    ], related: ['unchartedos','herocount']
  },
  unchartedos: {
    title: 'UnchartedOS — Sync Audio Across Macs',
    description: 'Kevish Sewliya’s native Mac app brings playback controls and timed lyrics to the lock screen and shares system audio with nearby Macs.',
    role: 'Independent developer',
    alt: 'UnchartedOS homepage with the Mac download and a mini player over a mountain sunset.',
    sections: [
      ['What happens when the Mac locks?', 'The music keeps playing in its original app. I wanted to see the track, change it and follow the lyrics without unlocking my Mac. The player reads Now Playing information and sends commands back to the source. That lets it follow a change from a music app to a browser tab.'],
      ['Getting a window onto the lock screen', 'I used SwiftUI and AppKit for the interface, MediaRemote for playback information and SkyLight for window placement. Those last two are private macOS frameworks. A system update can change their behavior, so I keep the parts that talk to them separate from the lyrics and artwork views.'],
      ['What keeps the lyrics in time?', 'The player matches the playback position to timestamps from LRCLIB. Tracks with word timings can highlight one word at a time. When a track only has line timings, the interface follows the current line. Selecting a timed line seeks in the source app.'],
      ['How does UnchartedOS keep Macs in sync?', 'The host sends timestamped audio and schedules a local copy. Each Mac subtracts its reported output latency from the target time. The schedule adds at least 500 ms of buffering so guests have time to receive the audio. That delay tells us how long the host waits, not the measured difference between two speakers.']
    ], related: ['Article','behind-the-scenes','herocount']
  },
  dcode: {
    title: 'DCODE — GitHub Contribution Tracking',
    description: 'How Kevish Sewliya co-built DCODE at DevClub and used MongoDB aggregation, indexes and batch writes to track GitHub pull requests.',
    role: 'Co-developer at DevClub',
    alt: 'DCODE dashboard with contribution history, developer streaks and recent activity',
    sections: [
      ['What does DCODE track?', 'A student can discover a repository, open a pull request on GitHub and follow that work on a DCODE profile. My teammate and I built the platform for DevClub so that students could keep contributing between organized open source programs.'],
      ['From a GitHub event to a profile', 'I worked on the backend setup, data models and contribution processing. GitHub gives us activity on repositories and pull requests. The dashboard needs a different view of the same work, grouped by contributor and time period.'],
      ['Why batch the database writes?', 'One pull request can change several times before it merges. Updating every summary for every change repeats work. I used indexed queries to find the relevant records, aggregation to group activity and batch writes to update the resulting summaries. Scheduled processing lets the heavier work run separately from a profile visit.'],
      ['Why can the leaderboard lag behind a pull request?', 'A pull request opened between batches appears in the next refresh. For someone checking whether a specific pull request merged, the original pull request is the best place to look. The dashboard is useful for seeing a longer pattern across repositories.']
    ], related: ['Batch','OpenSource','love-leetcode']
  },
  'love-leetcode': {
    title: 'Love LeetCode — Coding Practice Platform',
    description: 'Kevish Sewliya built Love LeetCode to connect curated DSA problems, a browser editor, Judge0 execution and personal progress tracking.',
    role: 'Full-stack developer',
    alt: 'Love LeetCode landing page with links to start practicing and explore learning paths.',
    sections: [
      ['Where should I start practicing?', 'A blank editor and a long list of problems leave the learner with two jobs. They have to choose a problem and solve it. I organized problems by pattern, difficulty and frequency, with four levels for people who prefer a guided path.'],
      ['Which version is this?', 'The earlier React client is in love-leetcode-frontend. The Next.js client is in love-leetcode-platform. The separate Express backend uses Prisma. This case study describes the Next.js and PostgreSQL version.'],
      ['Running a submission', 'I used Monaco Editor for writing and editing code in the browser. I connected the submission flow to Judge0 for execution against test cases. Keeping those responsibilities separate means a learner can edit code in the same view where they read the problem and inspect the result.'],
      ['Returning to a hard problem', 'Progress and playlists answer different questions. The dashboard shows what someone has completed. A playlist lets them mark a solved problem for another attempt, for example when they understood a solution only after reading a hint. I used PostgreSQL and Prisma for the application data.']
    ], related: ['dcode','OpenSource']
  },
  'hangover-trails': {
    title: 'Hangover Trails booking platform',
    description: 'A client project by Kevish Sewliya connecting trip listings, bookings, traveler records, Razorpay payments and a travel operations dashboard.',
    role: 'Freelance software engineer',
    alt: 'Hangover Trails itinerary for Mechuka with the valley in the background.',
    sections: [
      ['What happens after checkout?', 'For the traveler, a successful booking is the end of checkout. For the agency, it starts a list of tasks. Staff still need the itinerary, the people on the trip and a record of what was paid. I built both the customer booking flow and the CRM used by the travel team.'],
      ['One booking, several travelers', 'Imagine one person booking a trip for three friends. Counting checkout records would give the wrong headcount. I kept bookings, individual traveler details and payment records distinct so staff could answer each question from the relevant record.'],
      ['Operating the platform', 'I used React for the customer and admin screens, Node.js and Express for the API, and PostgreSQL through Prisma for storage. I integrated Razorpay and set up monitoring and logs. When a payment needs investigation, endpoint availability alone can’t tell the team what happened to that booking.']
    ], related: ['peersupport','Experience']
  },
  peersupport: {
    title: 'PeerSupport mentorship marketplace',
    description: 'How Kevish Sewliya connected mentor profiles, scheduling, payments, refunds and video sessions for students preparing for the CAT exam.',
    role: 'Freelance software engineer',
    alt: 'PeerSupport mentor search and an illustration of a one-to-one video call.',
    sections: [
      ['What does a student book?', 'A student preparing for the CAT exam chooses a mentor and an available time. The mentor needs to publish availability and see upcoming sessions. I built the marketplace around the appointment that those two views share.'],
      ['Connecting a payment to a conversation', 'I used PostgreSQL and Prisma for the booking data and integrated Razorpay for payments and refunds. A payment record answers whether money moved. The appointment answers who should meet and when. Keeping both visible makes a cancellation much easier to interpret.'],
      ['When the call starts', 'The dashboard is the point of return for both people. I used Socket.IO for real-time communication and Agora for the video session. Those live interactions have a different lifetime from the booking record, which people still need after the call ends.']
    ], related: ['hangover-trails','Contact']
  },
  gdmi: {
    title: 'GDMI jewellery calculator',
    description: 'Kevish Sewliya’s client work on a jewellery pricing tool that combines AI-assisted tag reading, manual input, rates and valuation history.',
    role: 'Freelance software engineer',
    alt: 'GDMI calculator showing live metal rates and the option to enter jewellery details manually.',
    sections: [
      ['Where does AI help?', 'Reading a small jewellery tag and typing the same fields into a calculator is repetitive. I added a scanning path that suggests values from the tag. Staff can review those values, fix a mistaken reading or enter the details manually.'],
      ['Why keep manual entry?', 'A blurred digit can change the calculation even when the rest of the tag reads correctly. Having both paths makes it possible to continue with a damaged tag. The calculation uses the reviewed fields and rates, so the person using the tool can see what went into the result.'],
      ['How much can one digit matter?', 'Suppose a tag reads 8.5 g and the scan suggests 6.5 g. At an illustrative rate of ₹5,000 per gram, the weight component alone is ₹10,000 too low. I would correct the weight before saving the valuation. This example leaves out charges and taxes.'],
      ['Looking up a previous calculation', 'The React and TypeScript interface includes a history view, backed by Firestore. That gives staff a way to revisit a valuation without having to scan the physical tag again. I also built administrative controls and analytics.']
    ], related: ['OCR','case-studies','Experience']
  },
  herocount: {
    title: 'marvel-counter — HeroCount SVG visitor counter',
    description: 'How Kevish Sewliya built a serverless SVG counter for GitHub profiles with Redis, animated digits, rate limits and a read-only preview.',
    role: 'Independent developer',
    alt: 'HeroCount homepage showing a row of pixel characters holding visitor counts.',
    sections: [
      ['Why return an image?', 'A GitHub profile README can display an image hosted elsewhere. That makes an image request a useful interface for a counter. I built a Vercel function that returns an SVG with seven animated characters, each holding one digit.'],
      ['Where does the count live?', 'Serverless functions can handle consecutive requests on different instances. The count lives in Redis so the next request can pick up the same value. The renderer formats the number into seven positions, including leading zeroes, before drawing the signs.'],
      ['What does a view mean?', 'The count measures eligible image loads. Proxies and caches can change how often a request reaches the server, so it cannot tell you how many unique humans saw the profile. A read-only preview lets the owner check the design without adding another view.']
    ], related: ['Counter','OpenSource']
  },
  'neutron-2025': {
    title: 'Neutron 2.0 festival website',
    description: 'Kevish Sewliya’s work on the 2025 Neutron festival website for Newton School of Technology and Rishihood University, from schedules to registration.',
    role: 'Developer on the university festival team',
    alt: 'Neutron 2.0 festival desktop with event shortcuts and an artist window.',
    sections: [
      ['How do you navigate a festival?', 'Someone arriving from a workshop announcement already knows what they want. A first-time visitor may want to compare the competitions. Our team had to make both journeys work while giving the second edition of Neutron its own visual identity.'],
      ['Two approaches to the same information', 'The retro version puts the festival and countdown first. The desktop-inspired version uses familiar windows and icons to explore the program. In both designs, the useful unit is an event, with a description, a place on the schedule and a way to register.'],
      ['A test for both layouts', 'Pick a workshop that overlaps a competition. Starting from the homepage, find the start time for each, open the workshop registration and return to the schedule. I would check whether a visitor can still tell which event they selected after switching between the two.'],
      ['My contribution', 'I worked with the organizers on the interactive frontend and event APIs. The React and Tailwind CSS implementation brought workshops, competition listings, registration and partner information together for the festival.']
    ], related: ['OpenSource','leadership','mips-memory']
  },
  'health-up': {
    title: 'Health Up fitness dashboard',
    description: 'A look at Kevish Sewliya’s React frontend for Health Up, including Google sign-in, workout plans, nutrition records and progress views.',
    role: 'Frontend developer',
    alt: 'Health-UP landing page with workout equipment and a link to get started.',
    sections: [
      ['What belongs on the dashboard?', 'Opening a plan before a workout and checking progress afterward are different tasks. I split the frontend into views for workout plans, nutrition records and progress so someone could return to a specific task.'],
      ['The boundary between sign-in and tracking', 'I built the React interface and Google sign-in flow. The public page introduces the tracker. After sign-in, the interface can show the person’s own records. The backend is maintained in a separate repository.'],
      ['What I took into later projects', 'A plan describes what someone intends to do. A history describes what actually happened. I used a similar distinction in Love LeetCode, where a playlist and a record of completed problems serve different purposes.']
    ], related: ['love-leetcode','Projects']
  },
  'mips-memory': {
    title: 'A MIPS memory interface in Verilog',
    description: 'How Kevish Sewliya implemented address decoding, memory-mapped I/O and byte operations for a team-built 32-bit single-cycle MIPS processor.',
    role: 'Memory interface developer on a group project',
    sections: [
      ['Where should a store go?', 'Our processor uses the same store instruction for writing to memory and talking to a device. My part was the interface between the processor and those destinations. The controller decodes the address and routes the request to RAM or to an I/O register.'],
      ['Two addresses with special meaning', 'In our design, writing to 0xFFFF0000 sends a value to the output register. Writing to 0xFFFF0004 signals a halt. A write to either of those addresses should leave ordinary data memory alone.'],
      ['How do you test a byte load?', 'Take a byte with the value 0xFF. A signed byte load should produce 0xFFFFFFFF in a 32-bit register. An unsigned load should produce 0x000000FF. The same stored byte gives two different expected answers, so the pair makes a good test of the extension logic.'],
      ['A test for an accidental write', 'Here is a small test I would run in a simulator. Put 0x11223344 in RAM at address zero, then write 0x41 to the output register at 0xFFFF0000. Check the output and read address zero again. A decoder that only checks the low address bits could silently overwrite the original word.'],
      ['What else can go wrong?', 'I tested the instruction and data memories, byte stores, invalid addresses and misaligned word accesses. For a byte store, I also checked the neighboring bytes. A test that looks only at the new byte can miss an accidental overwrite of the rest of the word.']
    ], related: ['computer-networks','learnings','About']
  }
}
