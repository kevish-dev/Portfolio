'use client'

import { track } from '@vercel/analytics'
import { useEffect, useRef, useState } from 'react'
import { useFormState, useFormStatus } from 'react-dom'
import { CONTACT_EMAIL } from '@/data/site'
import { sendMessage, type ContactState } from './actions'

const initial: ContactState = { status: 'idle', message: '' }

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="solid self-start disabled:opacity-60"
    >
      {pending ? 'Sending…' : 'Send message'}
    </button>
  )
}

const field = 'w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500/30'

export default function ContactForm() {
  const [copy, setCopy] = useState('Copy email')
  const [state, action] = useFormState(sendMessage, initial)
  const [startedAt, setStartedAt] = useState(0)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => setStartedAt(Date.now()), [])
  useEffect(() => {
    if (state.status === 'success') formRef.current?.reset()
    if (state.delivered && process.env.NEXT_PUBLIC_VERCEL_ENV) track('Contact delivered')
  }, [state])

  return (
    <form ref={formRef} action={action} className="flex flex-col gap-5">
      <input type="hidden" name="startedAt" value={startedAt} />
      {/* Honeypot: hidden from people and screen readers, filled in by bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="font-medium">Name</label>
        <input id="name" name="name" type="text" required maxLength={100} autoComplete="name" className={field} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="font-medium">Email</label>
        <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" className={field} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="subject">Subject (optional)</label>
        <input id="subject" name="subject" maxLength={150} className={field} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="font-medium">Message</label>
        <textarea id="message" name="message" required minLength={10} maxLength={5000} rows={6} className={field} />
      </div>

      <div className="resources">
        <SubmitButton />
        <button type="button" onClick={() => {
          if (!formRef.current) return
          const data = new FormData(formRef.current)
          const body = [data.get('message'), '', data.get('name'), data.get('email')].join('\n')
          const subject = String(data.get('subject') || 'Portfolio inquiry')
          location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
        }}>Open in mail app ↗</button>
        <a download href="/contact.vcf">Save contact</a>
        <button type="button" aria-live="polite" onClick={async () => {
          try { await navigator.clipboard.writeText(CONTACT_EMAIL); setCopy('Email copied') }
          catch { setCopy(CONTACT_EMAIL) }
        }}>{copy}</button>
      </div>

      <p
        role="status"
        aria-live="polite"
        className={state.status === 'error' ? 'text-red-700' : 'text-green-700'}
      >
        {state.message}
      </p>
    </form>
  )
}
