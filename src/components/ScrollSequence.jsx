import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import img from '../img'
import { frames as FRAME_SETS, TOTAL_FRAMES } from '../data/baja2627Frames'

// A sticky full-height canvas that shows the frame of the exploded render matching the scroll position.
// Text panels scroll over it; each panel owns a range of frames, so the words line up with the picture.
// It only listens to scroll (passive) and never changes how the page scrolls. Scrolling up plays it back.
// Phones get a smaller, thinner frame set. Frames load when the section gets close; until a frame
// arrives, the nearest loaded one is drawn, so the canvas is never blank.
// With reduced motion: one still of the finished car, with the same text panels.

const frameUrl = (set, n) => img(`/images/baja-2627/seq/${set}/${String(n).padStart(3, '0')}.avif`)

// Order frames so coarse coverage arrives first: every 8th, then every 4th, then every 2nd, then the rest
function loadOrder(list) {
  const seen = new Set(), out = []
  for (const step of [8, 4, 2, 1]) list.forEach((f, i) => { if (i % step === 0 && !seen.has(f)) { seen.add(f); out.push(f) } })
  return out
}

export default function ScrollSequence({ panels, still, stillAlt }) {
  const reduce = useReducedMotion()
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const [setKey] = useState(() => (typeof window !== 'undefined' && window.matchMedia('(max-width: 700px)').matches ? 'm' : 'd'))

  useEffect(() => {
    if (reduce) return
    const section = sectionRef.current, canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const list = FRAME_SETS[setKey]
    const images = new Map()            // frame number -> loaded HTMLImageElement
    let target = 1, drawn = 0, raf = 0, started = false, alive = true

    // Panel k covers frames [from, to]; its share of the scroll is proportional to its weight
    const weights = panels.map(p => p.weight ?? 1)
    const total = weights.reduce((a, b) => a + b, 0)

    function frameForScroll() {
      const rect = section.getBoundingClientRect()
      const vh = window.innerHeight
      const range = Math.max(1, rect.height - vh)
      const p = Math.min(1, Math.max(0, -rect.top / range))
      let acc = 0
      for (let k = 0; k < panels.length; k++) {
        const share = weights[k] / total
        if (p <= acc + share || k === panels.length - 1) {
          const t = Math.min(1, Math.max(0, (p - acc) / share))
          const [a, b] = panels[k].frames
          return Math.round(a + t * (b - a))
        }
        acc += share
      }
      return TOTAL_FRAMES
    }

    // The loaded frame closest to the one we want
    function nearestLoaded(n) {
      if (images.has(n)) return n
      let best = 0, bestD = Infinity
      for (const f of images.keys()) { const d = Math.abs(f - n); if (d < bestD) { bestD = d; best = f } }
      return best
    }

    function size() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const { clientWidth: w, clientHeight: h } = canvas
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
      drawn = 0
    }

    function draw() {
      raf = 0
      const f = nearestLoaded(target)
      if (!f || f === drawn) return
      const im = images.get(f)
      const cw = canvas.width, ch = canvas.height
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cw, ch)
      if (ch > cw) {
        // Portrait phone: cover-fit would crop the car away, so draw the render wide in the upper part
        // of the screen (the text cards sit at the bottom) and fade its top and bottom edges into black
        const w = cw * 1.9, h = w * im.naturalHeight / im.naturalWidth
        const x = (cw - w) / 2, y = ch * 0.1
        ctx.drawImage(im, x, y, w, h)
        const fade = (y0, y1) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, Math.min(y0, y1), cw, Math.abs(y1 - y0)) }
        fade(y, y + h * 0.18); fade(y + h, y + h * 0.8)
      } else {
        // Cover-fit: the car sits right of centre, clear of the text panels
        const s = Math.max(cw / im.naturalWidth, ch / im.naturalHeight)
        const w = im.naturalWidth * s, h = im.naturalHeight * s
        ctx.drawImage(im, (cw - w) / 2, (ch - h) / 2, w, h)
      }
      drawn = f
    }
    const schedule = () => { if (!raf) raf = requestAnimationFrame(draw) }

    function load(n) {
      return new Promise(resolve => {
        const im = new Image()
        im.decoding = 'async'
        im.onload = () => { if (alive) { images.set(n, im); if (Math.abs(n - target) < Math.abs(nearestLoaded(target) - target) || drawn === 0 || n === target) { drawn = 0; schedule() } } resolve() }
        im.onerror = resolve
        im.src = frameUrl(setKey, n)
      })
    }

    // Load everything else once the section is within a screen of the viewport, a few at a time
    async function loadAll() {
      if (started) return
      started = true
      const queue = loadOrder(list).filter(f => !images.has(f))
      const workers = Array.from({ length: 6 }, async () => { while (alive && queue.length) await load(queue.shift()) })
      await Promise.all(workers)
    }

    const onScroll = () => { target = frameForScroll(); schedule() }
    const onResize = () => { size(); onScroll() }

    size()
    load(list[0]).then(onScroll)          // the first frame shows straight away
    const io = new IntersectionObserver(entries => { if (entries.some(e => e.isIntersecting)) { loadAll(); io.disconnect() } }, { rootMargin: '100% 0px' })
    io.observe(section)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      alive = false
      io.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [reduce, setKey, panels])

  return (
    <section ref={sectionRef} className="seq" style={{ '--seq-panels': panels.reduce((a, p) => a + (p.weight ?? 1), 0) }}>
      <div className="seq-stage">
        {reduce
          ? <img className="seq-still" src={still} alt={stillAlt} />
          : <canvas ref={canvasRef} className="seq-canvas" role="img" aria-label={stillAlt} />}
        <div className="seq-shade" aria-hidden="true" />
      </div>
      <div className="seq-panels">
        {panels.map((p, i) => (
          <div key={i} className="seq-panel" style={{ '--w': p.weight ?? 1 }}>
            <div className="seq-card glass">{p.content}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
