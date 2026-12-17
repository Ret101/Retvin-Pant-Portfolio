import { useState } from 'react'
import img from '../img'

// 2025–26 vs 2026–27, one subsystem at a time (the same list-plus-stage pattern as FullCarIntegration).
// A view is a drag slider only where both renders were checked to line up (same orthographic view,
// trimmed and scaled to one canvas). Every other view sits side by side, with a note when the angles differ.

const OLD = '/images/full-car/'
const NEW = '/images/baja-2627/compare/'

export const subsystems = [
  {
    id: 'car', title: 'Full car', note: 'Same frame, second car',
    views: [
      { id: 'front', label: 'Front', slider: true, old: NEW + 'fullcar-front-2526.webp', next: NEW + 'fullcar-front-2627.webp' },
      { id: 'side',  label: 'Side',  slider: true, old: NEW + 'fullcar-side-2526.webp',  next: NEW + 'fullcar-side-2627.webp' },
      { id: 'iso',   label: 'Iso',   old: OLD + 'car-iso.webp', next: NEW + 'fullcar-iso-2627.webp', angle: 'Similar angles, not identical' },
    ],
    changes: [
      ['Powertrain', 'Chain drive', 'Transverse engine, Dana H12 gearbox, no chain'],
      ['Rear trailing arm', 'Welded tube arm', 'Machined 7075-T6 plate arm'],
      ['Ball joints', 'Bolt-on ball joints', 'Spherical bearings in welded cups'],
      ['Rear hub', 'Steel, 2.2 lb', '7075-T6 with wire-EDM spline insert, 1.6 lb'],
    ],
  },
  {
    id: 'chassis', title: 'Chassis', note: 'Chassis subteam', credit: 'Designed by the chassis subteam.',
    views: [
      { id: 'front', label: 'Front', slider: true, old: NEW + 'chassis-front-2526.webp', next: NEW + 'chassis-front-2627.webp' },
      { id: 'iso',   label: 'Iso',   old: OLD + 'sub-chassis-iso.webp', next: NEW + 'chassis-iso-2627.webp', angle: 'Similar angles, not identical' },
    ],
    changes: [
      ['Engine mount', 'Raised the centre of gravity', 'Simpler, lower, adjustable mount'],
      ['Rest of the frame', '', 'Mostly the same as 2025–26'],
    ],
    why: 'A lower engine mount lowers the centre of gravity.',
  },
  {
    id: 'powertrain', title: 'Powertrain', note: 'Powertrain subteam', credit: 'Designed by the powertrain subteam.',
    views: [
      { id: 'iso', label: 'Iso', old: OLD + 'sub-powertrain-iso.webp', next: NEW + 'powertrain-iso-2627.webp', angle: 'Angles differ' },
    ],
    changes: [
      ['Drive', 'Chain drive', 'Transverse engine, Dana H12 gearbox, no chain'],
    ],
    why: 'Chain drive and alignment failures, and a high centre of gravity.',
  },
  {
    id: 'front', title: 'Front suspension', note: 'Dynamics · my area',
    views: [
      { id: 'front', label: 'Front', old: OLD + 'sub-front-suspension-front.webp', next: NEW + 'front-susp-front-2627.webp', angle: 'Same view; 2026–27 shown without tires' },
      { id: 'iso',   label: 'Iso',   old: OLD + 'sub-front-suspension-iso.webp', next: NEW + 'front-susp-iso-2627.webp', angle: 'Angles differ' },
    ],
    changes: [
      ['Ball joints', 'Bolt-on ball joints', 'Spherical bearings in welded cups'],
      ['Arms', 'All-steel 4130 tube arms', '6061-T6 upper, 4130 lower'],
    ],
    why: 'Spherical bearings give more articulation and load capacity than bolt-on ball joints.',
  },
  {
    id: 'rear', title: 'Rear suspension', note: 'Dynamics · my area',
    views: [
      { id: 'iso', label: 'Iso', old: OLD + 'sub-rear-suspension-iso.webp', next: NEW + 'rear-susp-iso-2627.webp', angle: 'Angles differ' },
    ],
    changes: [
      ['Trailing arm', 'Welded tube arm', 'Machined 7075-T6 plate arm'],
      ['Shock mount', 'Welded steel tabs', 'Bolted 7075-T6 clevis, 224 g'],
      ['Rear hub', 'Steel, 2.2 lb', '7075-T6 with wire-EDM spline insert, 1.6 lb'],
    ],
    why: 'Less unsprung mass and no welds on the arm, made in-house; the clevis removes a stress hot spot; the old hub let the rotor run out of parallel with the pads.',
  },
]

function Slider({ view }) {
  const [x, setX] = useState(50)
  return (
    <div className="cmp-slider" style={{ '--x': `${x}%` }}>
      <img src={img(view.old)} alt={`2025–26 car, ${view.label.toLowerCase()} view`} />
      <img src={img(view.next)} alt={`2026–27 car, ${view.label.toLowerCase()} view`} className="cmp-slider-top" />
      <span className="cmp-tag cmp-tag-old">2025–26</span>
      <span className="cmp-tag cmp-tag-new">2026–27</span>
      <span className="cmp-slider-line" aria-hidden="true" />
      <input
        type="range" min="0" max="100" value={x}
        onChange={e => setX(Number(e.target.value))}
        aria-label="Drag to compare: left shows 2026–27, right shows 2025–26"
        className="cmp-slider-input"
      />
    </div>
  )
}

function Pair({ view }) {
  return (
    <div className="cmp-pair">
      <figure>
        <img src={img(view.old)} alt={`2025–26 car, ${view.label.toLowerCase()} view`} loading="lazy" />
        <figcaption>2025–26</figcaption>
      </figure>
      <figure>
        <img src={img(view.next)} alt={`2026–27 car, ${view.label.toLowerCase()} view`} loading="lazy" />
        <figcaption>2026–27</figcaption>
      </figure>
    </div>
  )
}

export default function CarCompare() {
  const [subId, setSubId] = useState(subsystems[0].id)
  const [viewId, setViewId] = useState(subsystems[0].views[0].id)
  const sub = subsystems.find(s => s.id === subId)
  const view = sub.views.find(v => v.id === viewId) ?? sub.views[0]

  const pick = id => { setSubId(id); setViewId(subsystems.find(s => s.id === id).views[0].id) }

  return (
    <div className="cmp">
      <div className="car-viewer-list cmp-list" role="tablist" aria-label="Subsystem" aria-orientation="vertical">
        {subsystems.map(s => (
          <button key={s.id} type="button" role="tab" aria-selected={s.id === subId} aria-controls="cmp-stage" onClick={() => pick(s.id)}>
            <strong>{s.title}</strong>
            <span>{s.note}</span>
          </button>
        ))}
      </div>

      <div id="cmp-stage" className="cmp-stage" role="tabpanel">
        <div className="cmp-views">
          <div className="car-viewer-views" role="group" aria-label="View">
            {sub.views.map(v => (
              <button key={v.id} type="button" aria-pressed={v.id === view.id} onClick={() => setViewId(v.id)}>{v.label}</button>
            ))}
          </div>
          <span className="cmp-angle">{view.slider ? 'Matched view: drag to compare' : view.angle}</span>
        </div>
        {view.slider ? <Slider key={`${sub.id}-${view.id}`} view={view} /> : <Pair view={view} />}

        <div className="fea-table-wrap">
          <table className="fea-table cmp-table">
            <thead><tr><th>Part</th><th>2025–26</th><th>2026–27</th></tr></thead>
            <tbody>
              {sub.changes.map(([part, a, b]) => (
                <tr key={part}><td>{part}</td><td>{a || '—'}</td><td>{b}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        {(sub.why || sub.credit) && (
          <p className="cmp-why">
            {sub.why && <><strong>Why: </strong>{sub.why} </>}
            {sub.credit && <span className="cmp-credit">{sub.credit}</span>}
          </p>
        )}
      </div>
    </div>
  )
}
