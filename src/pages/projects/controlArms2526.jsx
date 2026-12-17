import { useState } from 'react'
import DocSlider from '../../components/DocSlider'
import img from '../../img'
import { feaParts } from '../../data/controlArmFea'

// Shared pieces of the 2025–26 control arm write-ups. The overview (/baja/control-arms) holds the
// shared engineering; /baja/front-control-arms and /baja/rear-trailing-arm hold each arm's own work.

const feaPart = title => feaParts.find(p => p.title === title)

// FEA cards by corner of the car. A before/after pair shares one card with a toggle.
export const feaGroups = {
  front: { title: 'Front Arms', cards: [
    { title: 'Front Lower Arm', variants: [['No gusset', feaPart('Front Lower Arm, no gusset')], ['With gusset', feaPart('Front Lower Arm, with gusset')]] },
    { title: 'Front Upper Arm', variants: [['', feaPart('Front Upper Arm')]] },
  ] },
  rear: { title: 'Rear Arms', cards: [
    { title: 'Rear Trailing Arm', variants: [['Original design', feaPart('Rear Trailing Arm, original design')], ['v4 redesign', feaPart('Rear Trailing Arm, v4 redesign')]] },
    { title: 'Rear Toe Rod', variants: [['', feaPart('Rear Toe Rod')]] },
  ] },
}

export function FeaCard({ title, variants }) {
  const [v, setV] = useState(variants.length - 1)
  const part = variants[v][1]
  return (
    <div className="fea-part">
      <div className="fea-part-head">
        <h5>{title}</h5>
        {variants.length > 1 && (
          <div className="car-views-toggle" role="group" aria-label={`${title} design`}>
            {variants.map(([label], i) => (
              <button key={label} type="button" aria-pressed={i === v} onClick={() => setV(i)}>{label}</button>
            ))}
          </div>
        )}
      </div>
      <p>{part.description}</p>
      <DocSlider
        key={part.title}
        interval={9000}
        images={part.cases.map(c => ({ src: img(c.src), alt: c.alt, caption: c.caption }))}
      />
    </div>
  )
}

export function FeaGroup({ group }) {
  return (
    <div className="fea-group">
      <h4 className="fea-group-title">{group.title}</h4>
      <div className="fea-grid">
        {group.cards.map(card => <FeaCard key={card.title} {...card} />)}
      </div>
    </div>
  )
}

// Worst case per part (case 8 left out), from the FEA README. MPa converted to ksi; mm to in.
export const feaResults = [
  { side: 'front', part: 'Front lower arm (with gusset)', worst: '7 Bump + braking',       weld: '78.5 ksi', base: '45.5 ksi',  sf: '0.56', defl: '0.043 in' },
  { side: 'front', part: 'Front upper arm',               worst: '7 Bump + braking',       weld: '14.4 ksi', base: '13.1 ksi',  sf: '3.06', defl: '0.035 in' },
  { side: 'rear',  part: 'Rear trailing arm (v4)',        worst: '6 Bump + cornering',     weld: 'Not used*', base: '133.6 ksi', sf: '0.47', defl: '0.52 in' },
  { side: 'rear',  part: 'Rear toe rod',                  worst: '4 Max cornering (1.5 g)', weld: '10.6 ksi', base: '8.8 ksi',   sf: '4.13', defl: '0.004 in' },
]

export function ResultsTable({ side }) {
  const rows = side ? feaResults.filter(r => r.side === side) : feaResults
  return (
    <div className="fea-table-wrap">
      <table className="fea-table is-results">
        <thead>
          <tr><th>Part</th><th>Worst case</th><th>Peak stress, weld zone</th><th>Peak stress, base metal</th><th>Safety factor</th><th>Max deflection</th></tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.part}><td>{r.part}</td><td>{r.worst}</td><td>{r.weld}</td><td>{r.base}</td><td className="fea-sf">{r.sf}</td><td>{r.defl}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function LoadsInflatedCallout() {
  return (
    <div className="fea-callout">
      <span className="fea-callout-figure">2–3×</span>
      <p>
        <strong>Loads inflated on purpose.</strong> The load cases behind these plots were
        deliberately set at roughly two to three times what we expect the car to see, so the
        stresses shown are a worst case well beyond normal running. Measuring the real loads is
        the next step, and the arms will be resized against those numbers to save weight.
      </p>
    </div>
  )
}

export const buildDir = '/images/2025-2026 Control Arm Manufacturing Pics/'
export const buildGroups = {
  rear: {
    title: 'Rear Trailing Arms',
    note: 'From tube trusses on the welding table to the finished, coated arms.',
    photos: [
      { file: 'trailing-truss-1-640.webp',    caption: 'Trusses laid out on the welding table' },
      { file: 'trailing-truss-2-640.webp',    caption: 'Tube truss taking shape' },
      { file: 'trailing-connection-640.webp', caption: 'Welded arm end with its spherical bearing' },
      { file: 'trailing-final-1-640.webp',    caption: 'Finished arms with their LBR plates', wide: true },
      { file: 'trailing-final-2-640.webp',    caption: 'The arms after coating', wide: true },
    ],
  },
  front: {
    title: 'Front Control Arms',
    note: '3D-printed weld cup jigs, modeled straight off the suspension hardpoints, held the weld cup and tubes at their designed positions while they were tacked. Then the welded upper and lower arms, and both fitted to the chassis.',
    photos: [
      { file: 'weldcup-jig-block-1200.webp',    caption: 'The printed weld cup jig, with channels for both tubes and a pocket for the weld cup', wide: true, cad: true },
      { file: 'weldcup-jig-assembly-1200.webp', caption: 'Tubes and weld cup seated in the jig, the cup located on the outer ball-joint hardpoint', wide: true, cad: true },
      { file: 'lower-control-arm-640.webp',  caption: 'Lower arm, welded' },
      { file: 'upper-control-arms-640.webp', caption: 'The pair of upper arms' },
      { file: 'arms-installed-640.webp',     caption: 'Upper and lower arms on the chassis' },
    ],
  },
}

export function BuildGroup({ group }) {
  return (
    <div className="build-group">
      <p>{group.note}</p>
      <div className="build-grid">
        {group.photos.map(p => (
          <figure key={p.file} className={[p.wide && 'is-wide', p.cad && 'is-cad'].filter(Boolean).join(' ') || undefined}>
            <img src={img(buildDir + p.file)} alt={`${group.title}: ${p.caption}`} width="640" height="853" loading="lazy" />
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}

// Shared opening of the Final Build section on both arm pages
export const trussNote = 'During manufacturing, the internal trussing on both designs was altered from the CAD. Changing the truss layout moved where load entered the tube members, so extra plates were welded on at the affected nodes to spread the load across a wider section of tube and prevent local tube buckling under the bump and cornering cases.'
