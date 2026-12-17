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
  { id: 'front-control-arm',  label: 'Front Control Arms'   },
  { id: 'rear-arm',           label: 'Rear Trailing Arm'    },
  { id: 'weld-cups',          label: 'Weld Cups'            },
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
          <div><dt>224 g</dt><dd>Bolted 7075-T6 shock clevis</dd></div>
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

const carSpecs = [
  ['13 in', 'Wheel travel'],
  ['400 lb', 'Target weight'],
  ['Dana H12', 'Gearbox, transverse engine'],
  ['Wishbone / semi-trailing', 'Suspension (F/R)'],
  ['7075-T6', 'Machined rear trailing arm'],
  ['Weld cups', 'Spherical-bearing ball joints'],
]

const parts = [
  { title: 'Front Control Arms', description: 'Double unequal-length A-arms: a 6061-T6 upper with a mid brace and a 4130 lower with gussets and an integrated shock mount.', to: '/baja/2026-27#front-control-arm', image: img('/images/baja-2627/story/front-arm-card.webp'), imageStyle: { objectFit: 'contain', background: '#fff' } },
  { title: 'Rear Semi-Trailing Arm', description: 'A machined 7075-T6 plate arm. The first version passed 7 of 14 realistic load cases; the final arm reaches a minimum SF of 1.71.', to: '/baja/2026-27#rear-arm', image: img('/images/baja-2627/story/trailing-arm-card.webp'), imageStyle: { objectFit: 'contain', background: '#fff' } },
  { title: 'Weld Cups', description: 'Spherical bearings press-fit into machined cups welded to each arm end, in place of bolt-on ball joints.', to: '/baja/2026-27#weld-cups', image: img('/images/baja-2627/story/weld-cup-exploded.webp'), imageStyle: { objectFit: 'contain', background: '#fff' } },
]

const philosophy = [
  { title: 'Data Acquisition', text: 'Test last year’s car for 25+ hours after competition and run 30+ hours of endurance-style testing before competition, so FEA can use measured load cases.' },
  { title: 'Performance', text: 'Use what testing shows to make improvements that pay off. Target: a 400 lb vehicle, about 200 lb lighter.' },
  { title: 'Manufacturability', text: 'Parts designed for the in-house manual mill, manual lathe and 3-axis CNC, with custom 3D-printed jigs. Target: as few multi-process parts as possible.' },
  { title: 'Serviceability', text: 'Simple, reliable parts that keep repair time down. Targets: outboard parts swapped in under 2 minutes, belts under 5, and 4 fastener sizes.' },
]

const steps = [
  { n: '01', title: 'Issue', text: 'The first 7075-T6 arm passed only 7 of 14 realistic load cases. Its worst safety factor was 0.79, in a 3 ft landing, with the stress where the welded steel shock-tab saddle ends.' },
  { n: '02', title: 'Analysis', text: 'Loads from the team’s in-house calculator fed Ansys static structural runs. I tested five lightweight variants (pockets and lightening holes), each through all 14 realistic cases.' },
  { n: '03', title: 'Change', text: 'The welded steel tabs became a bolted 7075-T6 clevis (224 g), removing the hot spot on the arm’s top rail.' },
  { n: '04', title: 'Result', text: 'The final arm with its bolted clevis has a minimum static safety factor of 1.71 across all 14 cases, above the 1.5 target, and passes the fatigue check. These are analysis results; strain gauges are planned to check them against measured loads.' },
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
              <p style={body}>Components I designed and analysed for the 2026–27 car.</p>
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
                  <LoopVideo src={img('/images/baja-2627/motion/car-roll.mp4')} poster={img('/images/baja-2627/motion/car-roll-poster.webp')} label="Full car rolling, front view" className="motion-clip" />
                  <figcaption>Full car in roll, front view (CAD).</figcaption>
                </figure>
              </div>
            </div>
          </ScrollReveal>

          {/* ── Front control arms ── */}
          <ScrollReveal>
            <section id="front-control-arm" className="project-section">
              <h3 style={{ fontSize: '1.6rem' }}>Front Control Arms</h3>
              <div className="split-section" style={{ alignItems: 'start' }}>
                <div className="split-copy">
                  <ul className="arm-list">
                    <li><strong>Layout</strong> double unequal-length A-arms, for camber gain in bump</li>
                    <li><strong>Upper arm</strong> 6061-T6 with a mid brace</li>
                    <li><strong>Lower arm</strong> 4130 with gussets at the ball-joint cup and an integrated shock mount</li>
                    <li><strong>Shocks</strong> Fox dual-rate coilovers, with a modular mount for different motion ratios</li>
                    <li><strong>Pivots</strong> Delrin bushings with stainless spacers, double-shear mounts throughout</li>
                    <li><strong>Travel and steering</strong> 13 in of wheel travel, 45° of upright rotation each way, 7° static caster</li>
                  </ul>
                  <p className="fine-print">
                    FEA method: Ansys static structural with both pivots fixed and the ball-joint and shock loads
                    applied as remote forces. Pass criteria: static SF ≥ 2.0 using the reduced weld-zone yield, and
                    fatigue n<sub>f</sub> ≥ 1.5.
                  </p>
                </div>
                <div className="split-copy">
                  <LoopVideo src={img('/images/baja-2627/motion/front-bump.mp4')} poster={img('/images/baja-2627/motion/front-bump-poster.webp')} label="Front suspension moving through bump, front view" className="motion-clip" />
                  <p className="fine-print">Front suspension in bump (CAD).</p>
                  <LoopVideo src={img('/images/baja-2627/motion/steering.mp4')} poster={img('/images/baja-2627/motion/steering-poster.webp')} label="Steering system turning lock to lock" className="motion-clip" />
                  <p className="fine-print">Steering, lock to lock (CAD).</p>
                </div>
              </div>
            </section>
          </ScrollReveal>

          {/* ── Rear trailing arm ── */}
          <section id="rear-arm" className="project-section">
            <ScrollReveal>
              <h3 style={{ fontSize: '1.6rem' }}>Rear Semi-Trailing Arm: From 7 of 14 to SF 1.71</h3>
              <p style={body}>
                The rear is a semi-trailing arm with two lateral toe links. The arm takes braking, bump and
                landing loads; the links set camber and toe. This year the arm is a 7075-T6 plate, machined
                in-house with pockets and lightening holes, and the upright bolts straight to it. It pivots
                on a spherical bearing in a weld cup at the chassis tab, and threaded rod ends on the links
                adjust camber and toe on the car.
              </p>
            </ScrollReveal>

            <ScrollReveal>
              <ol className="arm-steps">
                {steps.map(s => (
                  <li key={s.n}>
                    <span className="plate">{s.n}</span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
            </ScrollReveal>

            <ScrollReveal>
              <div className="arm-figs">
                <figure>
                  <img src={img('/images/baja-2627/story/ta-old-tabs.webp')} alt="CAD of the first 7075-T6 arm with welded steel shock tabs" loading="lazy" />
                  <figcaption>First design: welded steel shock tabs on the top rail.</figcaption>
                </figure>
                <figure>
                  <img src={img('/images/baja-2627/story/ta-original-fea.webp')} alt="Ansys von Mises stress on the original arm, frontal strike case" loading="lazy" />
                  <figcaption>Original arm, frontal strike case (R12).</figcaption>
                </figure>
                <figure className="is-wide">
                  <img src={img('/images/baja-2627/story/ta-variants-sf.webp')} alt="Bar chart of worst-case static safety factor across the 14 realistic cases for each trailing arm variant" loading="lazy" />
                  <figcaption>Worst-case static safety factor per variant over the 14 realistic cases, against the 1.5 target.</figcaption>
                </figure>
                <figure>
                  <img src={img('/images/baja-2627/story/ta-clevis.webp')} alt="CAD of the bolted 7075-T6 shock clevis on the trailing arm" loading="lazy" />
                  <figcaption>The fix: a bolted 7075-T6 clevis, 224 g.</figcaption>
                </figure>
                <figure>
                  <img src={img('/images/baja-2627/story/ta-redesign-fea.webp')} alt="Ansys von Mises stress on the redesigned arm, braking plus 1 ft bump case" loading="lazy" />
                  <figcaption>Redesign, braking plus a 1 ft bump (R08).</figcaption>
                </figure>
                <figure className="is-wide">
                  <LoopVideo src={img('/images/baja-2627/motion/rear-bump-droop.mp4')} poster={img('/images/baja-2627/motion/rear-bump-droop-poster.webp')} label="Rear suspension moving through bump and droop" className="motion-clip" />
                  <figcaption>Rear suspension through bump and droop (CAD).</figcaption>
                </figure>
              </div>
            </ScrollReveal>
          </section>

          {/* ── Weld cups ── */}
          <ScrollReveal>
            <section id="weld-cups" className="project-section">
              <h3 style={{ fontSize: '1.6rem' }}>Weld Cups</h3>
              <div className="split-section" style={{ alignItems: 'start' }}>
                <div className="split-copy">
                  <p style={body}>
                    A machined cup welded into each control arm end holds an oversized spherical bearing (2.0 in
                    race OD) in place of a bolt-on ball joint and its housing: more misalignment angle and load
                    capacity than a rod end. The race is press-fit into the cup and locked by an internal snap
                    ring against a machined ridge. Steel cups go on the 4130 lower arms and aluminium cups on the
                    6061 upper arms, so each cup welds to its own arm. The bearing allows about 45° of rotation
                    each way.
                  </p>
                  <dl className="seq-stats is-inline">
                    <div><dt>7.9 / 2.9</dt><dd>Press-fit SF, steel / aluminium</dd></div>
                    <div><dt>19.1 / 9.9</dt><dd>Snap-ring SF, steel / aluminium</dd></div>
                    <div><dt>&gt; 38</dt><dd>Ring shear SF, both cups</dd></div>
                  </dl>
                  <p className="fine-print">Hand calculations (Shigley thick-wall cylinder, ISO M7/N7 bore tolerances), designed to SF ≥ 2.</p>
                </div>
                <div className="split-copy arm-figs" style={{ gridTemplateColumns: '1fr' }}>
                  <figure>
                    <img src={img('/images/baja-2627/story/weld-cup-exploded.webp')} alt="Exploded CAD of the weld cup: cup, spherical bearing, spacers and snap ring" loading="lazy" />
                    <figcaption>Cup, spherical bearing, misalignment spacers and snap ring.</figcaption>
                  </figure>
                  <figure>
                    <img src={img('/images/baja-2627/story/weld-cup-section.webp')} alt="Cross-section of the weld cup at zero steer, showing the race, ball, spacers and snap ring" loading="lazy" />
                    <figcaption>Section at zero steer: only the ring and race touch the cup.</figcaption>
                  </figure>
                </div>
              </div>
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
