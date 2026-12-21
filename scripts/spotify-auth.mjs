import {randomBytes} from 'node:crypto'
import {closeSync, fsyncSync, lstatSync, openSync, readFileSync, renameSync, unlinkSync, writeFileSync} from 'node:fs'
import {createServer} from 'node:http'
import {parseEnv} from 'node:util'

const host = '127.0.0.1'
const port = 8888
const origin = `http://${host}:${port}`
const redirect = origin + '/callback'
const scopes = ['user-read-currently-playing', 'user-read-recently-played']
const envFile = new URL('../.env.local', import.meta.url)

function readSettings() {
  if (!lstatSync(envFile).isFile()) throw Error()
  return readFileSync(envFile, 'utf8')
}

function saveToken(original, token) {
  // Only accept a single-line value that can be quoted literally in dotenv.
  if (typeof token !== 'string' || !/^[A-Za-z0-9._~+/=-]+$/.test(token)) throw Error()
  const entry = /^([ \t]*(?:export[ \t]+)?SPOTIFY_REFRESH_TOKEN[ \t]*=[ \t]*)(?:"[^"\r\n]*"|'[^'\r\n]*'|[^\s#'"`]*)([ \t]*(?:#[^\r\n]*)?)$/gm
  const matches = [...original.matchAll(entry)]
  const keys = original.match(/^[ \t]*(?:export[ \t]+)?SPOTIFY_REFRESH_TOKEN[ \t]*=/gm) || []
  if (keys.length > 1 || keys.length !== matches.length) throw Error()
  const newline = original.includes('\r\n') ? '\r\n' : '\n'
  const updated = matches.length
    ? original.replace(entry, (_, prefix, comment) => prefix + '"' + token + '"' + comment)
    : original + (original.endsWith('\n') ? '' : newline) + 'SPOTIFY_REFRESH_TOKEN="' + token + '"' + newline

  const expected = {...parseEnv(original), SPOTIFY_REFRESH_TOKEN: token}
  const parsed = parseEnv(updated)
  if (Object.keys(parsed).length !== Object.keys(expected).length ||
      Object.entries(expected).some(([key,value]) => parsed[key] !== value)) throw Error()

  // Exclusive creation serializes writers. Replace the original only after a full write.
  const temporary = new URL('../.env.local.spotify.tmp', import.meta.url)
  const fd = openSync(temporary, 'wx', 0o600)
  try {
    try {
      writeFileSync(fd, updated)
      fsyncSync(fd)
    } finally {
      closeSync(fd)
    }
    if (readSettings() !== original) throw Error()
    renameSync(temporary, envFile)
  } catch (error) {
    unlinkSync(temporary)
    throw error
  }
}

async function exchange(code, id, secret) {
  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    redirect: 'error',
    signal: AbortSignal.timeout(15000),
    headers: {
      Authorization: 'Basic ' + Buffer.from(id + ':' + secret).toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams({grant_type:'authorization_code', code, redirect_uri:redirect})
  })
  if (!response.ok) throw Error()
  const data = await response.json()
  if (data.scope !== undefined) {
    const granted = new Set(data.scope.split(/\s+/))
    if (granted.size !== scopes.length || !scopes.every(scope => granted.has(scope))) throw Error()
  }
  return data.refresh_token
}

function start() {
  const original = readSettings()
  const {SPOTIFY_CLIENT_ID:id, SPOTIFY_CLIENT_SECRET:secret} = parseEnv(original)
  if (!id?.trim() || !secret?.trim()) throw Error()

  const state = randomBytes(32).toString('hex')
  const authorize = new URL('https://accounts.spotify.com/authorize')
  authorize.search = new URLSearchParams({
    client_id:id, response_type:'code', redirect_uri:redirect,
    scope:scopes.join(' '), state, show_dialog:'true'
  })

  let used = false
  const server = createServer(async (req,res) => {
    res.setHeader('Cache-Control','no-store')
    res.setHeader('Referrer-Policy','no-referrer')
    res.setHeader('Content-Type','text/plain; charset=utf-8')
    res.setHeader('Connection','close')
    const reply = (status, message) => {
      res.writeHead(status)
      res.end(message)
    }
    if (req.method !== 'GET' || req.headers.host !== `${host}:${port}`) return reply(400,'Invalid request.')
    if (used) return reply(409,'Authorization already handled.')
    if (req.url === '/') {
      res.setHeader('Location',authorize.href)
      return reply(302,'Opening Spotify.')
    }
    const [path,query] = req.url.split('?',2)
    if (path !== '/callback') return reply(404,'Unknown path.')
    const params = new URLSearchParams(query)
    if (params.getAll('state').length !== 1 || params.get('state') !== state) {
      return reply(400,'Invalid authorization state. Return to the original Spotify tab.')
    }

    used = true
    clearTimeout(timeout)
    server.close()
    const code = params.get('code')
    if (params.has('error') || !code || params.getAll('code').length !== 1) {
      process.exitCode = 1
      console.error('Authorization declined or incomplete. No changes saved.')
      return reply(400,'Authorization incomplete. You can close this tab.')
    }
    let failure = 'Spotify token exchange failed. Check your app settings and try again.'
    try {
      const token = await exchange(code,id,secret)
      failure = 'Could not safely update .env.local. Check its format, permissions and concurrent edits.'
      saveToken(original,token)
      console.log('Spotify refresh token saved to .env.local.')
      reply(200,'Spotify setup complete. Close this tab.')
    } catch {
      process.exitCode = 1
      console.error(failure)
      reply(500,'Setup failed. Check the terminal for instructions.')
    }
  })
  const timeout = setTimeout(() => {
    used = true
    server.close()
    server.closeAllConnections()
    process.exitCode = 1
    console.error('Authorization timed out. Run the helper again.')
  }, 5 * 60 * 1000)
  server.on('error', () => {
    clearTimeout(timeout)
    process.exitCode = 1
    console.error('Cannot start the callback server. Check that port 8888 is available.')
  })
  server.listen(port, host, () => console.log('Open ' + origin + '/ in your browser within five minutes.'))
}

try {
  start()
} catch {
  process.exitCode = 1
  console.error('Check that .env.local is a regular file containing the Spotify client ID and secret.')
}
