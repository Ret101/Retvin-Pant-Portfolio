const base = import.meta.env.BASE_URL
export default function img(path) {
  return base + (path.startsWith('/') ? path.slice(1) : path)
}

// The 1400 px WebP copy that scripts/thumbs.mjs makes of a project photo, for cards and lists.
// Takes the same value img() returns. Must match thumbSlug() in scripts/thumbs.mjs.
const thumbSlug = path =>
  path.replace(/^\//, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

export function thumb(url) {
  if (!url || !url.startsWith(base)) return url
  return `${base}images/w/${thumbSlug(url.slice(base.length))}.webp`
}
