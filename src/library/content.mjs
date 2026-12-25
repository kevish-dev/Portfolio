export const email = 'prokevish07@gmail.com'
export const github = 'https://github.com/kevish-dev'
export const social = [
  ['github', 'GitHub', 'kevish-dev', github],
  ['linkedin', 'LinkedIn', 'kevish-sewliya', 'https://www.linkedin.com/in/kevish-sewliya/'],
  ['leetcode', 'LeetCode', 'kevish-dev', 'https://leetcode.com/u/kevish-dev/'],
  ['twitter', 'X', 'kevishdotdev', 'https://x.com/kevishdotdev'],
  ['mail', 'Email', email, 'mailto:' + email]
]

// Editorial order drives featured work, case navigation, search and public exports.
export const projects = [
  {
    name: 'Context-Portal', slug: 'context-portal', image: 'context-portal', type: 'Independent', mark: 'CP', color: 'sand',
    live: 'https://contextportal.kevish.dev/',
    summary: 'A local checkpoint that lets me pick up a Codex task after the chat is gone.',
    text: 'I built a Python tool that saves a task’s requirements, progress and next action alongside a reference to its Git project. When I start a new Codex session, I can compare that checkpoint with the files on disk.',
    tags: ['Python', 'Git', 'Codex'], repo: github + '/Context-Portal'
  },
  {
    name: 'UnchartedOS', slug: 'unchartedos', image: 'unchartedos-site', type: 'Independent',
    live: 'https://unchartedos.kevish.dev/',
    summary: 'Shared playback and timed lyrics on macOS.',
    text: 'I built a native macOS app with desktop and lock-screen controls, synced lyrics and shared playback for up to eight guest Macs on the local network.',
    tags: ['Swift', 'AppKit', 'Core Audio'], repo: github + '/UnchartedOS'
  },
  {
    name: 'PeerSupport', slug: 'peersupport', image: 'peersupport-site', repositoryName: 'PeerSupport', type: 'Client', color: 'blue', mark: 'PS',
    summary: 'I connected mentor availability, payments and live video calls for students preparing for the CAT exam.',
    text: 'I built the flow from finding a mentor and booking a time slot to paying and joining a video session. Mentors manage availability and bookings from their dashboard.',
    tags: ['Next.js', 'Socket.IO', 'Agora'], live: 'https://peersupport.space/'
  },
  {
    name: 'Hangover Trails', slug: 'hangover-trails', image: 'hangover-trails-site', repositoryName: 'Hangover', type: 'Client', color: 'sand', mark: 'HT',
    summary: 'Trip bookings, traveler lists and payments in one operations dashboard.',
    text: 'I connected the booking website to the travel team’s CRM. The same system handles trip itineraries, traveler details, payment records and day-to-day operations.',
    tags: ['React', 'PostgreSQL', 'Razorpay'], live: 'https://hangovertrails.com/'
  },
  {
    name: 'MoneyIQ', slug: 'moneyiq', type: 'Independent', mark: 'IQ', color: 'gold',
    summary: 'Shared bills and freelance payments, tracked offline on iPhone and iPad.',
    text: 'I built MoneyIQ around two questions. After a shared expense, who owes whom? After a client pays an installment, what is still due? Both ledgers work on the device without an account.',
    tags: ['Swift', 'SwiftUI', 'SwiftData'], repo: github + '/MoneyIQ'
  },
  {
    name: 'computer-networks', slug: 'computer-networks', type: 'University', mark: 'CN', color: 'blue',
    summary: 'A three-Mac lab for testing DNS changes and service failover.',
    text: 'Our team ran a private web service across three Macs. We compared DNS replies with the page a client actually received while moving traffic between the primary and standby servers.',
    tags: ['DNS', 'nginx', 'Express', 'HTTPS'], repo: github + '/computer-networks'
  },
  {
    name: 'FitOut', slug: 'fitout', type: 'Independent', mark: 'FO', color: 'sand',
    summary: 'A native iPhone fitness app that starts with an on-device profile.',
    text: 'I’m building FitOut in SwiftUI. A person can set a goal, leave onboarding partway through and return to the saved draft. The profile works without HealthKit access or an AI model.',
    tags: ['Swift', 'SwiftUI', 'SwiftData'], repo: github + '/FitOut'
  },
  {
    name: 'marvel-counter (HeroCount)', slug: 'herocount', image: 'herocount-site', type: 'Independent', color: 'red', mark: 'HC',
    summary: 'Animated visitor counters for developer profiles.',
    text: 'I built a serverless API that increments a persistent counter and returns an embeddable SVG. Redis stores the counts and supports rate limiting.',
    tags: ['Node.js', 'Redis', 'Vercel'], repo: github + '/marvel-counter', live: 'https://herocount.kevish.dev/'
  },
  {
    name: 'carpet-studio', slug: 'carpet-studio', image: 'carpet-studio-site', type: 'Independent', mark: 'CS', color: 'red',
    summary: 'A woven cover for Mac desktop icons. Lift a corner to peek underneath.',
    text: 'I built Carpet Studio as a macOS menu bar app. Drag the rug over a pile of desktop icons, resize it to fit and pull back a corner when you need a file. Everything stays where Finder left it.',
    tags: ['Swift', 'AppKit', 'macOS'], repo: github + '/carpet-studio', live: 'https://carpet-studio-kevish.sacredsun4096.chatgpt.site/'
  },
  {
    name: 'Love LeetCode platform', slug: 'love-leetcode', image: 'love-leetcode-site', type: 'Independent',
    summary: 'A place to practice data structures and algorithms.',
    text: 'I built a coding practice platform with curated problems, custom playlists and progress tracking. By December 2026, 200+ people had registered. I used Monaco Editor for editing and Judge0 for test execution.',
    tags: ['Next.js', 'PostgreSQL', 'Judge0'], repo: github + '/love-leetcode-platform', live: 'https://leetcode.kevish.dev/'
  },
  {
    name: 'Health-UP', slug: 'health-up', image: 'health-up-site', type: 'Independent',
    summary: 'A dashboard for workout plans and progress.',
    text: 'I built the React frontend for a fitness tracker. It brings workout plans, nutrition records and progress views into a single signed-in experience.',
    tags: ['JavaScript', 'React', 'Tailwind CSS'], repo: github + '/Health-UP', live:'https://health-up-weld.vercel.app/'
  },
  {
    name: 'Neutron 2.0 (2025)', slug: 'neutron-2025', image: 'neutron-2025-site', repositoryName: 'neutron2.0-Windows95', type: 'Community',
    summary: 'The website for our university tech festival.',
    text: 'I worked with the organizing team on event information, schedules and registration. My part included the interactive frontend and APIs for the festival site.',
    tags: ['React', 'Tailwind CSS', 'APIs'], live:'https://neutron2-0-windows95.vercel.app/'
  },
  {
    name: 'DCODE', slug: 'dcode', image: 'dcode', type: 'Community',
    summary: 'Year-round open source contributions.',
    text: 'I co-built a platform for DevClub where developers find repositories and track pull requests. I used MongoDB aggregation, indexes and batched writes to cut redundant database work.',
    tags: ['React', 'Node.js', 'MongoDB'], repo: 'https://github.com/DCODE-HQ/DCODE-platform'
  },
  {
    name: 'GDMI', slug: 'gdmi', image: 'gdmi-site', type: 'Client', color: 'gold', mark: 'GD',
    summary: 'AI-assisted jewellery valuation.',
    text: 'I built a calculator that reads jewellery tags and lets staff check or enter the details by hand. The app combines those inputs with rates and keeps a valuation history.',
    tags: ['TypeScript', 'React', 'Firestore'], live: 'https://gdmi.in/'
  },
  {
    name: 'MIPS memory interface', slug: 'mips-memory', type: 'University', color: 'blue', mark: 'IO',
    summary: 'Routing memory requests in a 32-bit processor.',
    text: 'I designed and tested the Verilog memory interface for our team’s single-cycle MIPS processor, including byte loads, address checks and memory-mapped I/O.',
    tags: ['Verilog', 'MIPS', 'Computer architecture']
  },
]

export const stack = {
  Languages: {
    TypeScript: 'www.typescriptlang.org/docs/', JavaScript: 'developer.mozilla.org/en-US/docs/Web/JavaScript',
    Python: 'docs.python.org/3/', Swift: 'www.swift.org/documentation/', Go: 'go.dev/doc/', Rust: 'doc.rust-lang.org/book/', SQL: 'www.postgresql.org/docs/current/sql.html'
  },
  Frontend: {
    React: 'react.dev/', 'Next.js': 'nextjs.org/docs', Tailwind: 'tailwindcss.com/docs', SwiftUI: 'developer.apple.com/documentation/swiftui', Zustand: 'zustand.docs.pmnd.rs/'
  },
  Backend: {
    'Node.js': 'nodejs.org/docs/latest/api/', Express: 'expressjs.com/', Django: 'docs.djangoproject.com/', FastAPI: 'fastapi.tiangolo.com/', Prisma: 'www.prisma.io/docs', 'Socket.IO': 'socket.io/docs/v4/'
  },
  Databases: {
    PostgreSQL: 'www.postgresql.org/docs/', MongoDB: 'www.mongodb.com/docs/', Redis: 'redis.io/docs/', SQLite: 'sqlite.org/docs.html', Firestore: 'firebase.google.com/docs/firestore'
  },
  DevOps: {
    Docker: 'docs.docker.com/', AWS: 'docs.aws.amazon.com/', 'Google Cloud': 'cloud.google.com/docs', Nginx: 'nginx.org/en/docs/', 'GitHub Actions': 'docs.github.com/actions', Grafana: 'grafana.com/docs/'
  },
  AI: {
    PyTorch: 'pytorch.org/docs/', PaddleOCR: 'www.paddleocr.ai/', 'Cloud Vision': 'cloud.google.com/vision/docs', LangChain: 'docs.langchain.com/'
  }
}

export const work = [
  ['Freelance Software Engineer', 'Independent', '2024 – Present', [
    'I work directly with clients, from the first conversation about what they need through deployment and maintenance.',
    'I built booking and payment workflows for Hangover Trails and PeerSupport, and an AI-assisted jewellery valuation tool for GDMI.'
  ]],
  ['AI Intern', 'SortMyPrep', 'May – Jul 2026', [
    'I worked on a Python pipeline that extracts questions, diagrams and solutions from academic PDFs using Google Cloud Vision and PaddleOCR.',
    'I checked equations, diagrams and answer choices against the original pages, corrected formatting errors and prepared structured datasets.'
  ]],
  ['Full-Stack Web Developer Intern', 'Kixar', 'Oct – Nov 2025', [
    'I implemented coupon eligibility, usage limits and pricing logic for a sports booking platform.',
    'I integrated discounts into partial payments and helped debug production deployments on Linux.'
  ]]
]
export const community = [
  ['General Secretary', 'DevClub · Newton School of Technology', 'Leadership', [
    'I coordinate the open source, full-stack and mobile teams, mentor student developers and help run technical programs. I co-developed DCODE with a fellow club member.'
  ]],
  ['Technical team', 'Neutron & Damru', 'University events', [
    'I worked on festival websites, planned features with the organizing teams and coordinated architecture, development and deployment.'
  ]]
]
export const education = [
  ['B.Tech in Artificial Intelligence', 'Newton School of Technology × Rishihood University', '2024 – 2028 (expected)', [
    'My coursework includes machine learning, computer networks and computer architecture. For our group’s MIPS processor, I implemented the memory interface in Verilog.'
  ]]
]
