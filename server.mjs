import http from 'node:http'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseProfile, computePoints } from './lib/parseProfile.js'
import { MS, TIERS, BONUS_TASK, BUILDATHON_PTS, BUILDATHON_SOCIAL_PTS, scoreProfile } from './lib/points.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PUBLIC_DIR = path.join(__dirname, 'public')
const PORT = Number(process.env.PORT || 3456)

const ALLOWED_HOSTS = new Set([
  'www.cloudskillsboost.google',
  'cloudskillsboost.google',
  'www.skills.google',
  'skills.google',
])
const UUID_RE = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
}

function normalizeProfileUrl(input) {
  if (!input || typeof input !== 'string') return null
  let s = input.trim()
  if (UUID_RE.test(s) && !s.includes('/')) {
    return `https://www.cloudskillsboost.google/public_profiles/${s.match(UUID_RE)[0].toLowerCase()}`
  }
  if (!/^https?:\/\//i.test(s)) s = 'https://' + s
  let u
  try {
    u = new URL(s)
  } catch {
    return null
  }
  if (!ALLOWED_HOSTS.has(u.hostname)) return null
  const m = u.pathname.match(new RegExp(`/public_profiles/(${UUID_RE.source})`, 'i'))
  if (!m) return null
  return `https://www.cloudskillsboost.google/public_profiles/${m[1].toLowerCase()}`
}

async function safeFetchProfile(startUrl) {
  let url = startUrl
  for (let hop = 0; hop < 5; hop++) {
    const res = await fetch(url, {
      headers: { 'User-Agent': UA, Accept: 'text/html,application/xhtml+xml' },
      redirect: 'manual',
      signal: AbortSignal.timeout(12000),
    })
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get('location')
      if (!loc) throw new Error('Redirect tanpa lokasi tujuan.')
      const next = new URL(loc, url)
      if (next.protocol !== 'https:' || !ALLOWED_HOSTS.has(next.hostname)) {
        throw new Error('Redirect mengarah ke host di luar Google Skills.')
      }
      url = next.toString()
      continue
    }
    if (!res.ok) {
      throw new Error(`Profil tidak bisa diakses (HTTP ${res.status}). Pastikan profil di-set PUBLIC.`)
    }
    return await res.text()
  }
  throw new Error('Terlalu banyak redirect saat mengambil profil.')
}

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(data))
}

async function readJsonBody(req) {
  const chunks = []
  let total = 0
  for await (const chunk of req) {
    total += chunk.length
    if (total > 2 * 1024 * 1024) throw new Error('Payload terlalu besar.')
    chunks.push(chunk)
  }
  const raw = Buffer.concat(chunks).toString('utf8')
  return raw ? JSON.parse(raw) : {}
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${PORT}`)

  if (req.method === 'GET' && url.pathname === '/api/health') {
    return sendJson(res, 200, { ok: true, milestones: MS, tiers: TIERS })
  }

  if (req.method === 'POST' && url.pathname === '/api/count') {
    try {
      const body = await readJsonBody(req)
      const normalized = normalizeProfileUrl(body.profileUrl)
      if (!normalized) {
        return sendJson(res, 400, {
          error: 'URL atau UUID profil tidak valid. Contoh: https://www.cloudskillsboost.google/public_profiles/<UUID>',
        })
      }

      const html = await safeFetchProfile(normalized)
      const parsed = parseProfile(html)
      if (!parsed.name && parsed.badges.length === 0) {
        return sendJson(res, 422, {
          error: 'Profil tidak terbaca. Pastikan visibilitas profil sudah di-set PUBLIC.',
        })
      }

      const p = computePoints(parsed.badges)
      const sc = scoreProfile(p.seasonGamePoints, p.seasonSkills, p.facilGames, p.facilSkills)

      return sendJson(res, 200, {
        ok: true,
        profileUrl: normalized,
        name: parsed.name || 'Peserta Arcade',
        avatar: parsed.avatar,
        ...p,
        ...sc,
        milestones: MS,
        tiers: TIERS,
        bonusConfig: {
          aiAgent: BONUS_TASK,
          buildathonBase: BUILDATHON_PTS,
          buildathonSocial: BUILDATHON_SOCIAL_PTS,
        },
      })
    } catch (err) {
      const message = err?.name === 'TimeoutError'
        ? 'Request ke Google Skills timeout. Coba lagi sebentar.'
        : (err?.message || 'Gagal memproses profil.')
      return sendJson(res, 502, { error: message })
    }
  }

  if (req.method === 'GET') {
    const safePath = url.pathname === '/' ? '/index.html' : url.pathname
    const filePath = path.normalize(path.join(PUBLIC_DIR, safePath))
    if (!filePath.startsWith(PUBLIC_DIR)) {
      res.writeHead(403)
      return res.end('Forbidden')
    }
    try {
      const data = await fs.readFile(filePath)
      const ext = path.extname(filePath)
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' })
      return res.end(data)
    } catch {
      res.writeHead(404)
      return res.end('Not found')
    }
  }

  res.writeHead(405)
  res.end('Method not allowed')
})

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Arcade Counter berjalan di http://localhost:${PORT}`)
})
