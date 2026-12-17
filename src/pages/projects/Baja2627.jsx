import { Link } from 'react-router-dom'
import { FiArrowLeft, FiArrowDown } from 'react-icons/fi'
import ScrollReveal from '../../components/ScrollReveal'
import StickyTOC from '../../components/StickyTOC'
import ProjectNav from '../../components/ProjectNav'
import ProjectCard from '../../components/ProjectCard'
import ScrollSequence from '../../components/ScrollSequence'
import LoopVideo from '../../components/LoopVideo'
import InProgressBadge from '../../components/InProgressBadge'
import img from '../../img'

// Theseus, car 144. Laid out like the EJH-412 page: at a glance, the parts I worked on, design
// philosophy, full car integration, then one section per part. Sources: the 2026–27 design review
// deck and the owner's fact list. Targets are labelled as targets; analysis results as analysis.
// Held back until confirmed: front control arm FEA results and the slide 6 goals-vs-results figures.

const toc = [
  { id: 'at-a-glance',        label: '2026–27 Car'          },
  { id: 'parts',              label: 'Parts I Worked On'    },
  { id: 'design-philosophy',  label: 'Design Philosophy'    },
  { id: 'system-integration', label: 'Full Car Integration' },
  { id: 'motion',             label: 'In Motion'            },
  { id: 'goals',              label: 'Season Goals'         },
]

// Scroll story over the exploded render. Each panel owns a range of the 318 frames.
const panels = [
  {
    frames: [1, 30], weight: 1,
    content: (
      <>
        <Link to="/baja" className="project-detail-back"><FiArrowLeft aria-hidden="true" /> Longhorn Baja</Link>
        <h1 className="detail-title seq-title"><span className="plate plate-line">Theseus</span></h1>
        <p className="seq-kicker">2026–27 · Car 144 <InProgressBadge /></p>
        <p>
          Longhorn Baja Racing's second car. The chassis carries over from car 185 with small changes,
          the biggest a simpler, lower, adjustable engine mount.
        </p>
        <span className="seq-hint"><FiArrowDown aria-hidden="true" /> Scroll to build the car</span>
      </>
    ),
  },
  {
    frames: [31, 100], weight: 1.4,
    content: (
      <>
        <h2>What goes on the frame</h2>
        <p>
          I lead dynamics and integrate the full-car CAD. The chassis, powertrain and ergonomics are
          designed by their own subteams.
        </p>
        <ul className="seq-list">
          <li><strong>My parts</strong> front control arms, a machined rear trailing arm and weld-cup ball joints</li>
          <li><strong>Powertrain</strong> transverse engine and Dana H12 gearbox, no chain</li>
          <li><strong>Chassis</strong> lower, adjustable engine mount</li>
        </ul>
      </>
    ),
  },
  {
    frames: [101, 150], weight: 1,
    content: (
      <>
        <h2>Key numbers</h2>
        <dl className="seq-stats">
          <div><dt>13 in</dt><dd>Wheel travel</dd></div>
          <div><dt>400 lb</dt><dd>Target vehicle weight</dd></div>
          <div><dt>SF 1.71</dt><dd>Rear trailing arm, minimum static, 14 realistic load cases (FEA)</dd></div>
          <div><dt>45°</dt><dd>Front upright rotation each way, on weld-cup spherical bearings</dd></div>
        </dl>
      </>
    ),
  },
  {
    frames: [151, 318], weight: 2,
    content: (
      <>
        <h2>The biggest changes</h2>
        <ul className="seq-list">
          <li><strong>Powertrain</strong> no more chain, after chain drive and alignment failures, and a lower centre of gravity</li>
          <li><strong>Rear trailing arm</strong> a machined 7075-T6 plate arm in place of a welded tube arm: less unsprung mass, no welds, made in-house</li>
          <li><strong>Ball joints</strong> spherical bearings in welded cups, for more articulation and load capacity</li>
        </ul>
        <Link to="/baja#compare" className="text-link">Compare both cars</Link>
      </>
    ),
  },
]

// Car-level clips; each part's own clips are on its page
const motion = [
  ['turntable', 'Full car turntable render'],
  ['car-roll', 'Full car in roll with steering to the left, front view'],
]

const carSpecs = [
  ['13 in', 'Wheel travel'],
  ['400 lb', 'Target weight'],
  ['Dana H12', 'Gearbox, transverse engine'],
  ['Wishbone / semi-trailing', 'Suspension (F/R)'],
  ['7075-T6', 'Machined rear trailing arm'],
  ['Weld cups', 'Spherical-bearing ball joints'],
]

const parts = [
  { title: 'Front Control Arms', description: 'Double unequal-length A-arms: a 6061-T6 upper with a mid brace and a 4130 lower with gussets and an integrated shock mount.', to: '/baja/2026-27/front-control-arms', comingSoon: true, image: img('/images/baja-2627/story/front-arm-card.webp'), imageStyle: { objectFit: 'contain', background: '#fff' } },
  { title: 'Rear Semi-Trailing Arm', description: 'A machined 7075-T6 plate arm. The first version passed 7 of 14 realistic load cases; the final arm reaches a minimum SF of 1.71.', to: '/baja/2026-27/rear-trailing-arm', comingSoon: true, image: img('/images/baja-2627/story/trailing-arm-card.webp'), imageStyle: { objectFit: 'contain', background: '#fff' } },
  { title: 'Weld Cups', description: 'Spherical bearings press-fit into machined cups welded to each arm end, in place of bolt-on ball joints.', to: '/baja/2026-27/weld-cups', comingSoon: true, image: img('/images/baja-2627/story/weld-cup-exploded.webp'), imageStyle: { objectFit: 'contain', background: '#fff' } },
]

const philosophy = [
  { title: 'Data Acquisition', text: 'Test last year’s car for 25+ hours after competition and run 30+ hours of endurance-style testing before competition, so FEA can use measured load cases.' },
  { title: 'Performance', text: 'Use what testing shows to make improvements that pay off. Target: a 400 lb vehicle, about 200 lb lighter.' },
  { title: 'Manufacturability', text: 'Parts designed for the in-house manual mill, manual lathe and 3-axis CNC, with custom 3D-printed jigs. Target: as few multi-process parts as possible.' },
  { title: 'Serviceability', text: 'Simple, reliable parts that keep repair time down. Targets: outboard parts swapped in under 2 minutes, belts under 5, and 4 fastener sizes.' },
]

const goals = [
  { tag: 'Main goal', title: 'Test, and Learn as Much as Possible', text: 'Testing is the priority this season: run the car hard and learn as much as possible to feed future iterations.', key: true },
  { tag: 'Packaging', title: 'Same Chassis, Tighter Packaging', text: 'With a limited budget, the chassis carries over. The focus shifts to packaging: how close and compact every system can sit in the car, as groundwork for future 4WD development.' },
  { tag: 'Suspension & Dynamics', title: 'Ride Height, Steering, and Weight', text: 'Revise the suspension for ride height and steering interferences, and fix the weight issues found on the first car.' },
  { tag: 'Manufacturing', title: 'Better DFM and DFA', text: 'Design suspension and dynamics parts to be easier to make and assemble, using off-the-shelf parts where applicable.' },
  { tag: 'Durability', title: 'Two Competitions, Five Months of Testing', text: 'Parts sized to survive both Williamsport and Michigan 2027 plus roughly five months of testing.' },
]

const body = { color: 'var(--text-secondary)', fontSize: 'var(--step-body)', lineHeight: 1.7, maxWidth: 780 }
const bulletList = { color: 'var(--text-secondary)', paddingLeft: 20, lineHeight: 2, fontSize: 'var(--step-body)', maxWidth: 860 }

export default function Baja2627() {
  return (
    <div className="page-wrapper baja-2627">
      <StickyTOC sections={toc} />

      <ScrollSequence
        panels={panels}
        still={img('/images/baja-2627/still-final.webp')}
        stillAlt="Render of Theseus, the 2026–27 car, assembled on a turntable"
      />

      <section className="projects-section" style={{ paddingTop: 64 }}>
        <div className="container">
          {/* ── At a glance ── */}
          <ScrollReveal>
            <div id="at-a-glance" className="bento-panel glance-card">
              <div className="split-section">
                <div className="split-copy">
                  <h3 style={{ fontSize: '1.6rem', marginBottom: 12 }}>2026–27 car at a glance</h3>
                  <p style={{ ...body, marginBottom: 28 }}>
                    Longhorn Baja's second car, built on the first car's chassis. I lead dynamics (suspension,
                    steering, uprights, hubs, brakes and power transfer) and integrate the full-car CAD across
                    every subsystem.
                  </p>
                  <div className="spec-grid">
                    {carSpecs.map(([value, label]) => (
                      <div key={label} className="spec-tile">
                        <div className="spec-tile-value">{value}</div>
                        <div className="spec-tile-label">{label}</div>
                      </div>
                    ))}
                  </div>
                  <p className="fine-print" style={{ marginTop: 20 }}>Weight is a target. The car is still being built.</p>
                </div>
                <div className="split-copy">
                  <img src={img('/images/baja-2627/turntable-card.webp')} alt="Render of Theseus on a turntable" style={{ width: '100%', borderRadius: 'var(--r-media)' }} loading="lazy" />
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* ── Parts ── */}
          <ScrollReveal>
            <div id="parts" className="project-section" style={{ marginBottom: 24 }}>
              <h3 style={{ fontSize: '1.6rem' }}>Parts I Worked On</h3>
              <p style={body}>Components I designed and analysed for the 2026–27 car. The car is still in development, so each write-up is a work in progress.</p>
            </div>
          </ScrollReveal>
          <div className="project-grid">
            {parts.map((p, i) => <ProjectCard key={p.title} {...p} delay={i + 1} />)}
          </div>

          {/* ── Design philosophy ── */}
          <ScrollReveal>
            <div id="design-philosophy" className="project-section" style={{ marginTop: 64 }}>
              <h3 style={{ fontSize: '1.6rem' }}>Design Philosophy</h3>
              <p style={body}>The second car was designed around four pillars, with testing data first.</p>
              <div className="lessons-grid">
                {philosophy.map((c, i) => (
                  <div key={c.title} className="lesson-card">
                    <h4 className="lesson-card-title">{c.title}</h4>
                    <span className="lesson-card-tag">{`Pillar ${i + 1}`}</span>
                    <p>{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* ── Integration ── */}
          <ScrollReveal>
            <div id="system-integration" className="project-section">
              <h3 style={{ fontSize: '1.6rem' }}>Full Car Integration</h3>
              <div className="split-section" style={{ alignItems: 'start' }}>
                <div className="split-copy">
                  <ul style={bulletList}>
                    <li>Integrated and managed the full-car CAD across every subsystem</li>
                    <li>Compare this car with the first one, subsystem by subsystem, on the <Link to="/baja#compare" style={{ color: 'var(--accent-light)' }}>Baja page</Link></li>
                  </ul>
                </div>
                <figure className="split-media">
                  <img src={img('/images/baja-2627/compare/fullcar-iso-2627.webp')} alt="Full-car CAD assembly of Theseus" loading="lazy" style={{ background: '#fff' }} />
                  <figcaption>The full-car assembly.</figcaption>
                </figure>
              </div>
            </div>
          </ScrollReveal>

          {/* ── Motion ── */}
          <ScrollReveal>
            <section id="motion" className="project-section">
              <h3 style={{ fontSize: '1.6rem' }}>Suspension in Motion</h3>
              <div className="motion-grid">
                {motion.map(([file, caption]) => (
                  <figure key={file}>
                    <LoopVideo src={`/images/baja-2627/motion/${file}.mp4`} poster={`/images/baja-2627/motion/${file}-poster.webp`} label={caption} style={file === 'turntable' ? { objectFit: 'cover', background: '#000' } : undefined} />
                    <figcaption>{caption}</figcaption>
                  </figure>
                ))}
              </div>
              <p className="fine-print" style={{ marginTop: 14 }}>
                Front suspension, steering and rear suspension clips are on the{' '}
                <Link to="/baja/2026-27/front-control-arms#motion">front control arm</Link> and{' '}
                <Link to="/baja/2026-27/rear-trailing-arm#motion">rear trailing arm</Link> pages.
              </p>
            </section>
          </ScrollReveal>

          {/* ── Goals ── */}
          <ScrollReveal>
            <section id="goals" className="project-section">
              <h3 style={{ fontSize: '1.6rem' }}>Season Goals</h3>
              <p style={body}>
                The 2026–27 car is an improvement on the 2025–26 car rather than a clean-sheet design. With
                money limited, the chassis stays the same and the effort goes into packaging, refinement, and
                durability. Everything below is a goal or a target.
              </p>
              <div className="lessons-grid is-three">
                {goals.map(g => (
                  <div key={g.title} className={`lesson-card${g.key ? ' lesson-card-key' : ''}`}>
                    <h4 className="lesson-card-title">{g.title}</h4>
                    <span className="lesson-card-tag">{g.tag}</span>
                    <p>{g.text}</p>
                  </div>
                ))}
              </div>
            </section>
          </ScrollReveal>

          <ProjectNav />
        </div>
      </section>
    </div>
  )
}
