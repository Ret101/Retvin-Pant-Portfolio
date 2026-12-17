// Runs before `vite build` and `vite` (see package.json).
// Cards, the work index and "Keep exploring" show project photos small, but the originals are
// 1500–2000 px JPGs and PNGs. This writes a 1400 px WebP copy of each one into public/images/w/,
// which src/img.js `thumb()` points to. Copies are regenerated only when the original is newer.
import { readFileSync, existsSync, statSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'

// Files whose image paths are shown as thumbnails
const sources = ['src/data/projects.js', 'src/data/listings.js', 'src/pages/Home.jsx', 'src/pages/projects/LonghornBaja.jsx', 'src/pages/projects/Baja2526.jsx', 'src/pages/projects/Baja2627.jsx']

// Must match thumbSlug() in src/img.js
const thumbSlug = path =>
  path.replace(/^\//, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

const paths = new Set()
for (const file of sources) {
  for (const m of readFileSync(file, 'utf8').matchAll(/img\('([^']+\.(?:jpe?g|png|webp))'\)/gi)) paths.add(m[1])
}

const outDir = join('public', 'images', 'w')
mkdirSync(outDir, { recursive: true })

let made = 0
for (const path of paths) {
  const src = join('public', path)
  if (!existsSync(src)) { console.warn(`thumbs: missing ${path}`); continue }
  const out = join(outDir, `${thumbSlug(path)}.webp`)
  if (existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs) continue
  await sharp(src).rotate().resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 86 }).toFile(out)
  made++
}
console.log(`thumbs: ${paths.size} images, ${made} copies written`)
