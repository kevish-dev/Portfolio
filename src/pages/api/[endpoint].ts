import type { NextApiRequest, NextApiResponse } from 'next'
import { api } from '@/library/services.mjs'

export const config = { api: { bodyParser: false } }

export default function handle(req: NextApiRequest, res: NextApiResponse) {
  const endpoint = req.query.endpoint
  if (typeof endpoint !== 'string' || !['status', 'visitors', 'listening', 'guestbook', 'counter', 'mcp'].includes(endpoint)) {
    return res.status(404).end()
  }
  const path = endpoint === 'mcp' ? '/mcp' : endpoint === 'counter' ? '/api/views' : '/api/' + endpoint
  return api(req, res, path)
}
