// Fetches the newest addon release from GitHub at build time and writes src/generated/release.json.
// GitHub Pages only serves static files, so this is how the page learns the current version.
// Offline or rate-limited? The last fetched file is kept; without one a fallback from the config is written.
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = resolve(root, 'src/generated/release.json')
const repo = process.env.ADDON_REPO ?? 'Faey2222/Forever-QoL-Panel'

// Used only when GitHub cannot be reached and no earlier result exists.
const fallback = {
  version: '2.4.0',
  tag: 'v2.4.0',
  publishedAt: '2026-12-22T00:14:08Z',
  url: `https://github.com/${repo}/releases/latest`,
  zipUrl: null,
  zipSize: null,
  source: 'fallback',
}

async function fetchLatest() {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'readycheck-website-build' }
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
    headers,
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`)
  const r = await res.json()
  const zip = (r.assets ?? []).find((a) => a.name.endsWith('.zip'))
  return {
    version: String(r.tag_name).replace(/^v/, ''),
    tag: r.tag_name,
    publishedAt: r.published_at,
    url: r.html_url,
    zipUrl: zip?.browser_download_url ?? null,
    zipSize: zip?.size ?? null,
    source: 'github',
    fetchedAt: new Date().toISOString(),
  }
}

mkdirSync(dirname(out), { recursive: true })
try {
  const data = await fetchLatest()
  writeFileSync(out, JSON.stringify(data, null, 2) + '\n')
  console.log(`[release] ${repo}: ${data.tag} (${data.publishedAt})`)
} catch (err) {
  if (existsSync(out)) {
    const kept = JSON.parse(readFileSync(out, 'utf8'))
    console.warn(`[release] ${err.message} – keeping ${kept.tag} from the last fetch`)
  } else {
    writeFileSync(out, JSON.stringify(fallback, null, 2) + '\n')
    console.warn(`[release] ${err.message} – writing fallback ${fallback.tag}`)
  }
}
