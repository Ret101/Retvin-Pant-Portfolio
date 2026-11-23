import { useReducedMotion } from 'framer-motion'
import img from '../img'

// A short, silent, looping clip (stands in for a GIF). With reduced motion it waits on its poster with controls.
export default function LoopVideo({ src, poster, label, className, style }) {
  const reduceMotion = useReducedMotion()
  return (
    <video
      src={img(src)}
      poster={poster ? img(poster) : undefined}
      autoPlay={!reduceMotion}
      controls={!!reduceMotion}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      className={className}
      style={style}
    />
  )
}
