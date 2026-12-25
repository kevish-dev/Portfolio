import { projects as archive } from '@/library/content.mjs'
import { cases } from '@/library/cases.mjs'
import { socialUrls } from './site'

export interface Project {
  slug: string
  title: string
  image?: string
  imageAlt?: string
  preview?: 'checkpoint' | 'audio'
  summary: string
  description: string
  technologies: string[]
  liveDemo: string | null
  sourceCode: string | null
  // Case study fields. Optional sections are rendered only when filled in with verified facts.
  problem?: string
}

const existing: Omit<Project, 'liveDemo' | 'image'>[] = [
  {
    slug: 'unchartedos',
    title: 'UnchartedOS',
    summary: 'I scheduled audio on the host and guest Macs so nearby speakers could play the same song in sync.',
    description: 'I built a native macOS app for controlling music and following synced lyrics on the desktop and lock screen. Listen Together shares system audio with up to eight guest Macs on a local network.',
    technologies: ['Swift', 'SwiftUI', 'AppKit', 'Core Audio', 'Bonjour'],
    sourceCode: `${socialUrls.github}/UnchartedOS`,
    problem: 'Two Macs can receive the same audio and still sound out of sync. Each has its own clock, network delay and speaker latency.',
  },
  {
    slug: 'love-leetcode',
    title: 'Love LeetCode',
    summary: 'A practice platform where 200+ people registered to solve problems, run tests and track progress.',
    description: 'A full-stack platform for practising data structures and algorithms. Learners pick problems by pattern, difficulty and frequency, follow level-based learning paths, run code in the browser and track their progress.',
    technologies: ['Next.js', 'Monaco Editor', 'Judge0', 'Express', 'Prisma', 'PostgreSQL'],
    sourceCode: `${socialUrls.github}/love-leetcode-platform`,
    problem: 'Practising DSA usually means juggling a problem list, an editor and a progress spreadsheet in separate places.',
  },
  {
    slug: 'dcode',
    title: 'DCODE',
    imageAlt: 'DCODE connects student developers with open-source projects.',
    summary: 'We batched contribution updates to reduce repeated database work. The trade-off is a leaderboard that can lag behind GitHub.',
    description: 'A fellow DevClub member and I built DCODE for students contributing to open source. We batched GitHub updates and indexed queries to reduce repeated database work. A new pull request can arrive between batches, so the leaderboard can lag.',
    technologies: ['React', 'Node.js', 'Firebase', 'MongoDB', 'Firebase Auth', 'Auth0'],
    sourceCode: 'https://github.com/DCODE-HQ/DCODE-platform',
    problem: 'Students who want to start with open source often do not know where to begin or how to track their contributions.',
  },
  {
    slug: 'neutron-2025',
    title: 'Neutron 2.0 (2025)',
    imageAlt: 'Neutron 2025 festival website home page in a Windows 95 inspired theme',
    summary: 'The website for Neutron 2.0 (2025), the tech fest of Newton School of Technology and Rishihood University.',
    description: 'The festival website for Neutron Fest, an AI-focused techno-cultural festival by Newton School of Technology and Rishihood University, with event details, schedules, registration and partner information.',
    technologies: ['React', 'Tailwind CSS', 'CSS'],
    sourceCode: null,
    problem: 'The festival needed a new website for its second edition, Neutron 2.0.',
  },
  {
    slug: 'health-up',
    title: 'Health Up',
    imageAlt: 'Health Up home page: a fitness tracking web application',
    summary: 'A fitness web app for workout plans, nutrition tracking and progress monitoring.',
    description: 'A health and fitness app with personalised workout plans, nutrition tracking and progress monitoring.',
    technologies: ['React', 'Tailwind CSS', 'JavaScript'],
    sourceCode: `${socialUrls.github}/Health-UP`,
  },
]

export const projects: Project[] = archive.map(p => {
  const detail = existing.find(item => item.slug === p.slug)
  const study = cases[p.slug as keyof typeof cases]
  return {
    slug: p.slug, summary: p.summary, description: p.text,
    technologies: p.tags, sourceCode: p.repo ?? null,
    image: p.image ? `/images/${p.image}.webp` : undefined,
    imageAlt: 'alt' in study ? study.alt : undefined,
    preview: p.slug === 'context-portal' ? 'checkpoint' : p.slug === 'unchartedos' ? 'audio' : undefined,
    ...detail, title: p.name, liveDemo: p.live ?? null,
  }
})

export const getProject = (slug: string) => projects.find(p => p.slug === slug)
