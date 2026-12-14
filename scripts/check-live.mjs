// After a deploy: checks that the live site serves every built file complete.
// Once GitHub Pages delivered a deploy with empty files (a grey page), so the
// workflow runs this and redeploys or fails loudly instead of leaving it broken.
//
//   node scripts/check-live.mjs <dist folder> <site url>
//
// Compares the size of each file in the dist folder with what the site returns.
// Retries for a few minutes, since the CDN can take a moment to pick up a deploy.

import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const [dist = 'dist', site = 'https://readycheck.org/'] = process.argv.slice(2)
const base = site.endsWith('/') ? site : site + '/'

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name)
    return statSync(p).isDirectory() ? files(p) : [p]
  })
}

const expected = files(dist).map((p) => ({
  path: relative(dist, p).split('\\').join('/'),
  size: statSync(p).size,
}))

// The page must load its own script: index.html names the bundle it needs.
const html = readFileSync(join(dist, 'index.html'), 'utf8')
if (!/<script[^>]+src="[^"]*assets\/index-[^"]+\.js"/.test(html)) {
  console.error('[check-live] dist/index.html does not load a script bundle')
  process.exit(1)
}

async function check() {
  const bad = []
  for (const f of expected) {
    if (f.path === 'CNAME' || f.path === '.nojekyll') continue
    const url = base + (f.path === 'index.html' ? '' : f.path)
    try {
      const res = await fetch(url, { cache: 'no-store' })
      const got = (await res.arrayBuffer()).byteLength
      // index.html can differ by a few bytes if a CDN rewrites it; the rest must match exactly.
      const ok = res.ok && (f.path === 'index.html' ? got > 0 : got === f.size)
      if (!ok) bad.push(`${f.path}: status ${res.status}, ${got} of ${f.size} bytes`)
    } catch (e) {
      bad.push(`${f.path}: ${e.message}`)
    }
  }
  return bad
}

const tries = Number(process.env.CHECK_TRIES || 6)
for (let i = 1; i <= tries; i++) {
  const bad = await check()
  if (!bad.length) {
    console.log(`[check-live] all ${expected.length} files served complete from ${base}`)
    process.exit(0)
  }
  console.log(`[check-live] try ${i}/${tries}: ${bad.length} files wrong`)
  for (const b of bad.slice(0, 10)) console.log('  ' + b)
  if (i < tries) await new Promise((r) => setTimeout(r, 30_000))
}
console.error('[check-live] the live site is broken')
process.exit(1)
