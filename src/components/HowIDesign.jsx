import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import img from '../img'

// One real part followed from first idea to finished hardware on the car. Each step links to the
// matching section of that project's page. The switch shows the process isn't a one-off.
const parts = [
  {
    id: 'control-arms',
    label: 'Control Arms',
    page: '/baja/front-control-arms',
    steps: [
      { stage: 'Kinematics', src: '/images/Lotus Full Car Suspension Hardpoint Verification.png', text: 'Hardpoints checked in Lotus Shark before release', to: '#lotus-verification', zoom: 1.5, bg: '#000' },
      { stage: 'Material',   src: '/images/Bending stiffness vs area.png',                          text: 'Tube chosen on bending stiffness per area: 4130 chromoly', to: '#material-selection', fit: 'contain', bg: '#fff' },
      { stage: 'CAD',        src: '/images/Front Control Arm Render.png',                           text: 'Arms modelled on the master sketch geometry', to: '/baja/front-control-arms#cad', fit: 'contain' },
      { stage: 'FEA',        src: '/images/control-arm-fea/3-case2.webp',                           text: 'Added a gusset to the lower arm and redesigned the trailing arm', to: '#fea', pos: '84% 50%', bg: '#fff' },
      { stage: 'On the car', src: '/images/Trailing Arm Images/trailing-arms-installed.jpeg',       text: 'Welded in printed jigs and raced on car 185', to: '/baja/rear-trailing-arm#final-build' },
    ],
  },
  {
    id: 'front-hub',
    label: 'Front Hub',
    page: '/baja/front-hubs',
    steps: [
      { stage: 'CAD',        src: '/images/front-hub/fea/geometry-iso.webp',      text: 'Hub packaged within the master sketch hardpoints', to: '#design-constraints', zoom: 1.35, origin: '50% 56%', bg: '#fff' },
      { stage: 'Analysis',   src: '/images/front-hub/front-hub-fea.webp',          text: 'Lightweight design: safety factor 1.67, short of the target of 2', to: '#fea', pos: '50% 60%', zoom: 1.12, origin: '50% 62%', bg: '#fff' },
      { stage: 'Redesign',   figure: '0.02 in',                                    text: 'A missed fillet left 0.02 in of material, so the hub went solid', to: '#design-change' },
      { stage: 'Fatigue',    src: '/images/front-hub/fea/vm-3-steering.webp',      text: 'Static and fatigue FEA of the raced hub: the bearing shoulder sets its life', to: '#fea-raced', zoom: 1.4, origin: '54% 52%', bg: '#fff' },
      { stage: 'On the car', src: '/images/front-hub/front-corner-installed.webp', text: 'The finished corner, with caliper and control arms', to: '#where-it-sits', pos: '55% 45%' },
    ],
  },
]

export default function HowIDesign() {
  const [active, setActive] = useState(parts[0].id)
  const part = parts.find(p => p.id === active)

  return (
    <div className="how-i-design">
      <div className="how-head">
        <div>
          <h2 id="how-i-design">How I design</h2>
          <p>One part, followed from the first idea to the finished hardware on the car.</p>
        </div>
        <div className="how-switch" role="tablist" aria-label="Choose a part">
          {parts.map(p => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={p.id === active}
              aria-controls="how-steps"
              className={p.id === active ? 'is-on' : ''}
              onClick={() => setActive(p.id)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <ol id="how-steps" className="how-steps" role="tabpanel" key={part.id}>
        {part.steps.map((s, i) => (
          <li key={s.stage} style={{ '--i': i }}>
            <Link to={s.to.startsWith('/') ? s.to : part.page + s.to} className="how-step">
              <span className={`how-step-media${s.figure ? ' is-figure' : ''}`} style={s.bg ? { background: s.bg } : undefined}>
                {s.figure
                  ? <span className="plate how-step-figure">{s.figure}</span>
                  : <img
                      src={img(s.src)}
                      alt=""
                      loading="lazy"
                      className={s.fit === 'contain' ? 'is-contain' : undefined}
                      style={{ objectPosition: s.pos, '--zoom': s.zoom, transformOrigin: s.origin }}
                    />}
              </span>
              <span className="how-step-stage"><span className="plate">{i + 1}</span>{s.stage}</span>
              <span className="how-step-text">{s.text}</span>
            </Link>
          </li>
        ))}
      </ol>
      <Link to={part.page} className="text-link how-more">Read the full {part.label} case study <FiArrowUpRight aria-hidden="true" /></Link>
    </div>
  )
}
